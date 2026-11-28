"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { nav } from "@/content/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? "bg-paper/85 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.15)] backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="SANDIN 3D, inicio" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {nav.map((item) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              className="group relative text-[0.95rem] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded bg-brand transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
          <a
            href="/#contacto"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand hover:text-ink"
          >
            Pide presupuesto
          </a>
        </nav>

        <button
          type="button"
          className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-ink text-white md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3.5 w-5">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {/* Menú móvil */}
      <div
        className={`fixed inset-x-0 top-18 bottom-0 bg-paper px-6 pt-8 transition-all duration-300 md:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-2" aria-label="Móvil">
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={`/${item.href}`}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-ink/10 py-4 text-3xl font-bold"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              {item.label}
              <span className="h-2.5 w-2.5 rounded-full bg-brand" />
            </a>
          ))}
          <a
            href="/#contacto"
            onClick={() => setOpen(false)}
            className="mt-8 rounded-full bg-brand py-4 text-center text-lg font-bold text-ink"
          >
            Cuéntanos tu idea
          </a>
        </nav>
      </div>
    </header>
  );
}
