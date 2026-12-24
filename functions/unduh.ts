const RILIS = "https://github.com/Monetea-Project/monetea-web-app/releases";
const VERSI = /^version:\s*(?<versi>\d+\.\d+\.\d+)\s*$/mu;

/** Alamat installer dari isi latest.yml, atau null bila isinya tidak dikenali. */
export const alamatInstaller = (latestYml: string): string | null => {
  const versi = VERSI.exec(latestYml)?.groups?.versi;
  return versi
    ? `${RILIS}/download/v${versi}/Monetea-Setup-${versi}.exe`
    : null;
};

/**
 * Tombol unduh selalu ke installer terbaru. latest.yml dibaca langsung karena
 * API GitHub membatasi jumlah permintaan per alamat IP, dan IP Cloudflare dipakai bersama.
 */
export const onRequestGet: PagesFunction = async () => {
  let tujuan: string | null = null;
  try {
    const jawaban = await fetch(`${RILIS}/latest/download/latest.yml`, {
      cf: { cacheEverything: true, cacheTtl: 300 },
      signal: AbortSignal.timeout(5000),
    });
    if (jawaban.ok) {
      tujuan = alamatInstaller(await jawaban.text());
    }
  } catch {
    // GitHub sedang tidak bisa dihubungi: pengunjung diantar ke halaman rilis.
  }
  return new Response(null, {
    headers: {
      "Cache-Control": "no-store",
      Location: tujuan ?? `${RILIS}/latest`,
    },
    status: 302,
  });
};
