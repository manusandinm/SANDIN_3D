// ─────────────────────────────────────────────────────────────
// PORTFOLIO
// Para añadir un proyecto:
//   1. Mete las fotos originales en  fotos/<slug>/  (jpg, png, webp, heic…)
//   2. Ejecuta  npm run images   → se optimizan a public/proyectos/<slug>/
//   3. Añade aquí una entrada con el mismo <slug> y los nombres de archivo
//      (sin extensión; el script genera .webp).
// ─────────────────────────────────────────────────────────────

export type Category = "hosteleria" | "eventos" | "otros";

export const categories: { id: Category | "todos"; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "hosteleria", label: "Hostelería" },
  { id: "eventos", label: "Eventos" },
  { id: "otros", label: "Otros trabajos" },
];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Frase corta para la tarjeta */
  summary: string;
  /** Texto largo para la página del proyecto */
  description: string;
  client?: string;
  year?: number;
  /** Datos clave, se muestran como "chips" */
  specs?: { label: string; value: string }[];
  highlights?: string[];
  /** Nombres de imagen dentro de public/proyectos/<slug>/ (sin extensión) */
  cover: string;
  gallery?: { src: string; caption?: string }[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "posavasos-ciervo",
    title: "Posavasos Ciervo bicolor",
    category: "hosteleria",
    summary: "Posavasos decorativo con astas en relieve y acabado bicolor premium.",
    description:
      "Diseño y fabricación de un posavasos exclusivo con silueta de ciervo grabada en dorado y astas que abrazan el vaso. Acabado bicolor chocolate y arena, pensado para destacar en mesa y proteger la superficie. Tirada completa de 250 unidades lista para entregar.",
    year: 2026,
    specs: [
      { label: "Tirada", value: "250 uds" },
      { label: "Acabado", value: "Bicolor" },
      { label: "Incluye", value: "Diseño + fabricación" },
    ],
    highlights: ["Diseño distintivo y memorable", "Funcional y decorativo", "Protege la superficie", "Producción lista para entrega"],
    cover: "portada",
    gallery: [{ src: "portada", caption: "Con vaso y sin vaso" }],
    featured: true,
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
