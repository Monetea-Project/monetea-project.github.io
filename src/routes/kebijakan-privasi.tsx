import { createFileRoute } from "@tanstack/react-router";
import { Halaman } from "@/components/halaman";
import { kepala } from "@/lib/kepala";
import { EMAIL_KONTAK, PENGEMBANG } from "@/lib/situs";

const KebijakanPrivasi = () => (
  <Halaman>
    <article className="wadah tulisan max-w-3xl py-12 sm:py-16">
      <h1 className="judul text-4xl">Kebijakan privasi</h1>
      <p className="text-redup text-sm">Diperbarui 24 Desember 2026</p>

      <h2>Data di dalam aplikasi Monetea</h2>
      <p>
        Catatan keuangan, anggaran, tagihan, dan pengaturanmu disimpan di
        perangkatmu sendiri, baik di versi web maupun Windows. Kami tidak
        menerima, membaca, atau menyimpannya.
      </p>
      <p>Aplikasi memakai internet untuk tiga hal:</p>
      <ul>
        <li>mengambil harga pasar dari penyedia data publik;</li>
        <li>mengecek dan mengunduh versi baru;</li>
        <li>
          menyimpan salinan ke Google Drive milikmu, hanya bila kamu
          mengaktifkannya.
        </li>
      </ul>

      <h2>Email di daftar tunggu Android</h2>
      <p>
        Kalau kamu mendaftar, kami menyimpan alamat email dan tanggal daftarnya
        di database Cloudflare. Email hanya dipakai untuk mengabari uji coba
        atau rilis aplikasi Android. Kami tidak menjualnya atau memakainya untuk
        promosi lain.
      </p>

      <h2>Statistik kunjungan</h2>
      <p>
        Situs ini tidak memakai Google Analytics, piksel iklan, atau cookie
        pelacak. Bila statistik kunjungan diaktifkan, kami memakai Cloudflare
        Web Analytics, yang menghitung kunjungan secara gabungan tanpa cookie.
      </p>

      <h2>Menghapus emailmu</h2>
      <p>
        Kirim permintaan ke{" "}
        <a className="tautan break-all" href={`mailto:${EMAIL_KONTAK}`}>
          {EMAIL_KONTAK}
        </a>{" "}
        ({PENGEMBANG}) dari alamat yang kamu daftarkan. Kami akan menghapusnya
        dari daftar.
      </p>
    </article>
  </Halaman>
);

export const Route = createFileRoute("/kebijakan-privasi")({
  component: KebijakanPrivasi,
  head: () =>
    kepala(
      "/kebijakan-privasi",
      "Kebijakan privasi · Monetea",
      "Data apa yang disimpan di perangkatmu, untuk apa internet dipakai, dan bagaimana email daftar tunggu dikelola."
    ),
});
