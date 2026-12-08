# Cuadra · Brief de landing page

## 0. Modo demo

Este sitio es una **demo** para presentar Cuadra, no un lanzamiento. Eso fija estas decisiones, que no hay que volver a preguntar:

| Tema | Decisión |
| --- | --- |
| Botones de descarga | Se muestran, sin enlace |
| Fotos de autos y de Lima | Generadas con el MCP de Higgsfield, con los prompts de la sección 3 |
| Capturas de la app | Figma «Cuadra – Sistema de diseño»: https://www.figma.com/design/SFAreOSdfA7DPnPDGt9I9r/Cuadra-%E2%80%93-Sistema-de-dise%C3%B1o?node-id=525-7883 |
| Reseñas | De ejemplo, escritas en este brief y rotuladas como ejemplo |
| Pagos, cancelación, distritos y precios | Valores de demo definidos en este brief |
| Legales (términos, privacidad, Libro de Reclamaciones) | Enlaces en el pie, sin destino |
| Dominio | No aplica; se usa la URL de Vercel |

Todo vive en `src/config/site.ts`. Con esa bandera activa, el pie muestra la nota «Sitio de demostración. Reseñas, precios y condiciones son de ejemplo» y la página lleva `noindex`.

## 1. Contexto

**Cuadra** es una app de estacionamiento para Lima: el conductor reserva por horas la cochera de un propietario cerca de su destino, con precio cerrado y seguridad visible, antes de salir de casa. El nombre viene de «cuadrar el carro» y de la cuadra de la ciudad; el isotipo es una C con forma de cuadra («La C con tope»).

- **Problema:** en Lima no puedes saber antes de llegar si habrá un sitio seguro para dejar el auto. Se resuelve en el momento, dando vueltas, y se paga con tiempo y con riesgo.
- **Solución:** Cuadra hace visibles las cocheras que ya existen y permite reservarlas y pagarlas desde el celular.
- **Modelo:** intermediario. Publicar es gratis; Cuadra cobra 15 % de comisión al propietario por cada reserva.

### Insight que guía la página

**El problema no empieza al llegar: empieza al salir de casa.** En la investigación cualitativa, los conductores contaron que manejan todo el trayecto preocupados por dónde van a dejar el auto. Más allá del tráfico, lo que pesa es la incertidumbre: saber que al llegar todavía les falta resolver algo.

- **De qué a qué:** de estrés e incertidumbre a calma y control.
- **Promesa:** con Cuadra sales de casa con el estacionamiento resuelto, en una cochera privada y segura.
- **Qué vende la página:** tranquilidad. La cochera es el medio.
- **Ventaja de Cuadra:** resuelve el problema antes del viaje, no al final.
- Este insight es cualitativo: se transmite con narrativa, tono y ritmo, no con una cifra.

## 2. Objetivo de la página

Una landing promocional de una sola página que presente el problema, muestre cómo lo resuelve Cuadra y lleve a una sola acción.

- **Acción principal:** descargar la app.
- **Acción secundaria:** que un propietario empiece a publicar su cochera.
- **Público principal:** conductores de 18 a 34 años que manejan a diario hacia San Isidro, Miraflores y La Molina, sobre todo entre 6 y 10 a. m. Pagan con Yape, Plin o tarjeta y usan Google Maps o Waze.
- **Público secundario:** propietarios con una cochera vacía durante el día.
- **Éxito:** la propuesta se entiende en los primeros 5 segundos sin hacer scroll, y el CTA principal está siempre a un toque.
- **Mensaje que debe quedar:** «Con Cuadra salgo tranquilo: ya sé dónde voy a estacionar.»

## 3. Dirección creativa

**Concepto: «Lima de noche, vista desde la app».** La página se siente como una extensión de la app, no como un sitio de marketing: audaz, cinematográfica e inmersiva. La ciudad real (asfalto mojado, luces de autos, cuadras de Miraflores y San Isidro) se mezcla con la capa de interfaz de Cuadra (marcadores de precio, tarjetas de cochera, ticket de reserva) como si la app estuviera proyectada sobre la calle.

- **Tono visual:** oscuro, de alto contraste, composiciones dinámicas con diagonales y recortes grandes, tipografía enorme. Calidad de app AAA.
- **Protagonistas:** autos en plano cinematográfico (contraluz, faros, reflejos) y la interfaz real de la app. Nunca ilustraciones genéricas.
- **La interfaz es el recurso gráfico:** usa los componentes de la app (PriceMarker, ParkingCard, ReservationTicket, cabecera de noche) como piezas de composición.
- **Evitar:** estética SaaS genérica, manchas de degradado sin sentido, tarjetas de vidrio en todo, emojis como iconos, fotos de stock de gente sonriendo con un celular, lorem ipsum.

### Arco emocional: de la tensión a la calma

La página hace sentir el insight, no solo lo cuenta. El diseño cambia de estado a medida que se baja:

| Tramo | Estado | Cómo se ve y se mueve |
| --- | --- | --- |
| Hero | Promesa | La calma como destino: un auto que llega directo, composición estable, un solo foco de luz |
| Story, momentos 1 a 3 | Tensión | Encuadres cerrados, luces de freno rojas dentro de las fotos, texto apretado, entradas rápidas (300 ms) |
| Story, momento 4 | Giro | Aparece la interfaz, el rojo se apaga y entra la luz violeta; el ritmo se frena |
| Funciones hasta el cierre | Calma | Más aire, composiciones ordenadas, movimiento lento (600 ms), luz violeta constante |

- El rojo solo existe dentro de las fotos de la parte tensa. No es un color de interfaz.
- Calma no es aburrido: la página sigue siendo audaz, pero en orden.
- Tono de los textos: sereno y seguro, frases cortas, sin signos de exclamación ni urgencia artificial.

### Color

| Token | Hex | Uso |
| --- | --- | --- |
| `brand` | `#593CFB` | Solo llamadas a la acción principales y estados de selección |
| `brand-deep` | `#470AB4` | Hover y pressed del CTA, degradados, halos |
| `surface-dark` | `#121214` | Fondo base del sitio |
| `surface-light` | `#EDEDED` | Texto sobre oscuro y secciones claras de contraste |
| `brand-light` | `#9D90FF` | Texto o datos morados de tamaño pequeño sobre oscuro |

- Degradado de marca disponible para hero y cierre (de arriba a la derecha hacia abajo a la izquierda): `#593CFB → #1B1060 → #05040F`.
- Regla: el morado `#593CFB` es de la acción. Si todo es morado, el CTA deja de verse.
- Contraste: blanco sobre `#593CFB` pasa AA (≈ 6:1). `#593CFB` como texto sobre `#121214` queda en ≈ 3:1, así que solo se usa en titulares grandes o gráficos; para texto pequeño morado sobre oscuro, `#9D90FF`.

### Tipografía

- **DM Sans** (variable, autoalojada con Fontsource; no cargar desde Google Fonts en tiempo de ejecución).
- Titulares en Bold, muy grandes, con interlineado ajustado (≈ 0.95–1.05) y tracking de −2 % a −3 %. Texto en Regular/Medium, 16–18 px, interlineado 1.5.
- Escala fluida con `clamp()`. El H1 del hero ocupa de 2 a 3 líneas en desktop.

### Movimiento

Sutil y con propósito: el movimiento explica el producto, no lo decora.

- Scroll suave y secciones con elementos fijados (pin) solo en Hero, Story y Cómo funciona.
- Entradas de 300–600 ms con easing tipo `power3.out`; microinteracciones de 150–250 ms.
- Animar solo `transform` y `opacity`. Nada de parallax agresivo ni secuestro del scroll.
- Las fotos cobran vida con zoom lento, barridos de luz y los marcadores de la interfaz animados encima.
- Video opcional, solo en el hero: un bucle de 4 a 6 s generado con Higgsfield a partir de la imagen del hero, en silencio, con póster y menos de 3 MB. Si no cumple el presupuesto de rendimiento, queda la foto.
- `prefers-reduced-motion`: sin pin ni scrub; todo el contenido visible con fundidos simples.

### Imágenes generadas

**Todo el material visual generado (imágenes, el video opcional del hero y cualquier otro recurso gráfico que haga falta) se produce con el MCP de Higgsfield.** Guárdalo en `public/media/scenes/`, optimizado a WebP o AVIF.

- Antes de generar, comprueba que el MCP de Higgsfield está conectado y que permite generar (no solo lectura), y revisa el saldo de créditos.
- Genera primero las dos imágenes del hero y muéstralas para aprobación antes de producir el resto.
- Mantén la coherencia entre imágenes: mismo sufijo de estilo, misma hora del día por tramo y el mismo auto en hero y Story.
- Si el MCP no está disponible, no te detengas: construye la escena en código (degradados, SVG, luces) y deja cada archivo listado en `ASSETS.md` con su prompt para generarlo después.

Sufijo de estilo para todos los prompts:
`cinematic film still, anamorphic lens, shallow depth of field, deep blacks, subtle violet-blue light accents, photorealistic, no visible car brand logos, no readable license plates, no text, no recognizable faces`

| Archivo | Medidas | Prompt |
| --- | --- | --- |
| `hero-desktop.webp` | 2400 × 1350 | `Low-angle night shot of a modern dark sedan turning into a quiet residential street in Miraflores, Lima, headlights cutting through light coastal mist, wet asphalt reflections, low-rise buildings and a garage door glowing softly on the right, empty space on the left for a headline` |
| `hero-mobile.webp` | 1080 × 1920 | `Vertical night shot of a modern dark sedan seen from the front three-quarter, headlights on, wet street in Lima, city lights out of focus behind, empty dark space in the upper third for a headline` |
| `story-01-vueltas.webp` | 2400 × 1350 | `View through a car windshield on a gray overcast Lima morning, slow traffic, every curbside spot taken by parked cars, driver's hands on the wheel, tense mood, desaturated cool tones` |
| `story-02-lima.webp` | 2400 × 1350 | `Top-down aerial view of a dense Lima city grid at dusk, streets packed with cars, red brake lights forming lines along the blocks, dark rooftops` |
| `story-03-cochera.webp` | 2400 × 1350 | `Empty private garage of a Lima house seen from the street at dusk, door half open, warm light inside, clean concrete floor, no car, quiet residential block` |
| `owners-cochera.webp` | 1600 × 1200 | `Bright daytime photo of an empty, tidy private garage in a Lima house, door open, soft natural light, clean and inviting, neutral tones` |

La imagen Open Graph (1200 × 630) se compone a partir del hero con el logo y el titular.

### Capturas de la app

Pablo las entrega en `public/media/app/`, exportadas de Figma en PNG a 3x (1080 px de ancho), sin marco de dispositivo. El marco del teléfono se dibuja en CSS.

| Archivo | Pantalla | Dónde se usa |
| --- | --- | --- |
| `01-busqueda-mapa.png` | Mapa con marcadores de precio | Hero, Funciones, Cómo funciona (paso 1) |
| `02-detalle-cochera.png` | Detalle con seguridad y fotos | Funciones |
| `03-reserva-horas.png` | Selección de día y horas | Funciones, Cómo funciona (paso 2) |
| `04-pago.png` | Resumen con total y método de pago | Funciones |
| `05-ticket.png` | Ticket de reserva | Cómo funciona (paso 3), Descargar |
| `06-sitio-fijo.png` | Plan mensual | Funciones |

Si falta un archivo, el teléfono muestra un marcador con el nombre del archivo esperado, sin romper el layout.

### Otros assets

- Iconos: Material Symbols Rounded, estilo contorno. No usar los iconos del archivo de Figma (vienen de un sistema de terceros).
- Logo y tokens: Figma «Cuadra – Sistema de diseño» (`SFAreOSdfA7DPnPDGt9I9r`). Si el MCP de Figma está conectado, tómalos de ahí; si no, usa los tokens de este brief.
- Pieza de marca opcional: si existe `public/media/brand/cuadra-motion.mp4`, úsala como cierre de Story; si no, omítela.
- `ASSETS.md` lista cada imagen con archivo, medidas y prompt, para reemplazarlas sin tocar código.

## 4. Estructura y contenido

Idioma: español de Perú (`lang="es-PE"`), trato de «tú», precios en soles (S/). Los textos de abajo son el contenido final de la demo; se pueden pulir, no reemplazar por relleno.

**Cabecera fija:** logo, anclas (Funciones, Cómo funciona, Preguntas), «Publica tu cochera» y botón «Descargar» en `#593CFB`, que baja a la sección 4.8. Transparente sobre el hero, sólida al hacer scroll.

### 4.1 Hero

- **Titular:** «Cuadra el carro antes de salir.»
- **Bajada:** «Reserva una cochera privada y segura cerca de tu destino y maneja tranquilo: tu sitio ya te espera.»
- **CTA principal:** «Descargar la app» (baja a 4.8). **Secundario:** «Ver cómo funciona».
- **Visual:** la imagen del hero de fondo; sobre la escena aparecen marcadores de precio (S/ 5, S/ 6, S/ 8) y uno se selecciona. Un teléfono con `01-busqueda-mapa.png` entra en diagonal. Al cargar, la C del logo se dibuja como una cuadra y da paso al titular.
- Alto de pantalla completo (`100svh`), titular y CTA visibles sin scroll en 360 px.

### 4.2 Story

Narrativa con scroll en cuatro momentos, una idea por pantalla, texto grande sobre imagen. Cada momento lleva una hora como antetítulo; la historia abre y cierra a la misma hora, con sensaciones opuestas.

1. Antetítulo «7:50 a. m.» · «Sales de casa y ya estás pensando dónde lo vas a dejar.» (`story-01-vueltas`)
2. Antetítulo «8:40 a. m. · Tercera vuelta a la misma cuadra» · «El tráfico se aguanta. La incertidumbre, no.» Con las cifras: **91 %** tiene problemas para estacionar al menos algunas veces; **58 %** da vueltas hasta encontrar sitio; **76 %** dice que la seguridad es lo más importante. (`story-02-lima`)
3. «Los sitios existen. Solo que no se ven.» Cocheras de vecinos vacías todo el día. (`story-03-cochera`)
4. Antetítulo «7:50 a. m.» · «Con Cuadra, sales de casa con el sitio resuelto.» Giro a la calma: las cocheras se encienden en el mapa como marcadores de precio y una queda reservada.

Nota al pie visible: «Encuesta de Cuadra a conductores de Lima, octubre de 2026, 33 respuestas.» Estas cifras son reales: redáctalas como «de los conductores que encuestamos» y no las cambies.

### 4.3 Funciones

**Titular de la sección:** «Todo para que manejes tranquilo.»

Cada función se muestra con la pantalla real de la app, no con un icono suelto. En desktop: teléfono fijo al centro que cambia de pantalla según la función activa; en mobile: tarjetas apiladas.

| Función | Texto | Pantalla |
| --- | --- | --- |
| Mapa con precios | «Ve las cocheras libres cerca de tu destino y cuánto cuesta cada una.» | `01` |
| Reserva antes de salir | «Elige día y horas desde tu casa. Manejas sabiendo que tu sitio te espera.» | `03` |
| Seguridad a la vista | «Techada, vigilada, con cámaras: lo sabes antes de reservar. Fotos de la entrada, el espacio y el acceso, y propietarios verificados.» | `02` |
| Precio cerrado | «El total aparece antes de pagar. Sin cobro por minuto ni sorpresas.» | `04` |
| Paga como ya pagas | «Con Yape, Plin o tarjeta, desde la app.» | `04` |
| Sitio fijo | «¿Vas todos los días? Asegura la misma cochera con un plan mensual desde S/ 350.» | `06` |

### 4.4 Cómo funciona

Tres pasos, numerados en grande, con la pantalla de la app que corresponde a cada uno:

1. **Busca.** «Escribe a dónde vas y cuándo.»
2. **Reserva.** «Elige tu cochera, revisa el total y paga.»
3. **Cuadra.** «Llega, muestra tu ticket y estaciona.» Visual: el ticket de reserva como cierre.

### 4.5 Reseñas

- **Titular:** «Llegar y estacionar. Así de simple.»
- **Rótulo visible bajo el titular:** «Reseñas de ejemplo».
- Carrusel o muro de citas alimentado desde `src/data/reviews.json`, con este contenido:

| Cita | Firma |
| --- | --- |
| «Antes manejaba todo el camino pensando dónde iba a dejar el carro. Ahora salgo de casa con la cochera reservada.» | Andrea M., maneja a San Isidro |
| «Lo que me convenció fueron las fotos de la entrada y saber que era techada. Dejo el carro tranquilo.» | Luis R., Miraflores |
| «Pago con Yape y sé el total antes de salir. Se acabó el cobro por minuto.» | Camila T., La Molina |
| «Tengo sitio fijo cerca de la oficina. La misma cochera, todos los días.» | Diego P., San Isidro |
| «Mi cochera estaba vacía de 8 a 6. Ahora se paga sola.» | Rosa V., propietaria en Miraflores |

- Avatares con iniciales, sin fotos de personas.
- Sin calificación promedio ni número de descargas: no mostrar cifras de tiendas.

### 4.6 Para propietarios

- **Titular:** «¿Tu cochera está vacía todo el día? Ponla a trabajar.»
- **Texto:** «Publicar es gratis. Tú pones el horario y el precio; Cuadra cobra una comisión del 15 % solo cuando te reservan.»
- **CTA secundario (contorno, no morado sólido):** «Publica tu cochera», sin destino en la demo.
- Sección clara (`#EDEDED`) con `owners-cochera`, para cortar el ritmo oscuro de la página.

### 4.7 Preguntas y respuestas

Acordeón accesible (`button` + `aria-expanded`), una abierta a la vez.

1. **¿Qué es Cuadra?** Una app para reservar por horas cocheras de propietarios en Lima, antes de salir.
2. **¿Cuánto cuesta?** Cada propietario define su precio y ves el total antes de pagar. Hay cocheras desde S/ 5 la hora. Descargar la app es gratis.
3. **¿Cómo sé que la cochera es segura?** Cada publicación muestra sus características de seguridad y fotos de la entrada, el espacio y el acceso. Los propietarios verifican su identidad.
4. **¿Cómo pago?** Con Yape, Plin o tarjeta de crédito o débito, desde la app.
5. **¿Puedo cancelar una reserva?** Sí. Puedes cancelar gratis hasta una hora antes de que empiece.
6. **¿En qué distritos está disponible?** En Miraflores, San Isidro y La Molina. Pronto en más distritos.
7. **¿Puedo alquilar mi cochera?** Sí. Publicar es gratis y Cuadra cobra el 15 % de cada reserva.
8. **¿Funciona en iOS y Android?** Sí, Cuadra está pensada para los dos.

### 4.8 Descargar app

- **Titular:** «Tu sitio ya te está esperando.»
- **Bajada:** «Sal de casa con el estacionamiento resuelto.»
- Teléfono grande con `05-ticket.png` sobre el degradado de marca.
- Dos botones: «App Store» y «Google Play», con el estilo de insignia de tienda. **Sin enlace:** son `button type="button"` sin `href`, con estados hover, foco y pressed. Las URL quedan vacías en `src/config/site.ts` para conectarlas después.
- Sin código QR.

**Pie de página:** logo, anclas, redes, y los enlaces Términos y condiciones, Política de privacidad y Libro de Reclamaciones, sin destino en la demo. Debajo, la nota de demo de la sección 0.

## 5. Especificación técnica

- **Stack:** Astro + TypeScript + Tailwind CSS, GSAP (ScrollTrigger) para el scroll y Lenis para el suavizado. Sitio estático, desplegado en Vercel. Usar las últimas versiones estables.
- **Tokens:** colores, tipografía, radios y espaciado como variables CSS en un solo archivo de tema. Ningún hex suelto en los componentes.
- **Estructura:** un componente por sección en `src/components/sections/`, contenido en `src/data/` (textos, FAQ, reseñas, funciones) separado del marcado, y configuración en `src/config/site.ts`.
- **Responsive:** diseñar primero en 360 px; puntos de quiebre en 768 y 1440. Contenido con ancho máximo en pantallas grandes.
- **Rendimiento:** LCP menor a 2.5 s en móvil con 4G, Lighthouse ≥ 90 en Performance y Accesibilidad. Imágenes en AVIF/WebP con `srcset`, carga diferida fuera del primer pantallazo. GSAP solo se inicializa cuando la sección entra en pantalla.
- **Accesibilidad:** WCAG 2.2 AA. Navegable con teclado, foco visible, áreas táctiles de 44 px o más, textos alternativos, jerarquía de encabezados correcta y `prefers-reduced-motion` respetado.
- **Metadatos:** título, descripción, Open Graph, favicon del isotipo y `noindex` mientras `demo` sea `true`. Sin sitemap ni analítica en la demo.

## 6. Forma de trabajo

1. Lee este brief completo y entrega un plan corto. Espera aprobación.
2. Monta el proyecto, los tokens y el layout base (cabecera y pie).
3. Genera las imágenes de la sección 3 con el MCP de Higgsfield, empezando por las del hero, o deja sus marcadores.
4. Construye el **Hero** y detente: muestra capturas en 360 y 1440 px para revisión.
5. Sigue sección por sección en el orden del brief, con una captura por sección.
6. Cierra con una pasada de QA: Lighthouse, teclado, movimiento reducido y los tres anchos.

Reglas:

- Usa el contenido de este brief tal cual. No agregues cifras, reseñas, precios, premios, logos de terceros ni calificaciones que no estén aquí.
- Las cifras de la encuesta (sección 4.2) son reales y no se modifican.
- No agregues secciones, dependencias ni páginas fuera de este brief sin preguntar.
- Si una animación compromete el rendimiento o la legibilidad, gana la versión simple.

## 7. Listo cuando

- Las ocho secciones están construidas con el contenido de este brief y sin texto de relleno.
- El arco emocional se percibe: Story se siente tensa y, desde el giro, la página respira.
- El CTA principal es el único elemento en `#593CFB` sólido en cada pantallazo.
- Los botones de tienda no navegan a ningún lado y no generan errores.
- El rótulo «Reseñas de ejemplo» y la nota de demo del pie están visibles.
- Funciona en 360, 768 y 1440 px, con teclado y con movimiento reducido.
- Cumple los umbrales de Lighthouse y no hay errores en consola.
- `ASSETS.md` lista cada imagen generada y cada captura de la app esperada.

## 8. Lo que queda fuera de la demo

Para pasar de demo a lanzamiento habría que reemplazar: las URL de las tiendas, las reseñas de ejemplo por reseñas reales, los valores de pago, cancelación y distritos por los definitivos, los enlaces legales por sus páginas, y poner `demo: false`.
