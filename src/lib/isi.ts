import {
  Bell,
  ChartNoAxesColumn,
  Cloud,
  FileSpreadsheet,
  HandCoins,
  Landmark,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const MASALAH = [
  {
    jawaban:
      "Monetea memisahkan anggaran dan tagihan dulu, lalu menunjukkan batas aman belanja per hari.",
    judul: "Sisa aman yang jujur",
    masalah:
      "Saldo terlihat aman, padahal sewa kos, listrik, dan cicilan belum terpotong.",
  },
  {
    jawaban:
      "Tagihan yang mendekati jatuh tempo muncul di depan, lengkap dengan saran dari angkamu sendiri.",
    judul: "Tagihan tidak terlewat",
    masalah: "Baru ingat cicilan atau paylater saat sudah mendekati denda.",
  },
  {
    jawaban: "Buka, lalu catat. Tidak ada login, iklan, atau tawaran pinjaman.",
    judul: "Langsung pakai",
    masalah: "Malas pakai aplikasi keuangan karena wajib akun dan penuh iklan.",
  },
];

export const LAYAR = [
  {
    keterangan:
      "Sapaan, kalender, dan grafik saldo dalam satu layar, dengan saran yang dihitung dari catatanmu.",
    label: "Dasbor",
    value: "dashboard",
  },
  {
    keterangan:
      "Anggaran dibanding kenyataan, kewajiban bulan ini, dan sisa uang yang aman dibelanjakan.",
    label: "Arus Kas",
    value: "cashflow",
  },
  {
    keterangan:
      "Aset, kewajiban, dan kekayaan bersih yang terhitung sendiri dari transaksi.",
    label: "Kekayaan",
    value: "wealth",
  },
  {
    keterangan:
      "Catat pengeluaran, pemasukan, utang, dan transfer dari satu tempat.",
    label: "Jurnal",
    value: "ledger",
  },
];

export const FITUR = [
  {
    Ikon: Wallet,
    isi: "Atur anggaran per kategori dan lihat jatah aman belanja per hari.",
    judul: "Arus Kas & sisa aman",
  },
  {
    Ikon: Bell,
    isi: "Catat paylater, cicilan, bunga, dan denda. Jatuh tempo berikutnya selalu terlihat.",
    judul: "Tagihan, utang & cicilan",
  },
  {
    Ikon: Landmark,
    isi: "Aset, kewajiban, dan kekayaan bersih, lengkap dengan buku besar tiap pos.",
    judul: "Sistem Kekayaan",
  },
  {
    Ikon: Target,
    isi: "Urutkan tujuan tabungan, lihat kapan tercapai, dan susun rencana pelunasan.",
    judul: "Tujuan Keuangan",
  },
  {
    Ikon: HandCoins,
    isi: "Uang kas kelas atau organisasi di rekeningmu tidak tercampur dengan uangmu.",
    judul: "Dana titipan",
  },
  {
    Ikon: TrendingUp,
    isi: "Portofolio investasi dan harga pasar sebagai referensi, bukan rekomendasi.",
    judul: "Investasi (beta) & Pantau Pasar",
  },
  {
    Ikon: FileSpreadsheet,
    isi: "Unduh laporan rapi ke Excel atau PDF kapan pun kamu perlu.",
    judul: "Ekspor laporan",
  },
  {
    Ikon: Cloud,
    isi: "Cadangkan dan sinkronkan lewat Google Drive milikmu sendiri. Opsional.",
    judul: "Backup & sinkron Drive",
  },
  {
    Ikon: ChartNoAxesColumn,
    isi: "Panduan, glosarium istilah, dan tutorial singkat. Dalam bahasa Indonesia dan Inggris.",
    judul: "Belajar dari nol",
  },
];

export const LANGKAH = [
  {
    isi: "Buat vault, yaitu buku keuanganmu, lalu isi saldo dompet dan rekening.",
    judul: "Masukkan saldo",
  },
  {
    isi: "Tulis pengeluaran bulanan, sewa kos, dan cicilan supaya sisa aman terhitung.",
    judul: "Atur anggaran & tagihan",
  },
  {
    isi: "Catat transaksi, cek ringkasannya, dan ikuti saran yang muncul.",
    judul: "Catat seperlunya",
  },
];

export const TANYA_JAWAB = [
  {
    jawab:
      "Ya. Pencatatan, anggaran, tagihan, kekayaan, tujuan, ekspor, dan halaman Belajar gratis. Kalau nanti ada langganan, itu untuk tambahan opsional dan fitur inti tetap gratis.",
    tanya: "Apakah Monetea benar-benar gratis?",
  },
  {
    jawab:
      "Di perangkatmu sendiri. Kami tidak punya server yang menyimpan catatan keuanganmu. Internet hanya dipakai untuk mengambil harga pasar, mengecek pembaruan, dan Google Drive bila kamu mengaktifkannya.",
    tanya: "Di mana data saya disimpan?",
  },
  {
    jawab:
      "Bisa, lewat versi web. Catatannya tersimpan di browser HP itu, jadi buat backup secara berkala dan jangan hapus data browser sebelum punya cadangan.",
    tanya: "Bisa dipakai di HP sekarang?",
  },
  {
    jawab:
      "Masih disiapkan dan belum ada tanggal pastinya. Tinggalkan email di bawah kalau mau dikabari saat siap diuji atau dirilis.",
    tanya: "Kapan aplikasi Android rilis?",
  },
  {
    jawab:
      "Unduh backup .zip dari aplikasi, atau aktifkan backup dan sinkronisasi ke Google Drive milikmu sendiri.",
    tanya: "Bagaimana cara mencadangkan data?",
  },
  {
    jawab:
      "Hanya kalau kamu menghubungkan Google Drive. Di versi web, izinnya dipakai untuk menyimpan salinan vault di folder Monetea dan menampilkan akun yang terhubung. Monetea tidak bisa membuka berkas lain di Drive-mu.",
    tanya: "Kenapa Monetea meminta login Google?",
  },
  {
    jawab:
      "Installer kami belum memakai sertifikat berbayar, jadi Windows belum mengenalinya. Klik Info selengkapnya, lalu Tetap jalankan.",
    tanya: "Kenapa Windows menampilkan peringatan saat memasang?",
  },
  {
    jawab:
      "Nama lama terlalu mirip produk lain. Monetea dibaca “Meniti”: meniti keuangan selangkah demi selangkah, sesantai ngeteh. Vault lamamu tetap bisa dibuka seperti biasa.",
    tanya: "Apa hubungannya dengan Kasbook?",
  },
];
