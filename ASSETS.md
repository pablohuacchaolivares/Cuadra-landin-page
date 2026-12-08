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

Video opcional del hero: no generado todavía.

## Capturas de la app (Figma «Cuadra – Sistema de diseño»)

PNG a 3x (1080 × 2400), sin marco; el marco se dibuja en CSS. Si falta un archivo, el teléfono muestra un marcador con el nombre esperado.

| Archivo | Pantalla en Figma | Nodo | Estado |
| --- | --- | --- | --- |
| `01-busqueda-mapa.png` | Flujo 3a · S5 / Mapa | 138:793 | Listo |
| `02-detalle-cochera.png` | Flujo 3b · D1 / Detalle | 152:581 | Listo |
| `03-reserva-horas.png` | Flujo 3a · S2 / ¿Cuándo? | 137:356 | Listo |
| `04-pago.png` | Flujo 4 · P1 / Confirmar y pagar | 169:708 | Listo |
| `05-ticket.png` | Flujo 4 · P6 / Reserva confirmada | 170:958 | Listo |
| `06-sitio-fijo.png` | Plan mensual | — | Pendiente: no existe la pantalla en Figma |
