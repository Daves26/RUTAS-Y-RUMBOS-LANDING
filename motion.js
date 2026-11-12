// Movimiento compartido entre la landing y las páginas de destino.
// Solo anima opacity/translate (compositor) y limpia sus clases al terminar.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 5;
const REVEAL_CLEANUP_MS = 950;

/**
 * Revela con un fade-up suave los elementos que entran en pantalla.
 * Lo que ya está visible (o por encima) al cargar no se oculta: así no hay
 * parpadeos al entrar ni al volver atrás con el scroll restaurado.
 */
export function initReveal(selector) {
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const viewportHeight = window.innerHeight;
  const targets = [...document.querySelectorAll(selector)].filter(
    (el) => el.getBoundingClientRect().top > viewportHeight,
  );
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      let step = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        observer.unobserve(el);

        // Los que entran juntos se escalonan; los sueltos aparecen sin espera.
        const delay = Math.min(step++, MAX_STAGGER_STEPS) * STAGGER_MS;
        el.style.setProperty('--reveal-delay', `${delay}ms`);
        el.classList.add('is-visible');

        // Al acabar se retiran las clases para no pisar los hover del componente.
        setTimeout(() => {
          el.classList.remove('reveal', 'is-visible');
          el.style.removeProperty('--reveal-delay');
        }, delay + REVEAL_CLEANUP_MS);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  targets.forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

/** Las imágenes diferidas aparecen con un fundido en vez de "saltar" al cargar. */
export function initImageFade() {
  if (reduceMotion) return;

  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (img.complete) return;
    img.classList.add('img-pending');

    const show = () => {
      img.classList.replace('img-pending', 'img-ready');
      setTimeout(() => img.classList.remove('img-ready'), 600);
    };
    img.addEventListener('load', show, { once: true });
    img.addEventListener('error', show, { once: true });
  });
}
