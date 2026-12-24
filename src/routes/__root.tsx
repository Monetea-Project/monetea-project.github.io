import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import type { ReactNode } from "react";
import { TidakDitemukan } from "@/components/tidak-ditemukan";
import appCss from "../styles.css?url";

// Dijalankan sebelum halaman tampil supaya tema terang tidak berkedip gelap dulu.
const PASANG_TEMA = `try {
  if (localStorage.getItem("monetea-theme") === "light") {
    document.documentElement.classList.remove("dark");
  }
} catch {}`;

const Dokumen = ({ children }: { children: ReactNode }) => (
  <html className="dark" lang="id" suppressHydrationWarning>
    <head>
      <HeadContent />
    </head>
    <body>
      {children}
      <Scripts />
    </body>
  </html>
);

export const Route = createRootRoute({
  component: Outlet,
  head: () => ({
    links: [
      { href: appCss, rel: "stylesheet" },
      { href: "/logo.svg", rel: "icon", type: "image/svg+xml" },
      { href: "/logo-512.png", rel: "apple-touch-icon" },
    ],
    meta: [
      { charSet: "utf-8" },
      { content: "width=device-width, initial-scale=1", name: "viewport" },
      { content: "#181818", name: "theme-color" },
      // Bukti kepemilikan di Google Search Console, syarat nama & logo tampil di layar login Google. Jangan dihapus.
      {
        content: "Ux-1F8Rm6SNGjQ-dWABm-Nd8K7WpP0fN9MFor1WsTeU",
        name: "google-site-verification",
      },
    ],
    scripts: [{ children: PASANG_TEMA }],
  }),
  notFoundComponent: TidakDitemukan,
  shellComponent: Dokumen,
});
