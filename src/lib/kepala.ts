import { ALAMAT_SITUS } from "./situs";

/** Judul, deskripsi, dan pratinjau tautan untuk satu halaman. */
export const kepala = (jalur: string, judul: string, deskripsi: string) => ({
  links: [{ href: `${ALAMAT_SITUS}${jalur}`, rel: "canonical" }],
  meta: [
    { title: judul },
    { content: deskripsi, name: "description" },
    { content: "website", property: "og:type" },
    { content: "id_ID", property: "og:locale" },
    { content: "Monetea", property: "og:site_name" },
    { content: `${ALAMAT_SITUS}${jalur}`, property: "og:url" },
    { content: judul, property: "og:title" },
    { content: deskripsi, property: "og:description" },
    { content: `${ALAMAT_SITUS}/pratinjau.jpg`, property: "og:image" },
    { content: "1200", property: "og:image:width" },
    { content: "630", property: "og:image:height" },
    { content: "summary_large_image", name: "twitter:card" },
  ],
});
