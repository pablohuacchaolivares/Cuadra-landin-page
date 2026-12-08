# Cuadra · landing de demo

Landing promocional de Cuadra (Astro + TypeScript + Tailwind CSS + GSAP + Lenis). El brief completo está en [BRIEF.md](BRIEF.md) y la lista de imágenes en [ASSETS.md](ASSETS.md).

```bash
npm install
npm run dev     # prepara imágenes y abre el sitio en http://localhost:4321
npm run build   # sitio estático en dist/
```

`npm run build` ejecuta antes `scripts/prepare-media.mjs`: descarga las escenas de Higgsfield listadas en `src/data/media.json`, las convierte a AVIF/WebP en `public/media/scenes/` y genera los WebP de las capturas de `public/media/app/`. Si una descarga falla, la página muestra la escena construida en código.

La configuración (modo demo, URL de tiendas, enlaces) vive en `src/config/site.ts`.
