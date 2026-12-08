// Movimiento global: scroll suave con Lenis y GSAP/ScrollTrigger cargados bajo demanda.
// Con prefers-reduced-motion no se carga nada: el contenido queda visible con fundidos CSS.
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export async function initMotion() {
  if (reduce()) return;
  const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
    import('lenis'),
    import('gsap'),
    import('gsap/ScrollTrigger'),
  ]);
  gsap.registerPlugin(ScrollTrigger);
  const lenis = new Lenis({ lerp: 0.12, anchors: { offset: -72 } });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // Hero: zoom lento de la foto al bajar (solo transform).
  const scene = document.querySelector('.hero-scene');
  if (scene) {
    gsap.to(scene, { scale: 1.08, ease: 'none', scrollTrigger: { trigger: '#top', start: 'top top', end: 'bottom top', scrub: true } });
  }

  // Cada sección inicializa su propia animación cuando entra en pantalla.
  const lazy = document.querySelectorAll<HTMLElement>('[data-motion]');
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      io.unobserve(entry.target);
      const el = entry.target as HTMLElement;
      window.dispatchEvent(new CustomEvent('cuadra:motion', { detail: { el, gsap, ScrollTrigger } }));
    }
  }, { rootMargin: '25% 0px' });
  lazy.forEach((el) => io.observe(el));
}
