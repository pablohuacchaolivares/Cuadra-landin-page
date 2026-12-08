export const site = {
  /** Modo demo: muestra la nota del pie y pone la página en noindex. */
  demo: true,
  name: 'Cuadra',
  lang: 'es-PE',
  title: 'Cuadra · Cuadra el carro antes de salir',
  description:
    'Reserva por horas una cochera privada y segura cerca de tu destino en Lima. Precio cerrado y seguridad visible, antes de salir de casa.',
  demoNote: 'Sitio de demostración. Reseñas, precios y condiciones son de ejemplo',
  /** URL de las tiendas: vacías en la demo, los botones no navegan. */
  stores: { appStore: '', googlePlay: '' },
  /** Enlaces del pie sin destino en la demo. */
  legal: ['Términos y condiciones', 'Política de privacidad', 'Libro de Reclamaciones'],
  social: [
    { label: 'Instagram', href: '' },
    { label: 'TikTok', href: '' },
    { label: 'LinkedIn', href: '' },
  ],
  nav: [
    { label: 'Funciones', href: '#funciones' },
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Preguntas', href: '#preguntas' },
  ],
} as const;

export type Site = typeof site;
