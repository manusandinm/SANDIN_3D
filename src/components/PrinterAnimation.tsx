/**
 * Una impresora 3D imprimiendo un jarrón bicolor capa a capa.
 * 100% CSS (sin librerías ni imágenes): pesa casi nada y va fluido en móvil.
 */
const LAYERS = 30;
const LAYER_GAP = 9; // px entre capas
const BED = 34; // px desde abajo donde empieza la pieza
const ELLIPSE = 0.3; // alto de la elipse respecto al ancho

// Perfil del jarrón: ancho de cada capa (px)
const widthAt = (i: number) => {
  const t = i / (LAYERS - 1);
  return Math.round(140 + 80 * Math.sin(t * Math.PI * 0.9));
};

export function PrinterAnimation() {
  const topLayerBottom = BED + (LAYERS - 1) * LAYER_GAP;
  const vars = {
    "--nozzle-from": `${BED + widthAt(0) * ELLIPSE}px`,
    "--nozzle-to": `${topLayerBottom + widthAt(LAYERS - 1) * ELLIPSE}px`,
  } as React.CSSProperties;

  return (
    <div className="relative mx-auto h-[420px] w-[340px] select-none" style={vars} aria-hidden="true">
      {/* Halo amarillo */}
      <div className="absolute inset-x-0 top-10 mx-auto h-72 w-72 rounded-full bg-brand/30 blur-3xl" />

      {/* Estructura de la impresora */}
      <div className="absolute inset-y-4 left-2 w-3 rounded-full bg-ink" />
      <div className="absolute inset-y-4 right-2 w-3 rounded-full bg-ink" />
      <div className="absolute inset-x-0 top-2 mx-auto h-3 w-full rounded-full bg-ink" />

      {/* Cama de impresión */}
      <div className="absolute inset-x-6 bottom-2 h-16 rounded-[50%] bg-ink shadow-[0_20px_40px_-10px_rgb(0_0_0/0.45)]" />
      <div className="bed-grid absolute inset-x-9 bottom-4 h-12 rounded-[50%] bg-ink-soft opacity-90" />

      {/* Capas */}
      {Array.from({ length: LAYERS }, (_, i) => {
        const w = widthAt(i);
        const cocoa = i < 8; // acabado bicolor: base marrón, cuerpo amarillo
        return (
          <span
            key={i}
            className="printer-layer"
            style={
              {
                "--i": i,
                width: w,
                height: w * ELLIPSE,
                bottom: BED + i * LAYER_GAP,
                ...(cocoa && {
                  background: "linear-gradient(180deg,#8a7062 0%,var(--color-cocoa) 55%,#4f3d34 100%)",
                }),
              } as React.CSSProperties
            }
          />
        );
      })}

      {/* Eje X + cabezal que sube con la pieza */}
      <div className="printer-nozzle absolute inset-x-0 z-10" style={{ bottom: "var(--nozzle-from)" }}>
        <div className="absolute inset-x-1 bottom-12 h-2.5 rounded-full bg-ink/90" />
        <div className="relative mx-auto w-14" style={{ animation: "nozzle-sweep 0.7s ease-in-out infinite alternate" }}>
          <div className="h-11 rounded-lg bg-ink shadow-lg">
            <div className="mx-auto h-1.5 w-8 translate-y-3 rounded-full bg-brand" />
          </div>
          <div className="mx-auto h-0 w-0 border-x-[9px] border-t-[12px] border-x-transparent border-t-ink" />
          <div className="mx-auto -mt-0.5 h-2 w-2 rounded-full bg-brand shadow-[0_0_14px_4px_rgb(249_177_11/0.9)]" />
        </div>
      </div>
    </div>
  );
}
