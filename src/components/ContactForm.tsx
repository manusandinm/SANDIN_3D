"use client";

import { useState } from "react";
import { ArrowIcon } from "./Icon";

const TYPES = ["Restaurante / bar", "Evento / catering", "Empresa / marca", "Particular", "Otro"];
const MAX_MB = 4;

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "error"; message: string };

const field =
  "w-full rounded-2xl border border-ink/12 bg-white px-4 py-3.5 text-base outline-none transition placeholder:text-ink/35 focus:border-brand focus:ring-4 focus:ring-brand/25";

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [fileName, setFileName] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const file = data.get("file");
    if (file instanceof File && file.size > MAX_MB * 1024 * 1024) {
      setStatus({ kind: "error", message: `El archivo supera ${MAX_MB} MB. Puedes enviarlo luego por email o WhatsApp.` });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "No se pudo enviar. Inténtalo de nuevo.");
      setStatus({ kind: "ok" });
      form.reset();
      setFileName("");
    } catch (err) {
      setStatus({ kind: "error", message: err instanceof Error ? err.message : "Error inesperado" });
    }
  }

  if (status.kind === "ok") {
    return (
      <div className="flex h-full min-h-[420px] flex-col items-center justify-center rounded-[var(--radius-card)] bg-white p-10 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-brand text-4xl">✓</div>
        <h3 className="mt-6 text-3xl font-extrabold">¡Recibido!</h3>
        <p className="mt-3 max-w-sm text-lg text-ink-soft">Gracias por contarnos tu idea. Te respondemos en menos de 48 h laborables.</p>
        <button onClick={() => setStatus({ kind: "idle" })} className="mt-8 font-semibold underline decoration-brand decoration-2 underline-offset-4">
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4 rounded-[var(--radius-card)] bg-white p-6 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.25)] sm:grid-cols-2 sm:p-9">
      {/* Anti-spam: campo invisible para personas */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <label className="grid gap-2">
        <span className="text-sm font-semibold">Nombre *</span>
        <input name="name" required maxLength={120} autoComplete="name" placeholder="Tu nombre" className={field} />
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-semibold">Negocio / empresa</span>
        <input name="company" maxLength={160} autoComplete="organization" placeholder="Restaurante, evento…" className={field} />
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-semibold">Email *</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder="tu@email.com" className={field} />
      </label>
      <label className="grid gap-2">
        <span className="text-sm font-semibold">Teléfono</span>
        <input name="phone" type="tel" maxLength={40} autoComplete="tel" placeholder="600 000 000" className={field} />
      </label>

      <fieldset className="grid gap-2 sm:col-span-2">
        <legend className="mb-2 text-sm font-semibold">¿Para qué es?</legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t, i) => (
            <label key={t} className="cursor-pointer">
              <input type="radio" name="type" value={t} defaultChecked={i === 0} className="peer sr-only" />
              <span className="inline-block rounded-full border border-ink/12 px-4 py-2 text-sm font-medium transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-4 peer-focus-visible:ring-brand/40 hover:border-brand">
                {t}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="grid gap-2 sm:col-span-2">
        <span className="text-sm font-semibold">Cuéntanos tu idea *</span>
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={4000}
          rows={5}
          placeholder="Qué te gustaría hacer, cantidades aproximadas, fecha del evento…"
          className={`${field} resize-y`}
        />
      </label>

      <label className="group flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-dashed border-ink/15 p-4 transition hover:border-brand sm:col-span-2">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-xl font-bold text-brand-dark group-hover:bg-brand group-hover:text-ink">+</span>
        <span className="min-w-0 text-sm">
          <span className="block truncate font-semibold">{fileName || "Adjunta un boceto, foto o logo (opcional)"}</span>
          <span className="text-ink-soft">JPG, PNG, PDF · máx. {MAX_MB} MB</span>
        </span>
        <input
          type="file"
          name="file"
          accept="image/*,application/pdf"
          className="sr-only"
          onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
        />
      </label>

      <label className="flex items-start gap-3 text-sm text-ink-soft sm:col-span-2">
        <input type="checkbox" name="privacy" required className="mt-0.5 h-5 w-5 accent-[var(--color-brand)]" />
        <span>Acepto que SANDIN 3D use estos datos solo para responder a mi consulta.</span>
      </label>

      {status.kind === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700 sm:col-span-2">
          {status.message}
        </p>
      )}

      <button
        type="submit"
        disabled={status.kind === "sending"}
        className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-8 py-4 text-lg font-bold text-ink transition hover:-translate-y-0.5 disabled:opacity-60 sm:col-span-2"
      >
        {status.kind === "sending" ? "Enviando…" : "Enviar mi idea"}
        <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
      </button>
    </form>
  );
}
