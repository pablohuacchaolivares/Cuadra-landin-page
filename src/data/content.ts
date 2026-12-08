// Textos de la demo (brief §4). Se pueden pulir, no reemplazar por relleno.
export const header = {
  owners: 'Publica tu cochera',
  download: 'Descargar',
  menu: 'Menú',
};

export const hero = {
  title: 'Cuadra el carro antes de salir.',
  lead: 'Reserva una cochera privada y segura cerca de tu destino y maneja tranquilo: tu sitio ya te espera.',
  primary: 'Descargar la app',
  secondary: 'Ver cómo funciona',
  /** Pin de cochera reservada sobre la escena (posición en % de la escena). */
  pin: { price: 'S/ 8', label: 'Cochera reservada a S/ 8 la hora', desktop: { x: 79, y: 33 }, mobile: { x: 58, y: 74 } },
};

export const story = {
  moments: [
    { id: 'm1', time: '7:50 a. m.', title: 'Sales de casa y ya estás pensando dónde lo vas a dejar.', scene: 'story-01-vueltas', fallback: 'traffic' },
    { id: 'm2', time: '8:40 a. m. · Tercera vuelta a la misma cuadra', title: 'El tráfico se aguanta. La incertidumbre, no.', scene: 'story-02-lima', fallback: 'night-city' },
    { id: 'm3', time: '', title: 'Los sitios existen. Solo que no se ven.', body: 'Cocheras de vecinos vacías todo el día.', scene: 'story-03-cochera', fallback: 'garage-dusk' },
  ],
  stats: [
    { value: '91 %', text: 'tiene problemas para estacionar al menos algunas veces' },
    { value: '58 %', text: 'da vueltas hasta encontrar sitio' },
    { value: '76 %', text: 'dice que la seguridad es lo más importante' },
  ],
  statsLead: 'De los conductores que encuestamos:',
  source: 'Encuesta de Cuadra a conductores de Lima, octubre de 2026, 33 respuestas.',
  turn: {
    time: '7:50 a. m.',
    title: 'Con Cuadra, sales de casa con el sitio resuelto.',
    markers: [
      { price: 'S/ 5', x: 20, y: 52 }, { price: 'S/ 6', x: 74, y: 46 }, { price: 'S/ 7', x: 78, y: 68 },
      { price: 'S/ 6', x: 26, y: 82 }, { price: 'S/ 9', x: 46, y: 62 },
    ],
    reserved: { price: 'S/ 8', x: 58, y: 84 },
  },
};

export const features = {
  title: 'Todo para que manejes tranquilo.',
  items: [
    { title: 'Mapa con precios', text: 'Ve las cocheras libres cerca de tu destino y cuánto cuesta cada una.', screen: '01-busqueda-mapa', icon: 'map' },
    { title: 'Reserva antes de salir', text: 'Elige día y horas desde tu casa. Manejas sabiendo que tu sitio te espera.', screen: '03-reserva-horas', icon: 'event_available' },
    { title: 'Seguridad a la vista', text: 'Techada, vigilada, con cámaras: lo sabes antes de reservar. Fotos de la entrada, el espacio y el acceso, y propietarios verificados.', screen: '02-detalle-cochera', icon: 'verified_user' },
    { title: 'Precio cerrado', text: 'El total aparece antes de pagar. Sin cobro por minuto ni sorpresas.', screen: '04-pago', icon: 'receipt_long' },
    { title: 'Paga como ya pagas', text: 'Con Yape, Plin o tarjeta, desde la app.', screen: '04-pago', icon: 'payments' },
    { title: 'Sitio fijo', text: '¿Vas todos los días? Asegura la misma cochera con un plan mensual desde S/ 350.', screen: '06-sitio-fijo', icon: 'calendar_month' },
  ],
};

export const how = {
  title: 'Cómo funciona',
  steps: [
    { n: '1', title: 'Busca.', text: 'Escribe a dónde vas y cuándo.', screen: '01-busqueda-mapa' },
    { n: '2', title: 'Reserva.', text: 'Elige tu cochera, revisa el total y paga.', screen: '04-pago' },
    { n: '3', title: 'Cuadra.', text: 'Llega, muestra tu ticket y estaciona.', screen: '05-ticket' },
  ],
};

export const owners = {
  title: '¿Tu cochera está vacía todo el día? Ponla a trabajar.',
  text: 'Publicar es gratis. Tú pones el horario y el precio; Cuadra cobra una comisión del 15 % solo cuando te reservan.',
  cta: 'Publica tu cochera',
};

export const faq = {
  title: 'Preguntas y respuestas',
  items: [
    { q: '¿Qué es Cuadra?', a: 'Una app para reservar por horas cocheras de propietarios en Lima, antes de salir.' },
    { q: '¿Cuánto cuesta?', a: 'Cada propietario define su precio y ves el total antes de pagar. Hay cocheras desde S/ 5 la hora. Descargar la app es gratis.' },
    { q: '¿Cómo sé que la cochera es segura?', a: 'Cada publicación muestra sus características de seguridad y fotos de la entrada, el espacio y el acceso. Los propietarios verifican su identidad.' },
    { q: '¿Cómo pago?', a: 'Con Yape, Plin o tarjeta de crédito o débito, desde la app.' },
    { q: '¿Puedo cancelar una reserva?', a: 'Sí. Puedes cancelar gratis hasta una hora antes de que empiece.' },
    { q: '¿En qué distritos está disponible?', a: 'En Miraflores, San Isidro y La Molina. Pronto en más distritos.' },
    { q: '¿Puedo alquilar mi cochera?', a: 'Sí. Publicar es gratis y Cuadra cobra el 15 % de cada reserva.' },
    { q: '¿Funciona en iOS y Android?', a: 'Sí, Cuadra está pensada para los dos.' },
  ],
};

export const download = {
  title: 'Tu sitio ya te está esperando.',
  lead: 'Sal de casa con el estacionamiento resuelto.',
  appStore: { small: 'Descárgala en', label: 'App Store' },
  googlePlay: { small: 'Disponible en', label: 'Google Play' },
};
