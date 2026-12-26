import { expect, test } from "bun:test";
import { rapikanEmail } from "./api/waitlist";
import { alamatInstaller } from "./unduh";

test("latest.yml menghasilkan alamat installer versi itu", () => {
  expect(
    alamatInstaller("version: 2.6.2\nfiles:\n  - url: Monetea-Setup-2.6.2.exe")
  ).toBe(
    "https://github.com/Monetea-Project/monetea-web-app/releases/download/v2.6.2/Monetea-Setup-2.6.2.exe"
  );
});

test("latest.yml yang tidak dikenali ditolak", () => {
  expect(alamatInstaller("<html>Not Found</html>")).toBeNull();
});

test("email dirapikan", () => {
  expect(rapikanEmail("  Nama@Contoh.COM ")).toBe("nama@contoh.com");
});

test("email yang tidak sah ditolak", () => {
  for (const nilai of [
    "",
    "nama",
    "nama@contoh",
    "a b@contoh.com",
    `${"a".repeat(250)}@b.co`,
    null,
    42,
  ]) {
    expect(rapikanEmail(nilai)).toBeNull();
  }
});

const minta = async (alamat: string) => {
  const { onRequest } = await import("./_middleware");
  return (await onRequest({
    next: () => new Response("situs"),
    request: new Request(alamat),
  } as unknown as Parameters<typeof onRequest>[0])) as Response;
};

test("alamat lama memberi tahu alamat baru, alamat baru dan unduhan tidak", async () => {
  const lama = await (await minta("https://monetea.pages.dev/kredit")).text();
  expect(lama).toContain("Halaman sudah dipindahkan ke");
  expect(lama).toContain('href="https://monetea.ayubigroup.asia/kredit"');
  const lamaKedua = await minta(
    "https://bdc-monetea-landing.ayubigroup.asia/kredit"
  );
  expect(await lamaKedua.text()).toContain(
    'href="https://monetea.ayubigroup.asia/kredit"'
  );
  const jahat = await minta('https://monetea.pages.dev//jahat.com/"><b>');
  expect(await jahat.text()).not.toContain('"><b>');
  const tetap = await Promise.all(
    [
      "https://monetea.pages.dev/unduh",
      "https://monetea.pages.dev/logo.svg",
      "https://monetea.ayubigroup.asia/kredit",
    ].map(async (alamat) => (await minta(alamat)).text())
  );
  expect(tetap).toEqual(["situs", "situs", "situs"]);
});
