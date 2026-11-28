// Optimiza las fotos del portfolio.
//
//   fotos/<slug>/<nombre>.(jpg|jpeg|png|webp|avif|tif|tiff)
//        ↓  npm run images
//   public/proyectos/<slug>/<nombre>.webp   (máx. 2400px, calidad alta)
//   src/content/images.generated.json       (tamaño + miniatura borrosa)
//
// Next.js después sirve cada foto en AVIF/WebP al tamaño exacto de cada
// pantalla, con carga diferida y un "blur" mientras llega la imagen.

import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "fotos");
const OUT = path.join(ROOT, "public", "proyectos");
const MANIFEST = path.join(ROOT, "src", "content", "images.generated.json");
const EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);
const MAX_WIDTH = 2400;

const manifest = {};
let count = 0;

const dirs = (await readdir(SRC, { withFileTypes: true })).filter((d) => d.isDirectory());

for (const dir of dirs) {
  const slug = dir.name;
  const files = (await readdir(path.join(SRC, slug))).filter((f) => EXT.has(path.extname(f).toLowerCase()));
  if (!files.length) continue;
  await mkdir(path.join(OUT, slug), { recursive: true });

  for (const file of files) {
    const name = path.parse(file).name.toLowerCase().replace(/\s+/g, "-");
    const input = path.join(SRC, slug, file);
    const output = path.join(OUT, slug, `${name}.webp`);

    const img = sharp(input).rotate(); // respeta la orientación EXIF del móvil
    const { data, info } = await img
      .clone()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 84, effort: 5 })
      .toBuffer({ resolveWithObject: true });
    await writeFile(output, data);

    const blur = await img.clone().resize(16).webp({ quality: 40 }).toBuffer();

    manifest[`${slug}/${name}`] = {
      src: `/proyectos/${slug}/${name}.webp`,
      width: info.width,
      height: info.height,
      blurDataURL: `data:image/webp;base64,${blur.toString("base64")}`,
    };

    const kb = Math.round((await stat(output)).size / 1024);
    console.log(`✓ ${slug}/${name}.webp  ${info.width}×${info.height}  ${kb} KB`);
    count++;
  }
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\n${count} imágenes optimizadas → public/proyectos  ·  manifiesto: src/content/images.generated.json`);
