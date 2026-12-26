# Landing Monetea

Halaman perkenalan Monetea di https://monetea.ayubigroup.asia. Aplikasinya ada di repo
[monetea-web-app](https://github.com/Monetea-Project/monetea-web-app).

TanStack Start (halaman statis), affectUI, Tailwind, Bun, dan Ultracite. Kode server hanya dua fungsi Cloudflare:
`/unduh` (installer terbaru) dan `/api/waitlist` (database D1 `monetea-waitlist`).

## Perintah

| Perintah                                                     | Guna                                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------------------- |
| `bun install`                                                | Pasang paket                                                              |
| `bun run dev`                                                | Tampilan saja, di http://localhost:3200                                   |
| `bunx wrangler d1 migrations apply monetea-waitlist --local` | Siapkan database lokal, sekali saja                                       |
| `bun run build` lalu `bun run preview`                       | Situs lengkap dengan fungsinya, di http://localhost:3201                  |
| `bun run e2e`                                                | Tes di browser, saat `preview` menyala                                    |
| `bun run fix`, `check`, `test`, `typecheck`                  | Periksa kode                                                              |
| `bun run deploy`                                             | Terbitkan                                                                 |
| `bun run waitlist`                                           | Lihat daftar tunggu                                                       |
| `bun run waitlist hapus <email>`                             | Hapus satu email                                                          |
| `bun scripts/ambil-gambar.ts`                                | Ambil ulang gambar aplikasi dari data contoh (perlu folder `../main-app`) |

## Yang perlu diingat

- Rilis aplikasi baru tidak perlu mengubah situs ini. `/unduh` membaca `latest.yml` dari rilis terbaru.
- `pengalih/` diterbitkan ke GitHub Pages supaya alamat lama, monetea-project.github.io, tetap mengantar ke sini.
- Alamat lama (monetea.pages.dev, bdc-monetea.ayubigroup.asia, dan bdc-monetea-landing.ayubigroup.asia) hanya memberi tahu alamat baru, lihat `functions/_middleware.ts`.
- Versi web pindah ke https://monetea-app.ayubigroup.asia/. Alamat lamanya (bdc-monetea-app.ayubigroup.asia dan GitHub Pages) jangan dimatikan: vault lama pengguna masih di sana.
