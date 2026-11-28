import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { PortfolioGrid } from "@/components/Portfolio";
import { CtaBand, Marquee, Process, SectionTitle, Services, ValueProps } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <ValueProps />
      <Services />

      <section id="proyectos" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionTitle
            eyebrow="Proyectos"
            title="Lo que ya hemos"
            accent="impreso."
            text="Una selección de piezas diseñadas y fabricadas a medida para nuestros clientes."
          />
          <PortfolioGrid />
        </div>
      </section>

      <Process />
      <CtaBand />
      <Contact />
    </>
  );
}
