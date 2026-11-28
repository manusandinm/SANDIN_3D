import type { Metadata, Viewport } from "next";
import { Outfit } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/content/site";
import "./globals.css";

// Tipografía geométrica, muy cercana a la de la ficha de marca. Se sirve desde
// el propio dominio (sin peticiones a Google) y sin saltos de diseño.
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SANDIN 3D · Impresión 3D para hostelería y eventos",
    template: "%s · SANDIN 3D",
  },
  description: site.description,
  keywords: ["impresión 3D", "hostelería", "restaurantes", "eventos", "posavasos personalizados", "señalética", "diseño 3D"],
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "SANDIN 3D",
    title: "SANDIN 3D · Diseño exclusivo, impreso en 3D",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f9b10b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    email: site.contact.email,
  };
  return (
    <html lang="es" className={outfit.variable}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2">
          Saltar al contenido
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
