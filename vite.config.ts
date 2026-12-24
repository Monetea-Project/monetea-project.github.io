import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { ALAMAT_SITUS } from "./src/lib/situs.ts";

export default defineConfig({
  plugins: [
    tailwindcss(),
    // Semua halaman jadi berkas HTML statis. Kode server hanya ada di folder functions/.
    tanstackStart({
      pages: [
        {
          path: "/404",
          prerender: { enabled: true, outputPath: "/404.html" },
          sitemap: { exclude: true },
        },
      ],
      prerender: {
        autoSubfolderIndex: false,
        // /unduh dijawab Cloudflare, bukan halaman, jadi tautan tidak ditelusuri.
        crawlLinks: false,
        enabled: true,
        failOnError: true,
      },
      sitemap: { enabled: true, host: ALAMAT_SITUS },
    }),
    viteReact(),
  ],
  resolve: { tsconfigPaths: true },
});
