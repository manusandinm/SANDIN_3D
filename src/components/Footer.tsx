import { nav, site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Logo inverted tagline />
          <p className="mt-5 max-w-sm text-white/60">
            Diseño y fabricación en impresión 3D para restaurantes, hostelería y eventos.
          </p>
        </div>
        <nav aria-label="Pie de página">
          <p className="text-sm font-bold tracking-widest text-brand uppercase">Web</p>
          <ul className="mt-4 grid gap-2">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={`/${n.href}`} className="text-white/70 hover:text-brand">{n.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-sm font-bold tracking-widest text-brand uppercase">Contacto</p>
          <ul className="mt-4 grid gap-2 text-white/70">
            <li><a href={`mailto:${site.contact.email}`} className="hover:text-brand">{site.contact.email}</a></li>
            <li><a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand">WhatsApp {site.contact.whatsappLabel}</a></li>
            <li><a href={`https://instagram.com/${site.contact.instagram}`} target="_blank" rel="noopener noreferrer" className="hover:text-brand">@{site.contact.instagram}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-sm text-white/40 sm:flex-row sm:px-8">
          <p>© {new Date().getFullYear()} SANDIN 3D. Todos los derechos reservados.</p>
          <p>Hecho capa a capa.</p>
        </div>
      </div>
    </footer>
  );
}
