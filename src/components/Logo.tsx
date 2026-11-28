/**
 * Logo SANDIN 3D.
 * Símbolo: tres capas apiladas (impresión capa a capa), la superior en amarillo.
 * Wordmark: "SANDIN" en negro + "3D" en amarillo, misma tipografía que la marca.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 5 43 14.5 24 24 5 14.5Z" fill="var(--color-brand)" />
      <path d="M5 22 24 31.5 43 22" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M5 30 24 39.5 43 30" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({
  className = "",
  inverted = false,
  tagline = false,
}: {
  className?: string;
  inverted?: boolean;
  tagline?: boolean;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${inverted ? "text-white" : "text-ink"} ${className}`}>
      <LogoMark className="h-9 w-9 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="text-[1.45rem] font-extrabold tracking-[0.04em]">
          SANDIN <span className="text-brand">3D</span>
        </span>
        {tagline && (
          <span className="mt-1 flex items-center gap-1.5 text-[0.55rem] font-semibold tracking-[0.32em] opacity-80">
            <span className="h-px w-3 bg-current" />
            DISEÑO · IMPRESIÓN
            <span className="h-px w-3 bg-current" />
          </span>
        )}
      </span>
    </span>
  );
}
