import './styles/destination-detail.css';
import './image-fallback.js';
import { initReveal, initImageFade } from './motion.js';

initReveal(
  '.detail-intro > *, .detail-highlights, .detail-heading, .detail-card, ' +
    '.detail-flight > *, .detail-inspire > .detail-kicker, .detail-inspire > h2, ' +
    '.detail-experiences > div, .detail-cta',
);
initImageFade();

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
