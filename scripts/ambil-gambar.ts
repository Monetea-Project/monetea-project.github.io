/**
 * Ambil ulang gambar aplikasi untuk Landing, dari DATA CONTOH milik main-app.
 * Jalankan: `bun scripts/ambil-gambar.ts`. Data keuangan asli tidak pernah dibaca.
 */

import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { $, sleep, spawn } from "bun";
import sharp from "sharp";

const APLIKASI = join(import.meta.dir, "../../main-app");
const HASIL = join(import.meta.dir, "../public/gambar");
const PORT = 4112;
const ALAMAT = `http://localhost:${PORT}`;
const AB =
  process.platform === "win32"
    ? join(
        process.env.APPDATA ?? "",
        "npm/node_modules/agent-browser/bin/agent-browser-win32-x64.exe"
      )
    : "agent-browser";

const LAYAR = [
  { kelas: "komputer", lebar: 1280, skala: "1.5", tinggi: 800 },
  { kelas: "hp", lebar: 390, skala: "2", tinggi: 844 },
];
const TAB = ["dashboard", "cashflow", "wealth", "ledger"];

const { demoData } = await import(
  join(APLIKASI, "scripts/guide-demo-data.mjs")
);
const sementara = await mkdtemp(join(tmpdir(), "monetea-gambar-"));
await writeFile(join(sementara, "finance.json"), JSON.stringify(demoData));
await mkdir(HASIL, { recursive: true });

const server = spawn(
  [
    "node",
    "node_modules/vite/bin/vite.js",
    "--port",
    `${PORT}`,
    "--strictPort",
  ],
  {
    cwd: APLIKASI,
    env: {
      ...process.env,
      FINANCE_DATA_DIR: sementara,
      MONETEA_CONFIG_DIR: join(sementara, ".config"),
    },
    stderr: "ignore",
    stdout: "ignore",
  }
);

const tungguServer = async (sisa = 100): Promise<void> => {
  const siap = await fetch(`${ALAMAT}/finance`).then(
    (r) => r.ok,
    () => false
  );
  if (siap) {
    return;
  }
  if (sisa === 0) {
    throw new Error("Server contoh tidak menyala.");
  }
  await sleep(200);
  return tungguServer(sisa - 1);
};

const potret = async ({ kelas, lebar, tinggi, skala }: (typeof LAYAR)[0]) => {
  const ab = (...argumen: string[]) =>
    $`${AB} --session gambar-${kelas} ${argumen}`.quiet();
  await ab("open", `${ALAMAT}/finance`);
  await ab("set", "viewport", `${lebar}`, `${tinggi}`, skala);
  await ab(
    "eval",
    "localStorage.setItem('finance-lang','id');localStorage.setItem('finance-theme','dark');1"
  );
  // Berurutan karena memakai satu browser, dan dimuat penuh tiap kali.
  await Array.fromAsync(TAB, async (tab) => {
    await ab("open", "about:blank");
    await ab("open", `${ALAMAT}/finance#${tab}`);
    await ab("wait", "main");
    await ab("wait", "1500");
    // Tutup sambutan "Kasbook sekarang bernama Monetea" bila muncul.
    await ab(
      "eval",
      "[...document.querySelectorAll('button')].find((b) => b.textContent.trim() === 'Lanjut')?.click();1"
    );
    await ab("wait", "600");
    const mentah = join(sementara, `${tab}-${kelas}.png`);
    await ab("screenshot", mentah);
    await sharp(mentah)
      .webp({ quality: 82 })
      .toFile(join(HASIL, `${tab}-${kelas}.webp`));
  });
  await ab("close");
};

try {
  await tungguServer();
  await Promise.all(LAYAR.map(potret));
} finally {
  server.kill();
  await server.exited;
  await rm(sementara, { force: true, recursive: true });
}
