interface Env {
  DB: D1Database;
}

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/u;
const PANJANG_MAKS = 254;

/** Email rapi (huruf kecil, tanpa spasi tepi), atau null bila tidak sah. */
export const rapikanEmail = (nilai: unknown): string | null => {
  if (typeof nilai !== "string") {
    return null;
  }
  const email = nilai.trim().toLowerCase();
  return email.length <= PANJANG_MAKS && POLA_EMAIL.test(email) ? email : null;
};

export const onRequestPost: PagesFunction<Env> = async ({ env, request }) => {
  // Wajib JSON: situs lain tidak bisa mengirimnya lewat form biasa.
  if (!request.headers.get("Content-Type")?.includes("application/json")) {
    return Response.json({ ok: false }, { status: 415 });
  }
  const isi = await request
    .json<{ email?: unknown; situs?: unknown } | null>()
    .catch(() => null);
  const email = rapikanEmail(isi?.email);
  if (!email) {
    return Response.json({ ok: false }, { status: 400 });
  }
  // Kolom jebakan hanya terisi oleh bot. Jawabannya tetap "berhasil" supaya bot tidak belajar.
  if (!isi?.situs) {
    // Email yang sudah ada dibiarkan, dan jawabannya sama supaya daftar tidak bisa ditebak.
    await env.DB.prepare("INSERT OR IGNORE INTO waitlist (email) VALUES (?)")
      .bind(email)
      .run();
  }
  return Response.json({ ok: true });
};
