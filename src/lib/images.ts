import manifest from "@/content/images.generated.json";

export type ImageData = {
  src: string;
  width: number;
  height: number;
  blurDataURL?: string;
};

const data = manifest as Record<string, ImageData>;

/** Devuelve la imagen optimizada de un proyecto (generada con `npm run images`). */
export function projectImage(slug: string, name: string): ImageData {
  return (
    data[`${slug}/${name}`] ?? {
      // Si aún no se ha ejecutado el script, apunta al archivo directamente
      src: `/proyectos/${slug}/${name}.webp`,
      width: 1600,
      height: 1200,
    }
  );
}
