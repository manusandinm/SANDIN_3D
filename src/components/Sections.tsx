import { marqueeItems, processSteps, services, site, valueProps } from "@/content/site";
import { ArrowIcon, Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function SectionTitle({
  eyebrow,
  title,
  accent,
  text,
  center = false,
  inverted = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  center?: boolean;
  inverted?: boolean;
}) {
  return (
    <Reveal className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <p className={`mb-4 inline-flex items-center gap-3 text-sm font-bold tracking-[0.2em] uppercase ${inverted ? "text-brand" : "text-brand-dark"}`}>
        <span className="h-0.5 w-8 bg-brand" />
        {eyebrow}
      </p>
      <h2 className={`text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl lg:text-6xl ${inverted ? "text-white" : ""}`}>
        {title} {accent && <span className="text-brand">{accent}</span>}
      </h2>
      {text && <p className={`mt-5 text-lg leading-relaxed ${inverted ? "text-white/70" : "text-ink-soft"}`}>{text}</p>}
    </Reveal>
  );
}

/* ───────────── Cinta en movimiento ───────────── */
export function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative -rotate-1 overflow-hidden bg-ink py-5 text-white" aria-hidden="true">
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-10 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {item}
            <svg viewBox="0 0 48 48" className="h-6 w-6 text-brand"><path d="M24 5 43 14.5 24 24 5 14.5Z" fill="currentColor" /></svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Propuesta de valor ───────────── */
export function ValueProps() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Por qué SANDIN 3D"
          title="Tu idea, convertida en una pieza"
          accent="que se recuerda."
          text="No vendemos catálogo: diseñamos piezas únicas para tu negocio y nos encargamos de todo el proceso, del primer boceto al pedido terminado."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <article className="group h-full rounded-[var(--radius-card)] border border-ink/8 bg-white p-7 transition duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_24px_50px_-24px_rgb(249_177_11/0.7)]">
                <div className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand-dark transition group-hover:bg-brand group-hover:text-ink">
                  <Icon name={v.icon} className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold">{v.title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{v.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Servicios / para quién ───────────── */
export function Services() {
  return (
    <section id="servicios" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          eyebrow="Qué hacemos"
          title="Pensado para la"
          accent="restauración."
          text="Nuestro foco son restaurantes, bares, caterings y eventos. Pero si tienes otro proyecto, también lo hacemos realidad."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 100}>
              <article
                className={`group relative h-full overflow-hidden rounded-[var(--radius-card)] p-8 transition duration-300 hover:-translate-y-1 sm:p-10 ${
                  s.featured ? "bg-ink text-white" : "bg-white"
                }`}
              >
                <div className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand/15 transition-transform duration-500 group-hover:scale-150" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <Icon name={s.icon} className="h-11 w-11 text-brand" />
                    {s.featured && (
                      <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">Nuestra especialidad</span>
                    )}
                  </div>
                  <h3 className="mt-6 text-2xl font-extrabold sm:text-3xl">{s.title}</h3>
                  <p className={`mt-3 text-lg ${s.featured ? "text-white/70" : "text-ink-soft"}`}>{s.text}</p>
                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {s.items.map((it) => (
                      <li key={it} className="flex items-center gap-2.5 font-medium">
                        <span className="h-2 w-2 shrink-0 rotate-45 bg-brand" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────── Proceso ───────────── */
export function Process() {
  return (
    <section id="proceso" className="relative overflow-hidden bg-ink py-24 text-white sm:py-32">
      <div className="bed-grid pointer-events-none absolute inset-0 opacity-[0.08] invert" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionTitle
          inverted
          eyebrow="Cómo trabajamos"
          title="De la idea a tu mesa"
          accent="en 4 pasos."
          text="Sin sorpresas: ves el diseño y el presupuesto cerrado antes de que fabriquemos nada."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          {/* Línea que une los pasos (escritorio) */}
          <span className="absolute top-8 right-[12%] left-[12%] hidden h-0.5 bg-[repeating-linear-gradient(90deg,var(--color-brand)_0_10px,transparent_10px_18px)] md:block" />
          {processSteps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 150} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
                <div className="relative z-10 grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand text-ink shadow-[0_0_0_8px_var(--color-ink)]">
                  <Icon name={step.icon} className="h-8 w-8" />
                  <span className="absolute -top-2 -right-2 grid h-7 w-7 place-items-center rounded-full bg-white text-sm font-extrabold text-ink">
                    {i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold md:mt-6">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-white/65">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────── Banda amarilla de llamada a la acción ───────────── */
export function CtaBand() {
  const wa = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent("¡Hola SANDIN 3D! Tengo una idea y me gustaría pediros presupuesto.")}`;
  return (
    <section className="px-5 py-20 sm:px-8">
      <Reveal className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.25rem] bg-brand px-7 py-14 sm:px-14 sm:py-16">
        <svg viewBox="0 0 48 48" className="absolute -right-10 -bottom-16 h-80 w-80 text-ink/8" aria-hidden="true">
          <path d="M24 5 43 14.5 24 24 5 14.5Z" fill="currentColor" />
          <path d="M5 22 24 31.5 43 22M5 30 24 39.5 43 30" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
        <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div>
            <h2 className="max-w-2xl text-4xl leading-[1.02] font-extrabold tracking-tight sm:text-5xl">
              ¿Tienes una idea? <br className="hidden sm:block" />
              La diseñamos contigo.
            </h2>
            <p className="mt-4 max-w-xl text-lg text-ink/75">Mándanos un boceto, una foto o simplemente cuéntanoslo. Te respondemos con propuesta y presupuesto.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row lg:flex-col">
            <a href="#contacto" className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 font-bold text-white transition hover:-translate-y-0.5">
              Pedir presupuesto <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 font-bold text-ink transition hover:-translate-y-0.5">
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
