import { ALAMAT_SITUS } from "../src/lib/situs";

/** Alamat lama tetap hidup, tetapi halamannya hanya memberi tahu alamat baru. */
const ALAMAT_LAMA = new Set([
  "monetea.pages.dev",
  "bdc-monetea.ayubigroup.asia",
  "bdc-monetea-landing.ayubigroup.asia",
]);

/** Yang tetap dijawab di alamat lama: unduhan, Waitlist, dan berkas (gambar, robots.txt, bukti Google). */
const TETAP = /^\/(?:unduh$|api\/|.*\.[a-z0-9]+$)/u;

// Bukti kepemilikan Google ikut dipasang: alamat lama masih terdaftar di layar login Google.
const halamanPindah = (tujuan: string) => `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8">
    <meta content="width=device-width, initial-scale=1" name="viewport">
    <meta content="Ux-1F8Rm6SNGjQ-dWABm-Nd8K7WpP0fN9MFor1WsTeU" name="google-site-verification">
    <title>Halaman Monetea sudah dipindahkan</title>
    <link href="${tujuan}" rel="canonical">
    <link href="/logo.svg" rel="icon" type="image/svg+xml">
    <style>
      body { background: #181818; color: #e8e8e8; display: grid; font: 18px/1.5 system-ui, sans-serif; margin: 0; min-height: 100vh; place-content: center; }
      main { max-width: 32rem; padding: 24px; }
      h1 { font-size: 26px; line-height: 1.3; overflow-wrap: anywhere; }
      a { color: #fbbf24; }
    </style>
  </head>
  <body>
    <main>
      <img alt="Monetea" height="64" src="/logo.svg" width="64">
      <h1>Halaman sudah dipindahkan ke <a href="${tujuan}">${new URL(tujuan).host}</a></h1>
    </main>
  </body>
</html>
`;

export const onRequest: PagesFunction = ({ next, request }) => {
  const { hostname, pathname } = new URL(request.url);
  if (!ALAMAT_LAMA.has(hostname) || TETAP.test(pathname)) {
    return next();
  }
  // Jalur disusun lewat URL supaya karakter khusus tetap aman di dalam HTML.
  const tujuan = new URL(ALAMAT_SITUS);
  tujuan.pathname = pathname;
  return new Response(halamanPindah(tujuan.href.replaceAll("'", "%27")), {
    headers: {
      "Cache-Control": "no-cache",
      "Content-Type": "text/html; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
    },
  });
};
