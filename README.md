# SANDIN 3D · Web

Web de presentación de **SANDIN 3D**: diseño y fabricación en impresión 3D para restaurantes, hostelería y eventos.

**Stack:** Next.js 15 (App Router) · React 19 · Tailwind CSS 4 · Supabase · despliegue en Vercel.

## Arrancar en local

```bash
npm install
npm run dev        # http://localhost:3000
```

## Estructura

```
src/
  app/
    page.tsx                  Home (todas las secciones)
    proyectos/[slug]/page.tsx Página de cada proyecto (generada estática)
    api/contact/route.ts      Recibe el formulario → Supabase
    globals.css               Colores de marca, animaciones
    opengraph-image.tsx       Imagen al compartir la web en redes / WhatsApp
  components/                 Header, Hero, PrinterAnimation, Portfolio, Gallery, ContactForm…
  content/
    site.ts                   ← Textos, servicios, contacto (editar aquí)
    projects.ts               ← Portfolio (editar aquí)
    images.generated.json     Lo genera `npm run images`, no tocar a mano
fotos/                        Fotos originales (no se suben a Git)
public/proyectos/             Fotos optimizadas (sí se suben)
supabase/migrations/          SQL para crear la tabla de consultas
```

## Añadir un proyecto al portfolio

1. Crea `fotos/<slug>/` y mete las fotos originales (JPG/PNG a máxima calidad).
2. `npm run images` → genera versiones WebP optimizadas + miniatura borrosa de carga.
3. Añade la entrada en `src/content/projects.ts` con el mismo `slug` y los nombres de archivo.

Next.js sirve cada imagen en AVIF/WebP al tamaño justo de cada pantalla, con carga diferida,
así que se pueden poner fotos grandes sin que la web se vuelva lenta.

## Colores y marca

Todo en `src/app/globals.css` (bloque `@theme`): `brand` (amarillo `#f9b10b`), `ink`, `cream`, `cocoa`…
Tipografía: **Outfit** (geométrica, igual de estilo que la ficha de producto).
Logo: `src/components/Logo.tsx` y `public/logo-sandin-3d.svg`.

## Supabase (formulario de contacto)

1. Proyecto creado: **SANDIN_3D** (`amagtqwnuwzgdcrudpja`, región eu-west-1). La migración ya está aplicada.
2. Solo si algún día recreas el proyecto: SQL Editor → ejecuta `supabase/migrations/0001_leads.sql`
   (crea la tabla `leads` con RLS y el bucket privado `lead-files` para adjuntos).
3. Copia `.env.example` a `.env.local` y rellena `SUPABASE_URL` y `SUPABASE_PUBLISHABLE_KEY`
   (Project Settings → API Keys). Gracias a RLS esa clave solo puede añadir consultas, no leerlas.

Las consultas aparecen en Supabase → Table Editor → `leads`.

## Desplegar en Vercel

1. En [vercel.com](https://vercel.com) → *Add New Project* → importa este repositorio.
2. En *Environment Variables* añade `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` y `NEXT_PUBLIC_SITE_URL`.
3. Deploy. Cada `git push` a `main` vuelve a desplegar automáticamente.

## Pendiente

- [ ] Datos de contacto reales en `src/content/site.ts` (email, WhatsApp, Instagram)
- [ ] Sustituir la foto de ejemplo de `posavasos-ciervo` por la real
- [ ] Dominio propio
- [ ] Aviso por email al recibir una consulta (p. ej. con Resend)
- [ ] Páginas legales (aviso legal, privacidad, cookies)
