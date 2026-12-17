import './image-fallback.js';
import { initQuote } from './cotizador.mjs';
import { initReveal } from './motion.js';
import { initDestinationReturn } from './destination-return.mjs';

// Menú móvil (panel accesible)
const siteNav = document.getElementById('siteNav');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

function setNavOpen(open) {
  if (!siteNav || !navToggle) return;
  siteNav.classList.toggle('nav-open', open);
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  navToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  document.body.classList.toggle('nav-open', open);
  document.querySelectorAll('.skip-link, main, footer').forEach((el) => {
    el.inert = open;
  });
}

navToggle?.addEventListener('click', () => {
  setNavOpen(!siteNav?.classList.contains('nav-open'));
});

siteNav?.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', () => setNavOpen(false));
});

function dismissMenu() {
  if (!siteNav?.classList.contains('nav-open')) return;
  setNavOpen(false);
  navToggle.focus({ preventScroll: true });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') dismissMenu();
});
document.addEventListener('click', (event) => {
  if (!siteNav?.contains(event.target)) dismissMenu();
});
window.addEventListener('hashchange', () => setNavOpen(false));
matchMedia('(max-width: 980px)').addEventListener('change', (event) => {
  if (!event.matches) setNavOpen(false);
});

initQuote(document.querySelector('.contact-form-card'));
initDestinationReturn(document.querySelector('#destinos .dest-grid'));

// ── Movimiento ──────────────────────────────────────────────────────────

// La cuadrícula de servicios aparece como un bloque.
initReveal(
  '.stat-item, .section-tag, .section-title, .services-grid, .dest-card, ' +
    '.highlight-inner, .partnership-card, .contact-item, .contact-wa-actions, .contact-form-card',
);

// La barra gana presencia al bajar. Solo se toca el DOM cuando cambia el estado.
let navScrolled = false;
function syncNavScrolled() {
  const scrolled = window.scrollY > 24;
  if (scrolled === navScrolled) return;
  navScrolled = scrolled;
  siteNav?.classList.toggle('is-scrolled', scrolled);
}
window.addEventListener('scroll', syncNavScrolled, { passive: true });
syncNavScrolled();

if ('IntersectionObserver' in window) {
  // Enlace activo según la sección que cruza el centro de la pantalla.
  const navLinks = new Map();
  navMenu?.querySelectorAll('a[href^="#"]').forEach((link) => {
    const section = document.getElementById(link.getAttribute('href').slice(1));
    if (section) navLinks.set(section, link);
  });

  let activeLink = null;
  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const link = navLinks.get(entry.target);
        if (entry.isIntersecting) {
          activeLink?.removeAttribute('aria-current');
          activeLink = link;
          link.setAttribute('aria-current', 'location');
        } else if (link === activeLink) {
          link.removeAttribute('aria-current');
          activeLink = null;
        }
      }
    },
    { rootMargin: '-50% 0px -50% 0px' },
  );
  navLinks.forEach((_, section) => spy.observe(section));
}

// El video solo se reproduce cuando la portada está visible.
const film = document.querySelector('.hero-film');
const toggle = document.querySelector('.film-toggle');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let requested = !motion.matches && !navigator.connection?.saveData;
let visible = true;

function syncFilm() {
  if (!requested || document.hidden || !visible) {
    film.pause();
    return;
  }
  film.muted = true;
  film.play().catch((error) => {
    if (error.name === 'NotAllowedError') requested = false;
  });
}

function syncButton() {
  toggle.classList.toggle('playing', !film.paused);
  toggle.setAttribute('aria-label', film.paused ? 'Reproducir video de fondo' : 'Pausar video de fondo');
}

if (film.canPlayType('video/mp4')) {
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    requested = film.paused;
    syncFilm();
  });
  // El navegador evalúa el atributo media de <source> al elegir el archivo.
  // Reevalúalo si se gira el dispositivo, respetando la pausa manual.
  const portrait = matchMedia(film.querySelector('source[media]').media);
  portrait.addEventListener('change', () => {
    film.classList.remove('is-ready');
    film.load();
    syncButton();
    syncFilm();
  });
  film.addEventListener('playing', () => {
    film.classList.add('is-ready');
    syncButton();
  });
  film.addEventListener('pause', syncButton);
  const showPoster = () => {
    toggle.hidden = true;
    film.hidden = true;
    requested = false;
  };
  film.addEventListener('error', showPoster);
  film.querySelector('source:last-child').addEventListener('error', showPoster);

  motion.addEventListener('change', () => {
    requested = !motion.matches && !navigator.connection?.saveData;
    syncFilm();
  });
  document.addEventListener('visibilitychange', syncFilm);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncFilm();
    }).observe(film);
  } else {
    syncFilm();
  }
}
