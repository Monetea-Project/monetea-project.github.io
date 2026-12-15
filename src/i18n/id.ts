import { siteConfig } from '../config/site';

const V = `v${siteConfig.version}`;

export const id = {
  lang: 'id',
  meta: {
    title: 'Monetea — Aplikasi Keuangan Pribadi Lokal, Privat & Gratis',
    description:
      'Atur anggaran harian, pantau tagihan & cicilan, dan cek sisa aman dibelanjakan tanpa drama akhir bulan. Data tersimpan lokal di perangkatmu, tanpa akun wajib & tanpa iklan.',
    ogTitle: 'Monetea — Meniti keuangan, selangkah demi selangkah',
    ogDescription:
      `Aplikasi keuangan pribadi dengan data tersimpan lokal di perangkat. Tersedia untuk Windows ${V}, versi Android gratis segera hadir.`,
  },
  brand: {
    name: 'Monetea',
    pronunciation: 'Meniti',
    tagline: 'Meniti keuangan, selangkah demi selangkah.',
    version: V,
  },
  nav: {
    links: [
      { label: 'Fitur', href: '/#fitur' },
      { label: 'Privasi', href: '/#privasi' },
      { label: 'Cara Kerja', href: '/#cara-kerja' },
      { label: 'Roadmap', href: '/#roadmap' },
      { label: 'FAQ', href: '/#faq' },
    ],
    cta: 'Gabung waitlist',
    themeLabel: 'Ganti tema gelap atau terang',
    menuLabel: 'Buka menu navigasi',
    langBadge: 'ID',
  },
  hero: {
    badge: `Versi Android sedang disiapkan · Windows ${V} sudah tersedia`,
    headline: 'Uangmu rapi, tanpa drama akhir bulan.',
    subheadline:
      'Catat pemasukan, pantau cicilan & tagihan rutin, dan cek sisa aman belanja harianmu. Semua tersimpan lokal di perangkatmu. Gratis, tanpa iklan, tanpa akun wajib.',
    waitlistMicrocopy:
      'Kami hanya mengirim 1–2 email saat versi Android siap diuji atau dirilis. Tanpa spam.',
    windowsCtaDesktop: `Download untuk Windows (${V})`,
    windowsCtaMobilePrefix: 'Pakai laptop?',
    windowsCtaMobileLink: `Download versi Windows (${V})`,
    windowsPendingNote:
      `Tautan unduhan Windows ${V} akan segera tersedia.`,
    windowsInstallNote:
      'Jika muncul “Windows melindungi PC Anda”, klik Info selengkapnya lalu Tetap jalankan.',
    frameTitle: 'Monetea — Dasbor · Desember 2026',
    screenshotAlt:
      'Tampilan dasbor Monetea desktop yang menampilkan kalender Desember 2026, grafik saldo, widget pasar, dan panel Saran Untukmu',
    androidBadgeTitle: 'Versi Android',
    androidBadgeStatus: 'Segera Hadir · Gratis',
    androidBadgeHint: 'Mockup Android belum tersedia',
  },
  platforms: {
    webLabel: 'Buka versi web',
    soon: 'Segera',
    webNote: 'Jalan di browser Chrome atau Edge. Datamu tetap disimpan di folder vault pilihanmu.',
    webPending: 'Tautan versi web akan segera tersedia.',
  },
  waitlist: {
    emailLabel: 'Alamat email untuk waitlist Android',
    placeholder: 'emailkamu@gmail.com',
    submit: 'Gabung waitlist',
    submitting: 'Mengirim...',
    invalidEmail: 'Masukkan alamat email yang valid (contoh: nama@gmail.com).',
    previewSuccess:
      'Email valid! (Mode pratinjau: endpoint waitlist akan dihubungkan di Tahap 5).',
    liveSuccess:
      'Berhasil terdaftar! Kami akan mengabari kamu saat Monetea Android siap diuji.',
    errorGeneric:
      'Gagal mengirim saat ini. Coba beberapa saat lagi.',
  },
  trustStrip: [
    {
      title: 'Tersimpan Lokal',
      desc: 'Data keuangan tidak dikirim ke server kami',
      icon: 'hard-drive',
    },
    {
      title: 'Tanpa Akun Wajib',
      desc: 'Langsung pakai tanpa login',
      icon: 'user-x',
    },
    {
      title: 'Tanpa Iklan',
      desc: 'Layar bersih, fokus ke uangmu',
      icon: 'eye-off',
    },
    {
      title: 'Fitur Inti Gratis',
      desc: 'Dipakai tanpa paywall dasar',
      icon: 'sparkles',
    },
  ],
  problemSolution: {
    eyebrow: 'Kenapa sering kecolongan?',
    title: 'Bukan karena boros, tapi karena angkanya tidak kelihatan.',
    subtitle:
      'Saat saldo tercampur dengan jatah kos, tagihan, dan cicilan, wajar kalau akhir bulan terasa mepet.',
    problemLabel: 'Masalah umum',
    solutionLabel: 'Cara Monetea membantu',
    items: [
      {
        problem:
          'Saldo di rekening terlihat masih aman, padahal ada sewa kos, listrik, atau cicilan yang belum terpotong.',
        solutionTitle: 'Sisa Aman Dibelanjakan & Tagihan Terdekat',
        solution:
          'Panel Arus Kas memisahkan anggaran dan tagihan rutin, lalu menampilkan batas aman belanja per hari langsung di depan mata.',
      },
      {
        problem:
          'Lupa tanggal jatuh tempo cicilan atau paylater sampai baru sadar saat sudah mendekati denda.',
        solutionTitle: 'Pengingat Jatuh Tempo & Saran untukmu',
        solution:
          'Tagihan dikenali otomatis per kategori dengan pengingat jatuh tempo, ditambah kartu Saran untukmu saat ada pos yang terlewat.',
      },
      {
        problem:
          'Malas pakai aplikasi keuangan karena wajib bikin akun, penuh iklan, atau khawatir data dipakai promosi pinjaman.',
        solutionTitle: 'Langsung Catat Tanpa Login',
        solution:
          'Buka aplikasi dan langsung catat di Buku Kas atau Jurnal. Data keuanganmu tetap tersimpan lokal di perangkatmu sendiri.',
      },
    ],
  },
  features: {
    eyebrow: `Fitur yang sudah berjalan di ${V}`,
    title: 'Lengkap untuk merapikan uang, tetap ringan dibaca.',
    subtitle:
      `Semua fitur di bawah ini sudah tersedia di aplikasi desktop Windows ${V}, bukan sekadar janji di atas kertas.`,
    items: [
      {
        title: 'Sisa Aman Dibelanjakan & Arus Kas',
        desc: 'Atur anggaran per kategori dan lihat jatah aman belanja per hari serta panel Tagihan Terdekat sebelum uang terpakai ke pos lain.',
        icon: 'wallet',
        tag: 'Arus Kas',
      },
      {
        title: 'Tagihan, Utang & Cicilan',
        desc: 'Catat cicilan atau tagihan rutin sekali saja. Tagihan dikenali otomatis per kategori lengkap dengan pengingat sebelum jatuh tempo.',
        icon: 'bell',
        tag: 'Pengingat',
      },
      {
        title: 'Panel "Saran untukmu"',
        desc: 'Tips otomatis yang dihitung dari angka keuanganmu sendiri, misalnya saat tagihan jatuh tempo hari ini atau kategori belanja belum dianggarkan.',
        icon: 'lightbulb',
        tag: 'Otomatis & Lokal',
      },
      {
        title: 'Dasbor, Kalender & Buku Kas',
        desc: 'Pantau grafik saldo (garis atau candlestick), tren pemasukan & pengeluaran bulanan, kalender harian, jurnal, transfer antar akun, dan saldo terkunci.',
        icon: 'bar-chart',
        tag: 'Pencatatan',
      },
      {
        title: 'Widget Pasar & Ekspor XLSX/PDF',
        desc: 'Pantau kurs USD/SGD/EUR→IDR, emas & perak/gram, BTC/ETH, IHSG, dan BI-Rate dalam satu panel, serta ekspor laporan ke XLSX dan PDF bergaya laporan formal (daftar isi, tabel bernomor, buku besar per pos).',
        disclaimer: 'Widget pasar hanya sebagai informasi referensi, bukan rekomendasi investasi.',
        icon: 'file-spreadsheet',
        tag: 'Referensi & Ekspor',
      },
      {
        title: 'Halaman Belajar & Personalisasi',
        desc: 'Dilengkapi Panduan Monetea, Glosarium istilah keuangan, dan tutorial singkat. Tersedia dalam 5 bahasa, mode gelap/terang, serta 6 warna aksen.',
        icon: 'book-open',
        tag: 'Edukasi',
      },
      {
        title: 'Sistem Kekayaan & Jurnal Umum',
        desc: 'Aset, Kewajiban, dan Ekuitas dalam satu tempat: kekayaan bersih terhitung otomatis, lengkap dengan buku besar per pos dan komposisi aset dalam diagram donat.',
        icon: 'landmark',
        tag: 'Kekayaan',
      },
      {
        title: 'Tujuan Keuangan & Rencana Pelunasan',
        desc: 'Urutkan tujuan tabunganmu dan lihat kapan tercapai, atau susun jadwal pelunasan utang sendiri. Tenggat otomatis menjadi tagihan di Arus Kas.',
        icon: 'target',
        tag: 'Perencanaan',
      },
      {
        title: 'Investasi (Beta) & Pantau Pasar',
        desc: 'Lihat nilai, modal, untung/rugi, dan alokasi portofolio dari Aset Investasimu, plus pantau harga saham, obligasi, pasar uang, komoditas, dan kripto dengan grafik tren hingga 10 tahun.',
        disclaimer: 'Data pasar hanya sebagai informasi referensi, bukan rekomendasi investasi.',
        icon: 'trending-up',
        tag: 'Beta',
      },
      {
        title: 'Backup Google Drive & Versi Web',
        desc: 'Cadangkan vault ke Google Drive-mu sendiri (opsional, otomatis harian), atau buka Monetea langsung di browser dengan format vault yang sama seperti versi desktop.',
        icon: 'cloud',
        tag: 'Opsional',
      },
    ],
  },
  showcase: {
    eyebrow: 'Lihat langsung isi aplikasinya',
    title: 'Tenang dipakai harian, mudah dipelajari dari nol.',
    tabs: [
      {
        id: 'dashboard',
        label: 'Dasbor & Saran untukmu',
        caption:
          'Kalender harian, grafik saldo, tren bulanan, widget pasar (referensi), dan kartu Saran untukmu dalam satu layar terstruktur.',
        frameTitle: 'Monetea — Dasbor · Desember 2026',
        alt: `Tangkapan layar dasbor Monetea ${V} menampilkan kalender Desember 2026, grafik candlestick, tren pemasukan dan pengeluaran, widget pasar, serta panel Saran Untukmu`,
      },
      {
        id: 'learn',
        label: 'Halaman Belajar',
        caption:
          'Panduan alur uang, Glosarium istilah (dari Saldo Awal sampai Candlestick), dan tutorial singkat berdurasi 3–4 menit.',
        frameTitle: 'Monetea — Belajar · Panduan & Glosarium',
        alt: 'Tangkapan layar halaman Belajar Monetea yang menampilkan Panduan Monetea, Glosarium istilah, dan tutorial singkat',
      },
    ],
    androidSlot: {
      badge: 'Mockup menyusul',
      title: 'Pratinjau Versi Android (Segera Hadir)',
      desc: 'Tampilan Android akan dipasang di sini setelah build perdananya siap.',
      previewRows: [
        { label: 'Sisa Aman / Hari', value: 'Contoh tampilan' },
        { label: 'Tagihan Terdekat', value: 'Pengingat lokal' },
        { label: 'Penyimpanan', value: '100% di HP kamu' },
      ],
    },
  },
  privacy: {
    eyebrow: 'Prinsip privasi Monetea',
    title: 'Datamu tetap di perangkatmu.',
    lead: 'Kami merancang Monetea tanpa ketergantungan server. Catatan pemasukan, saldo rekening, sampai cicilanmu tidak pernah diunggah ke cloud kami.',
    points: [
      {
        title: 'Tidak ada akun wajib',
        desc: 'Kamu tidak perlu menyerahkan email, nomor HP, atau password bank hanya untuk mencatat pengeluaran harian.',
      },
      {
        title: 'Tidak ada pelacak & iklan',
        desc: 'Riwayat transaksimu tidak diprofilkan untuk iklan pinjaman online, kartu kredit, atau produk keuangan apa pun.',
      },
      {
        title: 'Data sepenuhnya milikmu',
        desc: 'Kapan pun ingin pindah atau menyimpan arsip, kamu bisa mengekspor catatanmu langsung ke format XLSX dan PDF.',
      },
    ],
    diagram: {
      title: 'Alur data di Monetea',
      steps: [
        { label: 'Perangkatmu', sub: 'Windows / Android (segera)', status: 'Aktif' },
        { label: 'Penyimpanan Lokal', sub: 'Database di perangkat sendiri', status: 'Privat' },
        { label: 'Server Pihak Ketiga', sub: 'Tidak ada pengiriman data transaksi', status: 'Diblokir' },
      ],
      note: 'Kecuali kamu sendiri mengaktifkan backup opsional ke Google Drive-mu. Berkasnya masuk ke akun Google milikmu, bukan ke server kami.',
    },
  },
  howItWorks: {
    eyebrow: 'Mulai dalam hitungan menit',
    title: 'Tiga langkah merapikan alur uangmu.',
    subtitle:
      'Tidak perlu latar belakang akuntansi atau sinkronisasi rekening bank yang rumit.',
    steps: [
      {
        step: '01',
        title: 'Buat Buku Kas & Masukkan Saldo',
        desc: 'Catat saldo dompet, rekening, atau pisahkan dana tabungan sebagai saldo terkunci agar tidak ikut terpakai.',
      },
      {
        step: '02',
        title: 'Atur Anggaran & Tagihan Rutin',
        desc: 'Masukkan pos pengeluaran bulanan serta jadwal sewa kos atau cicilan supaya batas aman harian otomatis terhitung.',
      },
      {
        step: '03',
        title: 'Catat Harian & Ikuti Pengingatnya',
        desc: 'Cek ringkasan harian di kalender, pantau panel Saran untukmu, dan lihat tren bulananmu makin rapi.',
      },
    ],
  },
  roadmap: {
    eyebrow: 'Peta jalan produk',
    title: 'Sedang kami siapkan berikutnya.',
    subtitle:
      `Monetea saat ini aktif di Windows ${V}. Fitur di bawah ini adalah rencana pengembangan ke depan dan belum tersedia di versi sekarang.`,
    items: [
      {
        badge: 'Roadmap · Fokus Utama',
        status: 'Segera hadir, waitlist dibuka',
        title: 'Aplikasi Android (Gratis)',
        desc: 'Pencatatan harian, pengingat tagihan jatuh tempo, dan info Sisa Aman Dibelanjakan langsung di HP Android. Tetap lokal, tanpa iklan, dan fitur inti gratis.',
        highlight: true,
      },
      {
        badge: 'Roadmap · Opsional',
        status: 'Dalam rencana',
        title: 'Sinkronisasi Lintas Perangkat',
        desc: 'Opsi bagi pengguna yang ingin data tersinkron antara Windows, web, dan Android. Backup .zip dan backup Google Drive opsional sudah tersedia sekarang.',
        highlight: false,
      },
      {
        badge: 'Roadmap · Opsional',
        status: 'Dalam rencana',
        title: 'Konten Edukasi Keuangan Lanjutan',
        desc: 'Materi belajar tambahan yang membantu memperdalam pemahaman pengelolaan anggaran, utang, dan arus kas pribadi.',
        highlight: false,
      },
    ],
  },
  faq: {
    eyebrow: 'Pertanyaan umum',
    title: 'Hal yang sering ditanyakan sebelum mulai.',
    items: [
      {
        q: 'Kenapa Kasbook ganti nama jadi Monetea?',
        a: 'Nama Kasbook terlalu mirip produk lain. Monetea dibaca “Meniti”: meniti keuangan selangkah demi selangkah, dengan suasana santai seperti ngeteh (Money + Tea). Aplikasinya sama, dan data di vault lamamu tetap aman serta bisa dibuka seperti biasa.',
      },
      {
        q: 'Apakah Monetea benar-benar gratis?',
        a: 'Ya. Seluruh fitur inti pencatatan, anggaran Arus Kas, pengingat tagihan & cicilan, Sistem Kekayaan, Tujuan Keuangan, dasbor, ekspor XLSX/PDF, dan halaman Belajar gratis. Nantinya mungkin ada langganan opsional untuk fitur tambahan seperti sinkronisasi lintas perangkat dan konten edukasi lanjutan, sementara fitur inti tetap gratis.',
      },
      {
        q: 'Apakah data keuangan saya aman? Di mana data disimpan?',
        a: 'Semua catatan keuanganmu disimpan secara lokal di perangkatmu sendiri, tidak dikirim atau disimpan di server kami. Kamu tidak perlu membuat akun atau menghubungkan rekening bank untuk memakai Monetea. Satu-satunya yang diambil dari internet adalah harga publik untuk Pantau Pasar dan Widget Pasar. Catatan keuanganmu tidak ikut dikirim.',
      },
      {
        q: 'Kapan versi Android rilis?',
        a: 'Versi Android saat ini masih dalam pengembangan dan belum tersedia di Play Store. Daftarkan emailmu di waitlist supaya kamu langsung mendapat kabar saat versi uji coba atau rilis perdana siap.',
      },
      {
        q: 'Apakah ada iklan atau promosi pinjaman di dalam aplikasi?',
        a: 'Tidak ada. Monetea bebas iklan, bebas pop-up promosi produk keuangan, dan tidak pernah menjual atau memprofilkan data transaksimu.',
      },
      {
        q: 'Apakah Widget Pasar dan Pantau Pasar memberi rekomendasi investasi?',
        a: 'Tidak. Widget Pasar dan Pantau Pasar (kurs, emas, saham, obligasi, kripto, dan lainnya) hanya menampilkan informasi referensi, bukan saran atau rekomendasi investasi. Tab Investasi masih berstatus beta.',
      },
      {
        q: 'Bagaimana cara mencadangkan data sebelum fitur sinkronisasi tersedia?',
        a: `Di Monetea ${V}, kamu bisa mengekspor laporan ke XLSX atau PDF, membuat backup .zip dari vault, atau mengaktifkan backup otomatis harian ke Google Drive-mu sendiri (opsional, 14 salinan terakhir disimpan di folder “Monetea Backup”). Tanpa mengaktifkannya, semua data tetap hanya di komputermu.`,
      },
    ],
  },
  closingCta: {
    eyebrow: 'Mulai lebih tenang bulan ini',
    title: 'Siap rapikan keuanganmu tanpa ribet?',
    subtitle:
      `Daftar waitlist untuk mendapatkan kabar rilis versi Android gratis, atau langsung coba versi desktop Windows ${V} sekarang.`,
    note: 'Gratis untuk fitur inti · Tanpa iklan · Data tersimpan lokal di perangkatmu',
  },
  footer: {
    tagline: 'Aplikasi keuangan pribadi dengan data tersimpan lokal di perangkatmu.',
    versionLabel: `Rilis desktop aktif: Windows ${V}`,
    navTitle: 'Navigasi',
    legalTitle: 'Informasi & Kontak',
    privacyLinkLabel: 'Kebijakan Privasi Website & Waitlist',
    creditsLinkLabel: 'Kredit & Lisensi',
    madeByPrefix: 'Dibuat oleh',
    disclaimer:
      'Catatan: Widget Pasar dan Pantau Pasar di dalam aplikasi hanya menyajikan informasi referensi, bukan saran atau rekomendasi investasi. Tab Investasi masih beta.',
  },
  privacyPage: {
    title: 'Kebijakan Privasi Website & Waitlist — Monetea',
    description:
      'Penjelasan sederhana mengenai cara kerja data lokal di aplikasi Monetea dan pengelolaan alamat email pada waitlist Android.',
    backLabel: 'Kembali ke beranda',
    heading: 'Kebijakan Privasi Website & Waitlist',
    updated: 'Diperbarui: Desember 2026',
    sections: [
      {
        title: '1. Data di dalam aplikasi Monetea',
        body: `Aplikasi desktop Monetea (${V}) menyimpan seluruh catatan keuangan, buku kas, anggaran, tagihan, dan pengaturanmu secara lokal di perangkatmu sendiri. Kami tidak mengunggah, membaca, atau menyimpan database keuanganmu di server kami. Dua hal bisa melibatkan internet: Pantau Pasar dan Widget Pasar mengambil harga publik (tanpa mengirim catatanmu), dan backup Google Drive yang opsional menyimpan salinan ke akun Google milikmu sendiri, bukan ke server kami.`,
      },
      {
        title: '2. Email yang kamu daftarkan di waitlist Android',
        body: 'Saat kamu mengisi formulir waitlist di halaman ini, kami hanya mengumpulkan alamat email yang kamu masukkan secara sukarela. Email tersebut hanya digunakan untuk mengirimkan pemberitahuan terkait uji coba atau rilis versi Android Monetea. Email tidak dibagikan ke pihak ketiga dan tidak dipakai untuk pemasaran produk lain.',
      },
      {
        title: '3. Analitik kunjungan website tanpa pelacak invasif',
        body: 'Website ini dirancang tanpa Google Analytics, tanpa pixel iklan, dan tanpa cookie pelacak lintas situs. Jika analitik web aktif, kami hanya menggunakan statistik agregat ramah privasi tanpa menyimpan identitas pribadi pengunjung.',
      },
      {
        title: '4. Hak untuk menghapus email dari waitlist',
        body: 'Kamu dapat meminta penghapusan alamat emailmu dari daftar waitlist kapan saja dengan menghubungi kontak resmi kami di bawah ini.',
      },
    ],
  },
  creditsPage: {
    title: 'Kredit & Lisensi — Monetea',
    description: 'Siapa yang membuat Monetea dan daftar aset sumber terbuka yang dipakai di website ini.',
    heading: 'Kredit & Lisensi',
    makerTitle: 'Pembuat',
    makerBody: 'Monetea, baik aplikasinya maupun website ini, dirancang dan dikembangkan oleh',
    assetsTitle: 'Aset sumber terbuka',
    assetsIntro: 'Website ini memakai karya sumber terbuka berikut. Terima kasih kepada para pembuatnya.',
    assets: [
      { name: 'Playfair Display', role: 'Font judul', author: 'Claus Eggers Sørensen', license: 'SIL Open Font License 1.1', href: 'https://github.com/clauseggers/Playfair' },
      { name: 'Plus Jakarta Sans', role: 'Font teks', author: 'Tokotype', license: 'SIL Open Font License 1.1', href: 'https://github.com/tokotype/PlusJakartaSans' },
      { name: 'Lucide', role: 'Ikon', author: 'Lucide Contributors', license: 'ISC License', href: 'https://lucide.dev' },
      { name: 'Astro', role: 'Framework website', author: 'The Astro Technology Company', license: 'MIT License', href: 'https://astro.build' },
      { name: 'Tailwind CSS', role: 'Styling', author: 'Tailwind Labs', license: 'MIT License', href: 'https://tailwindcss.com' },
    ],
    screenshotNote: 'Seluruh tangkapan layar di halaman ini berasal dari aplikasi Monetea sendiri.',
  },
} as const;

export type LocaleDict = typeof id;
