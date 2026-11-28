import { site } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { SectionTitle } from "./Sections";

export function Contact() {
  const channels = [
    { label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { label: "WhatsApp", value: site.contact.whatsappLabel, href: `https://wa.me/${site.contact.whatsapp}` },
    { label: "Instagram", value: `@${site.contact.instagram}`, href: `https://instagram.com/${site.contact.instagram}` },
  ];

  return (
    <section id="contacto" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <SectionTitle
            eyebrow="Contacto"
            title="Cuéntanos qué quieres"
            accent="crear."
            text="Rellena el formulario con lo que tengas en mente, aunque sea solo una idea. Te respondemos con una propuesta de diseño y presupuesto sin compromiso."
          />
          <Reveal delay={150} className="mt-10 grid gap-3">
            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-white px-6 py-5 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <span>
                  <span className="block text-sm text-ink-soft">{c.label}</span>
                  <span className="text-lg font-bold">{c.value}</span>
                </span>
                <span className="h-3 w-3 rotate-45 bg-brand transition group-hover:scale-150" />
              </a>
            ))}
            <p className="mt-2 text-sm text-ink-soft">{site.contact.location}</p>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
