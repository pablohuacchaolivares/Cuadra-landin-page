# Assets de la landing

Para reemplazar una imagen sin tocar código: cambia la URL `source` en `src/data/media.json` (escenas) o el PNG en `public/media/app/` (capturas) y vuelve a desplegar. `scripts/prepare-media.mjs` genera los AVIF/WebP en cada build.

Sufijo de estilo común a todos los prompts:
`cinematic film still, anamorphic lens, shallow depth of field, deep blacks, subtle violet-blue light accents, photorealistic, no visible car brand logos, no readable license plates, no text, no recognizable faces`

## Escenas generadas con Higgsfield (GPT Image 2.6, calidad alta, 2K)

| Archivo | Medidas | Fuente (job de Higgsfield) | Prompt (+ sufijo) |
| --- | --- | --- | --- |
| `hero-desktop` | 2400 × 1350 | 832bc4e6-abfb-4a58-980a-f7f24f70fdcd | Low-angle night shot of a modern dark sedan turning into a quiet residential street in Miraflores, Lima, headlights cutting through light coastal mist, wet asphalt reflections, low-rise buildings and a garage door glowing softly on the right, empty space on the left for a headline |
| `hero-mobile` | 1080 × 1920 | a408835b-f6e7-4c27-b590-df5f9727580c | Vertical night shot of a modern dark sedan seen from the front three-quarter, headlights on, wet street in Lima, city lights out of focus behind, empty dark space in the upper third for a headline |
| `story-01-vueltas` | 2400 × 1350 | accd0905-7586-498d-b558-a755dd21efd5 | View through a car windshield on a gray overcast Lima morning, slow traffic, every curbside spot taken by parked cars, driver's hands on the wheel, tense mood, desaturated cool tones, red brake lights of the cars ahead |
| `story-02-lima` | 2400 × 1350 | 6e04f3c5-b5f4-4b45-819e-73cfb242a4c2 | Top-down aerial view of a dense Lima city grid at dusk, streets packed with cars, red brake lights forming lines along the blocks, dark rooftops |
| `story-03-cochera` | 2400 × 1350 | 9f3593e0-c71c-45c7-88e8-bc017c4a6e02 | Empty private garage of a Lima house seen from the street at dusk, door half open, warm light inside, clean concrete floor, no car, quiet residential block |
| `owners-cochera` | 1600 × 1200 | 226f1e73-98c0-47eb-9b58-f251d2ac11b6 | Bright daytime photo of an empty, tidy private garage in a Lima house, door open, soft natural light, clean and inviting, neutral tones (sin «deep blacks» ni acentos violeta) |
| `og.jpg` | 1200 × 630 | Compuesta a partir de `hero-desktop` con logo y titular | — |

## Story inmersiva: clips de video (Higgsfield, Cinema Studio Video 3.0, 720p, 5 s, sin audio)

Se descargan en el build a `public/media/film/` y avanzan con el scroll (`src/components/sections/Film.astro`, tiempos en `film` de `src/data/content.ts`). Si falta alguno, la página usa el hero y la Story con imágenes fijas. Con movimiento reducido también se ve la versión fija.

| Archivo | Peso | Job | Cuadro inicial → final | Prompt |
| --- | --- | --- | --- | --- |
| `film-1-portada-interior.mp4` | 2,8 MB | d070b639-4079-4127-9617-e7af35962205 | `hero-desktop` → `interior-carro` | Push-in hacia el sedán, entra por el parabrisas al asiento del conductor |
| `film-2-arranque-trafico.mp4` | 3,0 MB | 37d02f3b-4e95-41ad-bcd8-51daaded75cc | `interior-carro` → `story-01-vueltas` | El carro arranca y entra al tráfico de la mañana |
| `film-3-sunroof-aerea-v2.mp4` | 5,1 MB | 159b5d41-16ac-4565-ac6e-19f2475c6da4 | `story-01-vueltas` → `story-02-lima` | Mira al techo, sale por el sunroof y sube en vertical hasta la vista aérea (la v1, e4ee779c, no salía por el sunroof) |
| `film-4-pines-cochera.mp4` | 4,3 MB | 95803d99-48f8-435a-b616-e9981c0fecbb | `story-02-lima` → `story-03-cochera` | Baja desde la vista aérea hasta la cochera abierta |

Cuadro clave nuevo `interior-carro` (solo para los clips, no se publica): job 6ae11b28-c79e-4bb7-bfe9-9d641066f9a2, GPT Image 2.6 con `hero-desktop` como referencia: vista del conductor dentro del sedán estacionado frente a la casa, hora azul.

## Capturas de la app (Figma «Cuadra – Sistema de diseño»)

PNG a 3x (1080 × 2400), sin marco; el marco se dibuja en CSS. Si falta un archivo, el teléfono muestra un marcador con el nombre esperado.

| Archivo | Pantalla en Figma | Nodo | Estado |
| --- | --- | --- | --- |
| `01-busqueda-mapa.png` | Flujo 3a · S5 / Mapa | 138:793 | Listo |
| `02-detalle-cochera.png` | Flujo 3b · D1 / Detalle | 152:581 | Listo |
| `03-reserva-horas.png` | Flujo 3a · S2 / ¿Cuándo? | 137:356 | Listo |
| `04-pago.png` | Flujo 4 · P1 / Confirmar y pagar | 169:708 | Listo |
| `05-ticket.png` | Flujo 4 · P6 / Reserva confirmada | 170:958 | Listo |
