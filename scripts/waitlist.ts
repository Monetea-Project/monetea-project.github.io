/**
 * Lihat atau hapus isi Waitlist di database asli.
 * `bun run waitlist` menampilkan semua email.
 * `bun run waitlist hapus nama@contoh.com` menghapus satu email.
 */

import { spawnSync } from "bun";

const [perintah, email] = process.argv.slice(2);
let sql = "SELECT email, tanggal FROM waitlist ORDER BY tanggal DESC, email";
if (perintah === "hapus" && email) {
  sql = `DELETE FROM waitlist WHERE email = '${email.trim().toLowerCase().replaceAll("'", "''")}' RETURNING email`;
} else if (perintah) {
  throw new Error("Pakai: bun run waitlist [hapus <email>]");
}
const hasil = spawnSync(
  [
    "bun",
    "x",
    "wrangler",
    "d1",
    "execute",
    "monetea-waitlist",
    "--remote",
    "--command",
    sql,
  ],
  { stdio: ["inherit", "inherit", "inherit"] }
);
process.exit(hasil.exitCode);
