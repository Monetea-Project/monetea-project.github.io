import type { ReactNode } from "react";
import { ALAMAT_VERSI_WEB, EMAIL_KONTAK, PENGEMBANG } from "@/lib/situs";
import { TombolTema } from "./tombol-tema";

const NAVIGASI = [
  { ke: "/#fitur", label: "Fitur" },
  { ke: "/#privasi", label: "Privasi" },
  { ke: "/#cara-kerja", label: "Cara kerja" },
  { ke: "/#tanya", label: "Tanya jawab" },
];

const Merek = () => (
  <a className="flex min-h-11 items-center gap-2.5 font-semibold" href="/">
    <img alt="" height={32} src="/logo.svg" width={32} />
    Monetea
  </a>
);

const Navigasi = ({ label }: { label: string }) => (
  <nav aria-label={label}>
    <ul className="flex flex-wrap gap-x-6">
      {NAVIGASI.map(({ ke, label: teks }) => (
        <li key={ke}>
          <a className="tautan-redup" href={ke}>
            {teks}
          </a>
        </li>
      ))}
    </ul>
  </nav>
);

/** Kerangka semua halaman: kepala, isi, dan kaki. */
export const Halaman = ({ children }: { children: ReactNode }) => (
  <>
    <a className="lompat" href="#isi">
      Langsung ke isi
    </a>
    <header className="border-garis bg-latar sticky top-0 z-20 border-b">
      <div className="wadah flex h-16 items-center justify-between gap-4">
        <Merek />
        <div className="hidden md:block">
          <Navigasi label="Utama" />
        </div>
        <div className="flex items-center gap-2">
          <TombolTema />
          <a className="tombol" data-jenis="utama" href={ALAMAT_VERSI_WEB}>
            Buka versi web
          </a>
        </div>
      </div>
    </header>
    <main id="isi" tabIndex={-1}>
      {children}
    </main>
    <footer className="border-garis border-t">
      <div className="wadah text-redup space-y-6 py-10 text-sm">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <Merek />
          <Navigasi label="Kaki halaman" />
        </div>
        <div className="flex flex-wrap gap-x-6">
          <a className="tautan-redup" href="/kebijakan-privasi">
            Kebijakan privasi
          </a>
          <a className="tautan-redup" href="/kredit">
            Kredit & lisensi
          </a>
          <a className="tautan-redup break-all" href={`mailto:${EMAIL_KONTAK}`}>
            {EMAIL_KONTAK}
          </a>
        </div>
        <p>
          Harga pasar di dalam aplikasi hanya informasi referensi, bukan
          rekomendasi investasi.
        </p>
        <p>Dibuat oleh {PENGEMBANG}.</p>
      </div>
    </footer>
  </>
);
