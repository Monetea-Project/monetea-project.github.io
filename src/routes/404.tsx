import { createFileRoute } from "@tanstack/react-router";
import { TidakDitemukan } from "@/components/tidak-ditemukan";

export const Route = createFileRoute("/404")({
  component: TidakDitemukan,
  head: () => ({
    meta: [
      { title: "Halaman tidak ditemukan · Monetea" },
      { content: "noindex", name: "robots" },
    ],
  }),
});
