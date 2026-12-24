import { createFileRoute } from "@tanstack/react-router";
import { Halaman } from "@/components/halaman";
import { kepala } from "@/lib/kepala";
import { PENGEMBANG } from "@/lib/situs";

const KARYA = [
  {
    href: "https://www.affectui.com",
    nama: "affectUI",
    peran: "Komponen antarmuka",
  },
  {
    href: "https://tanstack.com/start",
    nama: "TanStack Start",
    peran: "Kerangka situs",
  },
  {
    href: "https://tailwindcss.com",
    nama: "Tailwind CSS",
    peran: "Gaya tampilan",
  },
  { href: "https://lucide.dev", nama: "Lucide", peran: "Ikon" },
  {
    href: "https://github.com/clauseggers/Playfair",
    nama: "Playfair Display, karya Claus Eggers Sørensen",
    peran: "Font judul",
  },
  {
    href: "https://github.com/tokotype/PlusJakartaSans",
    nama: "Plus Jakarta Sans, karya Tokotype",
    peran: "Font teks",
  },
];

const Kredit = () => (
  <Halaman>
    <article className="wadah tulisan max-w-3xl py-12 sm:py-16">
      <h1 className="judul text-4xl">Kredit & lisensi</h1>
      <p>
        Aplikasi dan situs Monetea dirancang dan dikembangkan oleh {PENGEMBANG}.
      </p>
      <h2>Karya yang dipakai situs ini</h2>
      <p>Terima kasih kepada para pembuatnya. Lisensi ada di tiap tautan.</p>
      <ul>
        {KARYA.map(({ href, nama, peran }) => (
          <li key={href}>
            {peran}:{" "}
            <a className="tautan" href={href}>
              {nama}
            </a>
          </li>
        ))}
      </ul>
      <p className="text-redup">
        Semua gambar layar berasal dari aplikasi Monetea dan berisi data contoh.
      </p>
    </article>
  </Halaman>
);

export const Route = createFileRoute("/kredit")({
  component: Kredit,
  head: () =>
    kepala(
      "/kredit",
      "Kredit & lisensi · Monetea",
      "Pembuat Monetea dan karya sumber terbuka yang dipakai di situs ini."
    ),
});
