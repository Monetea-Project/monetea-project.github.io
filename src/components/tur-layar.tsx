import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control-clean";
import { LAYAR } from "@/lib/isi";

const idPanel = (layar: string) => `layar-${layar}`;

export const TurLayar = () => {
  const [pilihan, setPilihan] = useState("dashboard");
  return (
    <div>
      <SegmentedControl
        aria-label="Bagian aplikasi"
        kind="tabs"
        onChange={setPilihan}
        options={LAYAR.map(({ label, value }) => ({
          controls: idPanel(value),
          label,
          value,
        }))}
        size="lg"
        value={pilihan}
      />
      {LAYAR.map(({ keterangan, label, value }) => (
        <div
          aria-label={label}
          className="mt-6"
          hidden={value !== pilihan}
          id={idPanel(value)}
          key={value}
          role="tabpanel"
        >
          <p className="text-redup max-w-2xl">{keterangan}</p>
          <div className="mt-6 grid items-end gap-6 md:grid-cols-[1fr_220px]">
            <img
              alt={`Layar ${label} Monetea di komputer, berisi data contoh`}
              className="gambar hidden md:block"
              height={1200}
              loading="lazy"
              src={`/gambar/${value}-komputer.webp`}
              width={1920}
            />
            <img
              alt={`Layar ${label} Monetea di HP, berisi data contoh`}
              className="gambar mx-auto w-full max-w-72"
              height={1688}
              loading="lazy"
              src={`/gambar/${value}-hp.webp`}
              width={780}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
