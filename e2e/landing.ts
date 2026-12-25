/**
 * Tes E2E Landing dengan agent-browser, di ukuran komputer dan HP.
 * Lokal: `bun run build`, `bun run preview`, lalu `bun run e2e`.
 * Situs asli: `ALAMAT=https://bdc-monetea-landing.ayubigroup.asia bun run e2e` (Waitlist hanya diuji sampai penolakan email salah).
 */

import { deepStrictEqual, match, ok, strictEqual } from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { $, sleep } from "bun";
import { ALAMAT_VERSI_WEB } from "../src/lib/situs";

process.env.AGENT_BROWSER_DEFAULT_TIMEOUT = "10000";

const ALAMAT = process.env.ALAMAT ?? "http://localhost:3201";
const LOKAL = ALAMAT.startsWith("http://localhost");
const AB =
  process.platform === "win32"
    ? join(
        process.env.APPDATA ?? "",
        "npm/node_modules/agent-browser/bin/agent-browser-win32-x64.exe"
      )
    : "agent-browser";
const HASIL = join(import.meta.dir, "hasil");
const INSTALLER = /\/releases\/download\/v[\d.]+\/Monetea-Setup-[\d.]+\.exe$/u;
const LAYAR = [
  { lebar: 1280, nama: "komputer", tinggi: 800 },
  { lebar: 390, nama: "hp", tinggi: 844 },
];

const lulus = (nama: string) => process.stdout.write(`lulus: ${nama}\n`);
const kode = async (jalur: string) =>
  (await fetch(`${ALAMAT}${jalur}`, { redirect: "manual" })).status;

const ujiServer = async () => {
  deepStrictEqual(
    await Promise.all(
      [
        "/",
        "/kebijakan-privasi",
        "/kredit",
        "/sitemap.xml",
        "/pratinjau.jpg",
        "/tidak-ada",
      ].map(kode)
    ),
    [200, 200, 200, 200, 200, 404]
  );
  lulus("semua halaman terjawab, alamat ngawur 404");

  const unduh = await fetch(`${ALAMAT}/unduh`, { redirect: "manual" });
  const installer = unduh.headers.get("location") ?? "";
  match(installer, INSTALLER);
  strictEqual((await fetch(installer, { method: "HEAD" })).status, 200);
  lulus(`/unduh menuju installer yang ada: ${installer.split("/").at(-1)}`);

  const kirim = (isi: string, jenis = "application/json") =>
    fetch(`${ALAMAT}/api/waitlist`, {
      body: isi,
      headers: { "Content-Type": jenis },
      method: "POST",
    }).then((r) => r.status);
  deepStrictEqual(
    await Promise.all([
      kirim('{"email":"salah"}'),
      kirim("bukan json"),
      kirim("null"),
      kirim("email=a@b.co", "application/x-www-form-urlencoded"),
      kirim('{"email":"bot@contoh.com","situs":"http://spam"}'),
    ]),
    [400, 400, 400, 415, 200]
  );
  lulus("Waitlist menolak kiriman yang tidak sah");
};

const jumlahTerdaftar = async (email: string) => {
  const hasil =
    await $`bun x wrangler d1 execute monetea-waitlist --local --json --command ${`SELECT count(*) AS n FROM waitlist WHERE email = '${email}'`}`
      .quiet()
      .json();
  return hasil[0].results[0].n;
};

const ujiLayar = async ({ lebar, nama, tinggi }: (typeof LAYAR)[0]) => {
  const ab = async (...argumen: string[]) => {
    const hasil = await $`${AB} --session landing-${nama} ${argumen}`
      .quiet()
      .nothrow();
    if (hasil.exitCode !== 0) {
      throw new Error(
        `${nama}: ${argumen.join(" ")}\n${hasil.stdout}${hasil.stderr}`
      );
    }
    return hasil.stdout.toString().trim();
  };
  const nilai = async (js: string) => JSON.parse(await ab("eval", js));
  /** Tunggu sampai ekspresi bernilai benar, paling lama sekitar 5 detik. */
  const sampai = async (js: string, sisa = 25): Promise<void> => {
    if (await nilai(`Boolean(${js})`)) {
      return;
    }
    ok(sisa > 0, `${nama}: tidak terpenuhi: ${js}`);
    await sleep(200);
    return sampai(js, sisa - 1);
  };
  const selesai = (teks: string) => lulus(`${nama}: ${teks}`);
  const status = (teks: string) =>
    `document.querySelector('form').innerText.includes(${JSON.stringify(teks)})`;
  const daftar = async (email: string) => {
    await ab("fill", "input[name=email]", email);
    await ab("press", "Enter");
  };

  try {
    await ab("open", ALAMAT);
    await ab("set", "viewport", `${lebar}`, `${tinggi}`);
    // Tab hanya bereaksi setelah React aktif, jadi ini juga tanda halaman siap.
    await ab("wait", "[role=tab]");
    await ab("wait", "--load", "networkidle");

    deepStrictEqual(
      await nilai(`({
        geser: document.documentElement.scrollWidth > innerWidth,
        h1: document.querySelectorAll("h1").length,
        tanpaAlt: document.querySelectorAll("img:not([alt])").length,
        tersembunyi: [...document.querySelectorAll("section")].filter((s) => getComputedStyle(s).opacity !== "1").length,
        kecil: [...document.querySelectorAll("a.tombol, button, summary")].filter((e) => e.offsetParent && e.getBoundingClientRect().height < 44).map((e) => e.textContent),
      })`),
      { geser: false, h1: 1, kecil: [], tanpaAlt: 0, tersembunyi: 0 }
    );
    selesai("tidak bergeser ke samping, semua isi tampak, tombol cukup besar");

    const rusak = await nilai(`[...document.querySelectorAll('a[href*="#"]')]
      .map((a) => a.getAttribute("href"))
      .filter((h) => !document.getElementById(h.split("#")[1]))`);
    deepStrictEqual(rusak, []);
    strictEqual(
      await nilai(
        `document.querySelectorAll('a[href="${ALAMAT_VERSI_WEB}"]').length`
      ),
      3
    );
    strictEqual(
      await nilai(`document.querySelectorAll('a[href="/unduh"]').length`),
      2
    );
    selesai("semua tautan di halaman punya tujuan");

    await ab("find", "role", "tab", "click", "--name", "Kekayaan");
    await sampai(
      `!document.getElementById("layar-wealth").hidden && document.getElementById("layar-dashboard").hidden`
    );
    await ab("press", "ArrowRight");
    await sampai(`!document.getElementById("layar-ledger").hidden`);
    selesai("tab layar berganti lewat klik dan panah keyboard");

    await ab("click", ".tanya summary");
    await sampai(`document.querySelector(".tanya").open`);
    selesai("tanya jawab terbuka");

    await ab("find", "role", "button", "click", "--name", "Ganti tema");
    await sampai(`!document.documentElement.classList.contains("dark")`);
    await ab("reload");
    await ab("wait", "--load", "networkidle");
    await sampai(`!document.documentElement.classList.contains("dark")`);
    selesai("tema terang diingat setelah dimuat ulang");

    await ab("press", "Tab");
    strictEqual(
      await nilai("document.activeElement.textContent"),
      "Langsung ke isi"
    );
    await ab("press", "Enter");
    await sampai(`document.activeElement.id === "isi"`);
    selesai("keyboard bisa langsung ke isi");

    await daftar("salah");
    await sampai(status("Periksa lagi emailnya"));
    strictEqual(await nilai("document.activeElement.name"), "email");
    selesai("email salah diberi tahu dan kolomnya difokuskan");

    if (LOKAL) {
      const email = `uji-${nama}-${Date.now()}@contoh.com`;
      await daftar(email.toUpperCase());
      await sampai(status("Tercatat."));
      await ab("reload");
      await ab("wait", "--load", "networkidle");
      await daftar(email);
      await sampai(status("Tercatat."));
      strictEqual(await jumlahTerdaftar(email), 1);
      selesai("email tersimpan sekali walau didaftarkan dua kali");
    }

    await ab("network", "route", "**/api/waitlist", "--abort");
    await daftar("putus@contoh.com");
    await sampai(status("Email belum terkirim"));
    strictEqual(
      await nilai("document.querySelector('input[name=email]').value"),
      "putus@contoh.com"
    );
    selesai("gagal jaringan diberi tahu dan email tidak hilang");
  } finally {
    await ab("screenshot", join(HASIL, `${nama}.png`)).catch(() => null);
    await ab("close");
  }
};

await mkdir(HASIL, { recursive: true });
await Promise.all([ujiServer(), ...LAYAR.map(ujiLayar)]);
lulus("SEMUA");
