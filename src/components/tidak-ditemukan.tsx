import { Halaman } from "./halaman";

export const TidakDitemukan = () => (
  <Halaman>
    <div className="wadah max-w-2xl py-20 text-center">
      <h1 className="judul text-4xl">Halaman ini tidak ada</h1>
      <p className="text-redup mt-4">
        Mungkin alamatnya salah ketik atau halamannya sudah pindah.
      </p>
      <a className="tombol mt-8" data-jenis="utama" href="/">
        Kembali ke beranda
      </a>
    </div>
  </Halaman>
);
