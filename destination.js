import './image-fallback.js';
import { initReveal } from './motion.js';

initReveal(
  '.detail-intro > *, .detail-highlights, .detail-heading, .detail-card, ' +
    '.detail-flight > *, .detail-inspire > .detail-kicker, .detail-inspire > h2, ' +
    '.detail-experiences > div, .detail-cta',
);

// Si la ficha se abrió desde la portada, restaura esa visita como el botón
// Atrás. Un acceso directo, otra pestaña o un navegador sin Navigation API
// conservan el enlace normal a #destinos.
document.querySelectorAll('.detail-logo, .detail-back').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const history = window.navigation;
    if (!history?.canGoBack || !history.currentEntry) return;
    const entries = history.entries();
    let index = history.currentEntry.index - 1;
    // Saltar solo anclas de esta misma ficha; nunca otras páginas intermedias.
    while (index >= 0 && entries[index].sameDocument) index--;
    const entry = entries[index];
    if (!entry?.url) return;

    const previous = new URL(entry.url);
    const home = new URL(link.href);
    if (previous.origin !== home.origin ||
        (previous.pathname !== home.pathname && previous.pathname !== home.pathname + 'index.html')) return;

    event.preventDefault();
    // Si no se puede hacer el recorrido, sigue habiendo un destino útil.
    history.traverseTo(entry.key).committed.catch((error) => {
      if (error.name !== 'AbortError') window.location.assign(link.href);
    });
  });
});

// Al volver al inicio el hero se recoge en su tarjeta (View Transitions).
// Si el hero ya no está en pantalla se omite ese enlace y queda solo el fundido.
const hero = document.querySelector('.detail-hero');
if (hero) {
  window.addEventListener('pageswap', (event) => {
    if (event.viewTransition && hero.getBoundingClientRect().bottom <= 0) {
      hero.style.viewTransitionName = 'none';
    }
  });
  window.addEventListener('pageshow', () => {
    hero.style.viewTransitionName = '';
  });
}
