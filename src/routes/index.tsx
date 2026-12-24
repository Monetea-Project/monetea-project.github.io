import { createFileRoute } from "@tanstack/react-router";
import { Download, Globe } from "lucide-react";
import type { ReactNode } from "react";
import { FormWaitlist } from "@/components/form-waitlist";
import { Halaman } from "@/components/halaman";
import { TurLayar } from "@/components/tur-layar";
import { Card, CardContent, CardHeader } from "@/components/ui/card-clean";
import { FITUR, LANGKAH, MASALAH, TANYA_JAWAB } from "@/lib/isi";
import { kepala } from "@/lib/kepala";
import { ALAMAT_VERSI_WEB } from "@/lib/situs";

const Ajakan = () => (
  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
    <a
      className="tombol"
      data-jenis="utama"
      data-ukuran="besar"
      href={ALAMAT_VERSI_WEB}
    >
      <Globe aria-hidden="true" />
      Buka versi web
    </a>
    <a className="tombol" data-ukuran="besar" href="/unduh">
      <Download aria-hidden="true" />
      Unduh untuk Windows
    </a>
  </div>
);

const Bagian = ({
  children,
  id,
  judul,
  pengantar,
}: {
  children: ReactNode;
  id: string;
  judul: string;
  pengantar?: string;
}) => (
  <section aria-labelledby={`judul-${id}`} className="bagian" id={id}>
    <div className="wadah">
      <h2 className="judul max-w-2xl text-3xl sm:text-4xl" id={`judul-${id}`}>
        {judul}
      </h2>
      {pengantar ? (
        <p className="text-redup mt-3 max-w-2xl">{pengantar}</p>
      ) : null}
      <div className="mt-8">{children}</div>
    </div>
  </section>
);

const Pembuka = () => (
  <section className="py-12 sm:py-20">
    <div className="wadah grid items-center gap-12 lg:grid-cols-2">
      <div className="space-y-6">
        <h1 className="judul text-4xl sm:text-5xl lg:text-6xl">
          Uangmu rapi, tanpa drama akhir bulan.
        </h1>
        <p className="text-redup max-w-xl text-lg">
          Catat pemasukan, pantau tagihan dan cicilan, lalu lihat berapa yang
          aman dibelanjakan hari ini. Catatanmu tersimpan di perangkatmu
          sendiri.
        </p>
        <Ajakan />
        <p className="text-redup text-sm">
          Gratis, tanpa iklan, tanpa akun. Versi web jalan di komputer dan HP.{" "}
          <a className="tautan" href="#waitlist">
            Tunggu aplikasi Android
          </a>
        </p>
      </div>
      <div className="relative pr-6 pb-10 sm:pr-10">
        <img
          alt="Dasbor Monetea di komputer dengan kalender dan grafik saldo, berisi data contoh"
          className="gambar"
          fetchPriority="high"
          height={1200}
          src="/gambar/dashboard-komputer.webp"
          width={1920}
        />
        <img
          alt="Ringkasan kekayaan Monetea di HP, berisi data contoh"
          className="gambar absolute right-0 bottom-0 w-[26%]"
          height={1688}
          src="/gambar/wealth-hp.webp"
          width={780}
        />
      </div>
    </div>
  </section>
);

const Masalah = () => (
  <Bagian
    id="masalah"
    judul="Bukan karena boros, tapi karena angkanya tidak kelihatan."
  >
    <ul className="grid gap-4 md:grid-cols-3">
      {MASALAH.map(({ jawaban, judul, masalah }) => (
        <Card as="li" key={judul}>
          <CardHeader description={masalah} title={judul} />
          <CardContent>{jawaban}</CardContent>
        </Card>
      ))}
    </ul>
  </Bagian>
);

const Fitur = () => (
  <Bagian
    id="fitur"
    judul="Lengkap untuk merapikan uang, tetap ringan dibaca."
    pengantar="Semua yang ada di sini sudah bisa dipakai hari ini."
  >
    <ul className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {FITUR.map(({ Ikon, isi, judul }) => (
        <li className="flex gap-4" key={judul}>
          <Ikon
            aria-hidden="true"
            className="text-aksen mt-0.5 size-6 shrink-0"
          />
          <div>
            <h3 className="font-semibold">{judul}</h3>
            <p className="text-redup mt-1">{isi}</p>
          </div>
        </li>
      ))}
    </ul>
  </Bagian>
);

const Privasi = () => (
  <Bagian
    id="privasi"
    judul="Catatanmu tidak pernah sampai ke kami."
    pengantar="Monetea tidak punya server penyimpan data keuangan. Itu pilihan kami sejak awal."
  >
    <ul className="grid gap-4 md:grid-cols-3">
      <Card as="li">
        <CardHeader title="Tanpa akun" />
        <CardContent>
          Tidak perlu nomor HP, kata sandi bank, atau email untuk mulai
          mencatat.
        </CardContent>
      </Card>
      <Card as="li">
        <CardHeader title="Tanpa iklan" />
        <CardContent>
          Transaksimu tidak dipakai untuk menawarkan pinjaman atau kartu kredit.
        </CardContent>
      </Card>
      <Card as="li">
        <CardHeader title="Bisa dibawa pergi" />
        <CardContent>
          Unduh backup .zip, Excel, atau PDF kapan saja. Google Drive opsional
          dan masuk ke akunmu sendiri.
        </CardContent>
      </Card>
    </ul>
  </Bagian>
);

const CaraKerja = () => (
  <Bagian id="cara-kerja" judul="Tiga langkah untuk mulai.">
    <ol className="grid gap-8 md:grid-cols-3">
      {LANGKAH.map(({ isi, judul }, urutan) => (
        <li key={judul}>
          <span aria-hidden="true" className="judul text-aksen text-4xl">
            {urutan + 1}
          </span>
          <h3 className="mt-2 font-semibold">{judul}</h3>
          <p className="text-redup mt-1">{isi}</p>
        </li>
      ))}
    </ol>
  </Bagian>
);

const TanyaJawab = () => (
  <Bagian id="tanya" judul="Yang sering ditanyakan.">
    <div className="divide-garis border-garis max-w-3xl divide-y border-y">
      {TANYA_JAWAB.map(({ jawab, tanya }) => (
        <details className="tanya" key={tanya}>
          <summary>{tanya}</summary>
          <p className="text-redup pb-5">{jawab}</p>
        </details>
      ))}
    </div>
  </Bagian>
);

const Penutup = () => (
  <section aria-labelledby="judul-mulai" className="bagian">
    <div className="wadah grid gap-10 lg:grid-cols-2">
      <div className="space-y-6">
        <h2 className="judul text-3xl sm:text-4xl" id="judul-mulai">
          Siap mulai lebih tenang?
        </h2>
        <p className="text-redup">
          Coba dulu di browser. Kalau cocok, pasang di Windows dan buka vault
          yang sama.
        </p>
        <Ajakan />
      </div>
      <Card id="waitlist">
        <CardHeader
          description="Belum ada tanggal rilis. Tinggalkan email kalau mau dikabari."
          title="Menunggu aplikasi Android?"
          titleAs="h2"
        />
        <CardContent>
          <FormWaitlist />
        </CardContent>
      </Card>
    </div>
  </section>
);

const Beranda = () => (
  <Halaman>
    <Pembuka />
    <Masalah />
    <Bagian
      id="layar"
      judul="Lihat isinya dulu."
      pengantar="Tampilan yang sama, disesuaikan untuk komputer dan HP."
    >
      <TurLayar />
    </Bagian>
    <Fitur />
    <Privasi />
    <CaraKerja />
    <TanyaJawab />
    <Penutup />
  </Halaman>
);

export const Route = createFileRoute("/")({
  component: Beranda,
  head: () =>
    kepala(
      "/",
      "Monetea: aplikasi keuangan pribadi, gratis dan tanpa akun",
      "Catat pemasukan, pantau tagihan dan cicilan, dan lihat sisa aman dibelanjakan. Data tersimpan di perangkatmu. Tersedia di web dan Windows."
    ),
});
