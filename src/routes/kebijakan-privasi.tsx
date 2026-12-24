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

      <h2 id="google">Data akun Google</h2>
      <p>
        Menghubungkan akun Google bersifat opsional dan hanya dipakai untuk
        backup dan sinkronisasi. Di versi web, Monetea meminta izin untuk:
      </p>
      <ul>
        <li>
          <strong>Berkas Google Drive yang dipakai dengan Monetea.</strong>{" "}
          Aplikasi membuat, membaca, memperbarui, dan menghapus salinan vault di
          folder Monetea. Aplikasi tidak bisa membuka berkas lain di Drive-mu.
        </li>
        <li>
          <strong>Alamat email, nama, dan foto profil.</strong> Dipakai untuk
          menampilkan akun mana yang sedang terhubung.
        </li>
      </ul>
      <p>
        Data itu berpindah langsung antara perangkatmu dan Google, tanpa
        melewati server kami. Email, nama, dan foto profil disimpan di
        perangkatmu, sedangkan izin masuk sementara hilang saat tab ditutup.
        Kami tidak menerima, menjual, atau membagikan data Google-mu, dan tidak
        memakainya untuk iklan atau melatih AI.
      </p>
      <p>
        Untuk berhenti, putuskan akun di menu Google Drive dalam aplikasi atau
        cabut izinnya di{" "}
        <a className="tautan" href="https://myaccount.google.com/connections">
          pengaturan akun Google
        </a>
        . Salinan yang sudah ada di Drive tetap milikmu dan bisa kamu hapus
        sendiri.
      </p>
      <p>
        Versi Windows memakai Client ID Google yang kamu isi sendiri. Versi ini
        juga meminta izin membaca Drive, untuk mengambil berkas usulan perubahan
        yang tidak dibuat oleh Monetea.
      </p>
      <p>
        Penggunaan data dari Google API oleh Monetea mengikuti{" "}
        <a
          className="tautan"
          href="https://developers.google.com/terms/api-services-user-data-policy"
        >
          Kebijakan Data Pengguna Layanan Google API
        </a>
        , termasuk ketentuan Penggunaan Terbatas (Limited Use).
      </p>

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
