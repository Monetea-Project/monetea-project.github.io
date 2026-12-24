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
