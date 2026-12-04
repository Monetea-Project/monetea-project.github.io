export const siteConfig = {
  // Versi aplikasi Windows yang dirilis. Satu-satunya tempat nomor versi; semua teks di situs memakai nilai ini.
  version: '2.0.0',
  // Installer terbaru di GitHub Releases (repo publik kasbook/releases). Link "latest" ikut rilis baru selama
  // nama berkasnya tetap Kasbook-Setup.exe. Variabel Actions PUBLIC_WINDOWS_DOWNLOAD_URL (bila diisi) menimpanya.
  windowsDownloadUrl:
    (import.meta.env.PUBLIC_WINDOWS_DOWNLOAD_URL as string | undefined) ||
    'https://github.com/kasbook/releases/releases/latest/download/Kasbook-Setup.exe',
  // TODO: Isi endpoint waitlist (Google Apps Script / Supabase / Cloudflare D1)
  waitlistEndpoint: (import.meta.env.PUBLIC_WAITLIST_URL as string | undefined) ?? '',
  // Email kontak (tampil di footer & kebijakan privasi). Ganti bila nanti ada email di domain sendiri.
  contactEmail: 'nurhanifshiddiqagustian@gmail.com',
  developerName: 'Nurhanif Shiddiq Agustian Ayubinata',
  // Analytics ramah privasi (opsional, cookie-less; hanya aktif jika diisi)
  umamiScriptUrl: (import.meta.env.PUBLIC_UMAMI_SCRIPT_URL as string | undefined) ?? '',
  umamiWebsiteId: (import.meta.env.PUBLIC_UMAMI_WEBSITE_ID as string | undefined) ?? '',
  cfBeaconToken: (import.meta.env.PUBLIC_CF_BEACON_TOKEN as string | undefined) ?? '',
} as const;
