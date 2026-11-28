"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ImageData } from "@/lib/images";

type Item = ImageData & { caption?: string; alt: string };

/** Galería a tamaño grande + visor a pantalla completa (teclado y gestos). */
export function Gallery({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const move = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, move]);

  const touchX = useRef(0);

  return (
    <>
      <div className="grid gap-5">
        {items.map((img, i) => (
          <figure key={img.src + i}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-card)] bg-sand"
              aria-label={`Ampliar imagen: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(min-width: 1280px) 1200px, 100vw"
                placeholder={img.blurDataURL ? "blur" : "empty"}
                blurDataURL={img.blurDataURL}
                priority={i === 0}
                className="h-auto w-full transition duration-700 group-hover:scale-[1.02]"
              />
            </button>
            {img.caption && <figcaption className="mt-3 text-sm text-ink-soft">{img.caption}</figcaption>}
          </figure>
        ))}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4"
          onClick={close}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
          }}
        >
          <Image
            src={items[open].src}
            alt={items[open].alt}
            width={items[open].width}
            height={items[open].height}
            sizes="100vw"
            className="max-h-[90vh] w-auto rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button onClick={close} className="absolute top-5 right-5 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-brand hover:text-ink" aria-label="Cerrar">
            ×
          </button>
          {items.length > 1 && (
            <>
              <button onClick={(e) => { e.stopPropagation(); move(-1); }} className="absolute left-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-brand hover:text-ink" aria-label="Anterior">‹</button>
              <button onClick={(e) => { e.stopPropagation(); move(1); }} className="absolute right-4 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-brand hover:text-ink" aria-label="Siguiente">›</button>
            </>
          )}
        </div>
      )}
    </>
  );
}
