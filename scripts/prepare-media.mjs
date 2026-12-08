// Prepara las imágenes antes de compilar:
// 1. Descarga las escenas generadas con Higgsfield (src/data/media.json) y las
//    convierte a AVIF y WebP en public/media/scenes/.
// 2. Convierte las capturas de la app (public/media/app/*.png) a WebP en varios anchos.
// Si una descarga falla, el sitio usa la escena construida en código; el build no se rompe.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const manifest = JSON.parse(await readFile(path.join(root, 'src/data/media.json'), 'utf8'));
const scenesDir = path.join(root, 'public/media/scenes');
const appDir = path.join(root, 'public/media/app');
await mkdir(scenesDir, { recursive: true });

const exists = (p) => access(p).then(() => true, () => false);

async function fetchSource(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

for (const scene of manifest.scenes ?? []) {
  const last = path.join(scenesDir, `${scene.name}-${scene.widths.at(-1)}.webp`);
  if (await exists(last)) continue;
  if (!scene.source) continue;
  try {
    const input = await fetchSource(scene.source);
    const base = sharp(input).resize(scene.width, scene.height, { fit: 'cover', position: 'attention' });
    const normalized = await base.toBuffer();
    for (const w of scene.widths) {
      const img = sharp(normalized).resize(w);
      await img.clone().avif({ quality: 50, effort: 4 }).toFile(path.join(scenesDir, `${scene.name}-${w}.avif`));
      await img.clone().webp({ quality: 72 }).toFile(path.join(scenesDir, `${scene.name}-${w}.webp`));
    }
    console.log(`[media] ${scene.name}: listo`);
  } catch (err) {
    console.warn(`[media] ${scene.name}: no se pudo descargar (${err.message}). Se usa la escena en código.`);
  }
}

for (const shot of manifest.app ?? []) {
  const src = path.join(appDir, `${shot.name}.png`);
  if (!(await exists(src))) continue;
  for (const w of manifest.appWidths) {
    const out = path.join(appDir, `${shot.name}-${w}.webp`);
    if (await exists(out)) continue;
    await sharp(src).resize(w).webp({ quality: 82 }).toFile(out);
  }
}
console.log('[media] capturas de la app listas');

// 3. Clips de la Story inmersiva (Higgsfield, Cinema Studio 3.0). Se descargan tal cual a public/media/film/.
// Si falta alguno, la página usa la Story con imágenes fijas.
const filmDir = path.join(root, 'public/media/film');
await mkdir(filmDir, { recursive: true });
for (const clip of manifest.film?.clips ?? []) {
  const out = path.join(filmDir, `${clip.name}.mp4`);
  if (await exists(out) || !clip.source) continue;
  try {
    await writeFile(out, await fetchSource(clip.source));
    console.log(`[media] ${clip.name}: listo`);
  } catch (err) {
    console.warn(`[media] ${clip.name}: no se pudo descargar (${err.message}).`);
  }
}


// Imagen Open Graph 1200 × 630: hero + logo + titular.
const ogOut = path.join(root, 'public/og.jpg');
const heroSrc = path.join(scenesDir, 'hero-desktop-1600.webp');
if (await exists(heroSrc)) {
  const iso = '<path fill="#fff" d="M28 1.4C28 .63 27.37 0 26.6 0H7.7A7.7 7.7 0 0 0 0 7.7v12.6A7.7 7.7 0 0 0 7.7 28h18.9c.77 0 1.4-.63 1.4-1.4v-3.5c0-.77-.63-1.4-1.4-1.4H7.7c-.77 0-1.4-.63-1.4-1.4V7.7c0-.77.63-1.4 1.4-1.4h18.9c.77 0 1.4-.63 1.4-1.4V1.4Z"/><path fill="#fff" d="M11.55 9.1h-.7c-.58 0-1.05.47-1.05 1.05v7.7c0 .58.47 1.05 1.05 1.05h.7c.58 0 1.05-.47 1.05-1.05v-7.7c0-.58-.47-1.05-1.05-1.05Z"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#05040F" stop-opacity=".92"/><stop offset=".6" stop-color="#05040F" stop-opacity=".2"/><stop offset="1" stop-color="#05040F" stop-opacity="0"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <g transform="translate(72 72) scale(1.6)">${iso}</g>
    <text x="72" y="380" font-family="DM Sans, sans-serif" font-weight="700" font-size="84" letter-spacing="-2.5" fill="#EDEDED">Cuadra el carro</text>
    <text x="72" y="470" font-family="DM Sans, sans-serif" font-weight="700" font-size="84" letter-spacing="-2.5" fill="#EDEDED">antes de salir.</text>
  </svg>`;
  await sharp(heroSrc).resize(1200, 630, { fit: 'cover', position: 'right' }).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 82 }).toFile(ogOut);
}
