import { Moon, Sun } from "lucide-react";
import { IconButton } from "@/components/ui/icon-button-clean";

const gantiTema = () => {
  const gelap = document.documentElement.classList.toggle("dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", gelap ? "#181818" : "#faf9f6");
  try {
    localStorage.setItem("monetea-theme", gelap ? "dark" : "light");
  } catch {
    // Penyimpanan diblokir: tema tetap berganti untuk kunjungan ini.
  }
};

/** Ikon dipilih lewat CSS, jadi benar sejak HTML pertama tampil. */
export const TombolTema = () => (
  <IconButton
    icon={
      <>
        <span className="hidden dark:block">
          <Sun />
        </span>
        <span className="dark:hidden">
          <Moon />
        </span>
      </>
    }
    label="Ganti tema gelap atau terang"
    onClick={gantiTema}
  />
);
