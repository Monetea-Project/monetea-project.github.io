import type { FormEvent } from "react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button-clean";
import { TextField } from "@/components/ui/text-field-clean";

type Keadaan = "siap" | "mengirim" | "berhasil" | "salah" | "gagal";

const GALAT: Partial<Record<Keadaan, string>> = {
  gagal: "Email belum terkirim. Periksa internetmu, lalu coba lagi.",
  salah: "Periksa lagi emailnya. Contoh: nama@gmail.com",
};

const kirim = async (form: HTMLFormElement): Promise<Keadaan> => {
  try {
    const jawaban = await fetch("/api/waitlist", {
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
      headers: { "Content-Type": "application/json" },
      method: "POST",
    });
    if (jawaban.ok) {
      return "berhasil";
    }
    return jawaban.status === 400 ? "salah" : "gagal";
  } catch {
    return "gagal";
  }
};

export const FormWaitlist = () => {
  const [keadaan, setKeadaan] = useState<Keadaan>("siap");
  const isian = useRef<HTMLInputElement>(null);

  const daftar = async (peristiwa: FormEvent<HTMLFormElement>) => {
    peristiwa.preventDefault();
    const form = peristiwa.currentTarget;
    if (!(isian.current?.value.trim() && isian.current.validity.valid)) {
      setKeadaan("salah");
      isian.current?.focus();
      return;
    }
    setKeadaan("mengirim");
    const hasil = await kirim(form);
    setKeadaan(hasil);
    if (hasil === "berhasil") {
      form.reset();
    }
  };

  return (
    <form className="space-y-3 text-left" noValidate onSubmit={daftar}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <TextField
          autoComplete="email"
          className="flex-1"
          error={GALAT[keadaan]}
          inputMode="email"
          label="Email"
          maxLength={254}
          name="email"
          placeholder="nama@gmail.com"
          ref={isian}
          type="email"
        />
        <Button
          className="sm:mt-7"
          loading={keadaan === "mengirim"}
          size="lg"
          type="submit"
          variant="secondary"
        >
          Kabari saya
        </Button>
      </div>
      {/* Kolom jebakan: tidak terlihat orang, tetapi diisi bot. */}
      <div aria-hidden="true" className="hidden">
        <input autoComplete="off" name="situs" tabIndex={-1} type="text" />
      </div>
      <p aria-live="polite" className="text-sm" role="status">
        {keadaan === "berhasil" ? (
          <span className="text-naik font-semibold">
            Tercatat. Kami kabari saat aplikasi Android siap.
          </span>
        ) : (
          <span className="text-redup">
            Hanya untuk kabar Android, satu atau dua email.{" "}
            <a className="tautan" href="/kebijakan-privasi">
              Kebijakan privasi
            </a>
          </span>
        )}
      </p>
    </form>
  );
};
