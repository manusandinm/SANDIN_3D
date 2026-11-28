import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { ArrowIcon } from "@/components/Icon";
import { CtaBand } from "@/components/Sections";
import { categories, getProject, projects } from "@/content/projects";
import { projectImage } from "@/lib/images";

type Props = { params: Promise<{ slug: string }> };

// Páginas generadas en el build: carga instantánea
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  const cover = projectImage(p.slug, p.cover);
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/proyectos/${p.slug}` },
    openGraph: { title: p.title, description: p.summary, images: [{ url: cover.src, width: cover.width, height: cover.height }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const gallery = (p.gallery?.length ? p.gallery : [{ src: p.cover }]).map((g) => ({
    ...projectImage(p.slug, g.src),
    caption: "caption" in g ? g.caption : undefined,
    alt: `${p.title}${"caption" in g && g.caption ? ` – ${g.caption}` : ""}`,
  }));

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects.length > 1 ? projects[(idx + 1) % projects.length] : null;

  return (
    <>
      <section className="pt-28 pb-10 sm:pt-36">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link href="/#proyectos" className="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft hover:text-ink">
            <ArrowIcon className="h-4 w-4 rotate-180" /> Todos los proyectos
          </Link>
          <div className="mt-6 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold">
                {categories.find((c) => c.id === p.category)?.label}
              </span>
              <h1 className="mt-4 text-5xl leading-[0.98] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">{p.title}</h1>
            </div>
            <p className="text-lg leading-relaxed text-ink-soft">{p.description}</p>
          </div>

          {p.specs && (
            <dl className="mt-10 flex flex-wrap gap-3">
              {p.specs.map((s) => (
                <div key={s.label} className="rounded-2xl bg-cream px-5 py-3">
                  <dt className="text-xs font-medium text-ink-soft">{s.label}</dt>
                  <dd className="text-lg font-bold">{s.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <section className="pb-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Gallery items={gallery} />
        </div>
      </section>

      {p.highlights && (
        <section className="py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="text-3xl font-extrabold">Beneficios</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-3 rounded-2xl border border-ink/10 bg-white p-5 font-semibold">
                  <span className="h-3 w-3 shrink-0 rotate-45 bg-brand" /> {h}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {next && (
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Link href={`/proyectos/${next.slug}`} className="group flex items-center justify-between border-y border-ink/10 py-8">
            <span>
              <span className="block text-sm text-ink-soft">Siguiente proyecto</span>
              <span className="text-2xl font-extrabold sm:text-3xl">{next.title}</span>
            </span>
            <ArrowIcon className="h-8 w-8 transition-transform group-hover:translate-x-2" />
          </Link>
        </div>
      )}

      <CtaBand />
    </>
  );
}
