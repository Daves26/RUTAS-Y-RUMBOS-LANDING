import './image-fallback.js';
import { initReveal, initImageFade } from './motion.js';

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
  document.querySelector('main').inert = open;
  document.querySelector('footer').inert = open;
}

navToggle?.addEventListener('click', () => {
  setNavOpen(!siteNav?.classList.contains('nav-open'));
});

siteNav?.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', () => setNavOpen(false));
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 981) setNavOpen(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && siteNav.classList.contains('nav-open')) {
    setNavOpen(false);
    navToggle.focus();
  }
});

// El formulario abre un borrador. La persona decide si lo envía.
document.querySelector('.contact-form-card').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.querySelector('.form-input[type="text"]').value || 'Cliente';
  const phone = document.querySelector('.form-input[type="tel"]').value || '';
  const dest = document.querySelector('.form-select').value || 'por definir';
  const msg = document.querySelector('.form-textarea').value || '';
  const text = `Hola! Soy ${name}${phone ? ` (${phone})` : ''}. Estoy interesado en viajar a: ${dest}. ${msg}`;
  window.open(`https://wa.me/573107777106?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});

// ── Movimiento ──────────────────────────────────────────────────────────

// La cuadrícula de servicios aparece como un bloque.
initReveal(
  '.stat-item, .section-tag, .section-title, .services-grid, .dest-card, ' +
    '.highlight-inner, .partnership-card, .contact-item, .contact-wa-actions, .contact-form-card',
);
initImageFade();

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
          activeLink?.classList.remove('is-active');
          activeLink = link;
          link.classList.add('is-active');
        } else if (link === activeLink) {
          link.classList.remove('is-active');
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
