import { heroBadges, valueProps } from "@/content/site";
import { ArrowIcon, Icon } from "./Icon";
import { PrinterAnimation } from "./PrinterAnimation";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      {/* Fondo: rejilla de cama de impresión que se desvanece */}
      <div className="bed-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black_10%,transparent_70%)]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-4 py-1.5 text-sm font-medium text-ink-soft backdrop-blur">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
            </span>
            Impresión 3D para hostelería y eventos
          </p>

          <h1 className="text-[2.9rem] leading-[0.98] font-extrabold tracking-tight sm:text-6xl lg:text-[5.2rem]">
            <span className="print-reveal">Diseño exclusivo,</span>
            <br />
            <span className="print-reveal text-brand" style={{ "--print-delay": "1.1s" } as React.CSSProperties}>
              impreso en 3D.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Creamos posavasos, señalética, números de mesa y piezas a medida para restaurantes y eventos.
            Tú traes la idea; nosotros la <strong className="font-semibold text-ink">diseñamos, la fabricamos y te la entregamos</strong> lista para usar.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contacto"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-4 text-base font-bold text-ink shadow-[0_12px_30px_-10px_rgb(249_177_11/0.9)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgb(249_177_11/0.9)]"
            >
              Cuéntanos tu idea
              <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-ink px-7 py-4 text-base font-bold transition hover:bg-ink hover:text-white"
            >
              Ver proyectos
            </a>
          </div>

          {/* "Incluye", igual que en la ficha de producto */}
          <div className="mt-12">
            <div className="flex items-center gap-4">
              <span className="text-sm font-extrabold tracking-wider">INCLUYE</span>
              <span className="h-px flex-1 bg-brand" />
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-y-5 sm:grid-cols-4 sm:divide-x sm:divide-brand/60">
              {heroBadges.map((label, i) => (
                <li key={label} className="flex flex-col items-center gap-2 px-2 text-center text-[0.95rem] leading-tight text-ink-soft">
                  <Icon name={valueProps[i]?.icon ?? "star"} className="h-9 w-9 text-brand" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="relative h-[336px] w-[272px] sm:h-[420px] sm:w-[340px]"><div className="absolute top-0 left-0 origin-top-left scale-[0.8] sm:scale-100">
            <PrinterAnimation />
          </div></div>

          {/* Chips flotantes */}
          <div className="float-slow absolute top-6 left-0 hidden rounded-2xl bg-white px-4 py-3 shadow-xl sm:block lg:-left-6">
            <p className="text-xs font-medium text-ink-soft">Tirada</p>
            <p className="text-2xl font-extrabold">1 – 1.000<span className="text-brand">+</span></p>
          </div>
          <div className="float-slower absolute right-0 bottom-16 hidden rounded-2xl bg-ink px-4 py-3 text-white shadow-xl sm:block lg:-right-4">
            <p className="text-xs font-medium text-white/60">Acabado</p>
            <p className="flex items-center gap-2 text-lg font-bold">
              <span className="h-4 w-4 rounded-full bg-[linear-gradient(90deg,var(--color-cocoa)_50%,var(--color-brand)_50%)]" />
              Bicolor premium
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
