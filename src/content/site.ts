// ─────────────────────────────────────────────────────────────
// Datos generales de la web. Edita aquí los textos y contactos.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "SANDIN 3D",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sandin3d.com",
  description:
    "Diseño y fabricación en impresión 3D para restaurantes, hostelería y eventos. Posavasos, señalética, números de mesa, expositores y piezas personalizadas.",
  // TODO: sustituir por los datos reales
  contact: {
    email: "hola@sandin3d.com",
    whatsapp: "34600000000", // formato internacional, sin + ni espacios
    whatsappLabel: "+34 600 000 000",
    instagram: "sandin3d",
    location: "España · Envíos a toda la península",
  },
};

export const nav = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#proceso", label: "Proceso" },
  { href: "#contacto", label: "Contacto" },
];

export const marqueeItems = [
  "Posavasos",
  "Números de mesa",
  "Portamenús",
  "Señalética",
  "Expositores",
  "Decoración de eventos",
  "Regalos de empresa",
  "Logotipos 3D",
  "Packaging",
  "Prototipos",
];

export type IconName =
  | "palette"
  | "factory"
  | "layers"
  | "halfmoon"
  | "star"
  | "cup"
  | "shield"
  | "truck"
  | "chef"
  | "party"
  | "briefcase"
  | "spark"
  | "chat"
  | "cube"
  | "printer"
  | "box";

export const valueProps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "palette",
    title: "Diseño exclusivo",
    text: "Partimos de tu marca y de tu idea. Cada pieza se diseña desde cero para tu local o tu evento.",
  },
  {
    icon: "factory",
    title: "Fabricación incluida",
    text: "Del modelo 3D a la pieza en tu mano. Diseñamos, imprimimos, repasamos y preparamos el pedido.",
  },
  {
    icon: "layers",
    title: "Tiradas a medida",
    text: "Sin moldes ni mínimos absurdos: desde una pieza única hasta cientos de unidades.",
  },
  {
    icon: "halfmoon",
    title: "Acabado premium",
    text: "Bicolor, texturas y materiales pensados para el uso diario en hostelería.",
  },
];

export const services: {
  icon: IconName;
  title: string;
  text: string;
  items: string[];
  featured?: boolean;
}[] = [
  {
    icon: "chef",
    title: "Restaurantes y bares",
    text: "Detalles que hacen que tu local se recuerde y que tus clientes fotografían.",
    items: ["Posavasos con tu logo", "Números y soportes de mesa", "Portamenús y porta-QR", "Señalética y rótulos"],
    featured: true,
  },
  {
    icon: "party",
    title: "Eventos y catering",
    text: "Piezas personalizadas para bodas, presentaciones, ferias y eventos gastronómicos.",
    items: ["Centros y decoración de mesa", "Seating y meseros", "Soportes para showcooking", "Detalles para invitados"],
  },
  {
    icon: "briefcase",
    title: "Marcas y empresas",
    text: "Merchandising con personalidad y elementos de punto de venta.",
    items: ["Logotipos en 3D", "Expositores y displays", "Regalos corporativos", "Packaging especial"],
  },
  {
    icon: "spark",
    title: "Otros proyectos",
    text: "¿Tienes algo distinto en mente? Nos encantan los retos.",
    items: ["Piezas técnicas y repuestos", "Prototipos de producto", "Figuras y decoración", "Encargos únicos"],
  },
];

export const processSteps: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "chat",
    title: "Nos cuentas tu idea",
    text: "Un boceto, una foto o solo una idea. Hablamos de uso, cantidades y plazos.",
  },
  {
    icon: "cube",
    title: "Diseño 3D y propuesta",
    text: "Te enseñamos renders realistas y presupuesto cerrado antes de fabricar nada.",
  },
  {
    icon: "printer",
    title: "Fabricación",
    text: "Imprimimos, repasamos cada pieza y controlamos calidad unidad a unidad.",
  },
  {
    icon: "box",
    title: "Entrega",
    text: "Pedido preparado y listo para usar en tu local o en tu evento.",
  },
];

export const heroBadges = ["Diseño exclusivo", "Fabricación incluida", "Desde 1 unidad", "Acabado bicolor"];
