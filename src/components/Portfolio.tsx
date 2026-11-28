"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, projects, type Category } from "@/content/projects";
import { projectImage } from "@/lib/images";
import { ArrowIcon } from "./Icon";

const label = (c: Category) => categories.find((x) => x.id === c)?.label ?? c;

export function PortfolioGrid() {
  const [filter, setFilter] = useState<Category | "todos">("todos");
  const list = useMemo(
    () => (filter === "todos" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <>
      <div className="mt-10 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]" role="tablist" aria-label="Filtrar proyectos">
        {categories.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={filter === c.id}
            onClick={() => setFilter(c.id)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              filter === c.id ? "bg-ink text-white" : "bg-white text-ink-soft ring-1 ring-ink/10 hover:ring-brand"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
        {list.map((p, i) => {
          const img = projectImage(p.slug, p.cover);
          const big = i === 0;
          return (
            <Link
              key={p.slug}
              href={`/proyectos/${p.slug}`}
              className={`group relative block overflow-hidden rounded-[var(--radius-card)] bg-sand ${
                big ? "aspect-[4/5] sm:aspect-[16/11] lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:min-h-[640px]" : "aspect-[4/5]"
              }`}
            >
              <Image
                src={img.src}
                alt={p.title}
                fill
                sizes={big ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                placeholder={img.blurDataURL ? "blur" : "empty"}
                blurDataURL={img.blurDataURL}
                priority={big}
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold text-ink">{label(p.category)}</span>
                  <h3 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">{p.title}</h3>
                  <p className="mt-1.5 max-w-md text-white/75">{p.summary}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:bg-brand group-hover:-rotate-45">
                  <ArrowIcon className="h-5 w-5" />
                </span>
              </div>
            </Link>
          );
        })}

        {/* Tarjeta para invitar a encargar */}
        <a
          href="#contacto"
          className={`group relative flex min-h-[240px] flex-col justify-between gap-10 overflow-hidden rounded-[var(--radius-card)] border-2 border-dashed border-ink/20 bg-white p-8 transition hover:border-brand ${list.length === 1 ? "lg:row-span-2" : ""}`}
        >
          <div className="bed-grid absolute inset-0 opacity-60" />
          <span className="relative text-sm font-bold tracking-[0.2em] text-brand-dark uppercase">Siguiente proyecto</span>
          <div className="relative">
            <p className="text-3xl leading-tight font-extrabold">Tu idea podría <span className="text-brand">estar aquí.</span></p>
            <p className="mt-3 flex items-center gap-2 font-semibold text-ink-soft group-hover:text-ink">
              Cuéntanosla <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </p>
          </div>
        </a>
      </div>

      {list.length === 0 && <p className="mt-6 text-ink-soft">Pronto añadiremos proyectos en esta categoría.</p>}
    </>
  );
}
