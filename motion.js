// Movimiento compartido entre la portada y las fichas de destino.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
// Píxeles bajo la pantalla a los que se prepara la entrada de un bloque.
const LEAD = 24;

export function initReveal(selector) {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;

  // El observador ya entrega la posición de cada bloque. No forzamos el
  // cálculo del diseño al arrancar ni ocultamos contenido antes del scroll.
  let initial = true;
  const observer = new IntersectionObserver((entries) => {
    if (reducedMotion.matches) {
      observer.disconnect();
      return;
    }

    let delay = 0;
    for (const { target, isIntersecting, boundingClientRect, rootBounds } of entries) {
      if (!isIntersecting && boundingClientRect.top > 0) continue;
      observer.unobserve(target);

      // Si ya se pintó en pantalla (scroll rápido, ancla), ocultarlo parpadearía.
      if (initial || !isIntersecting || !rootBounds || boundingClientRect.top < rootBounds.bottom - LEAD) continue;

      target.style.setProperty('--reveal-delay', `${delay}ms`);
      target.classList.add('reveal');
      target.addEventListener('animationend', () => {
        target.classList.remove('reveal');
        target.style.removeProperty('--reveal-delay');
      }, { once: true });
      delay = Math.min(delay + 40, 120);
    }
    initial = false;
  }, { rootMargin: `0px 0px ${LEAD}px` });

  document.querySelectorAll(selector).forEach((el) => observer.observe(el));
}
