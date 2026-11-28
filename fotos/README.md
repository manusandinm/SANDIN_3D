# Fotos originales del portfolio

Crea una carpeta por proyecto con el mismo `slug` que en `src/content/projects.ts`
y mete dentro las fotos a máxima calidad:

```
fotos/
  posavasos-ciervo/
    portada.jpg
    detalle-1.jpg
```

Después ejecuta:

```
npm run images
```

Las fotos de esta carpeta **no se suben a Git** (pesan mucho). Solo se suben las
versiones optimizadas que se generan en `public/proyectos/`.

Consejos: fotos horizontales para la portada (4:3 o 3:2), fondo limpio, buena luz.
Si tienes fotos HEIC del iPhone, expórtalas antes a JPG.
