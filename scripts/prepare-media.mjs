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
