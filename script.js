import './style.css';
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
}

navToggle?.addEventListener('click', () => {
  setNavOpen(!siteNav?.classList.contains('nav-open'));
});

navMenu?.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', () => setNavOpen(false));
});

window.addEventListener('resize', () => {
  if (window.innerWidth >= 769) setNavOpen(false);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setNavOpen(false);
});

// Scroll to top
const logoInicio = document.querySelector('.nav-logo');
logoInicio.addEventListener('click', (e) => {
  e.preventDefault(); // Evita el salto brusco del enlace
  window.scrollTo({
    top: 0,
    behavior: 'smooth' // Esto crea el efecto "Premium" de deslizamiento
  });
});


// WhatsApp form
window.sendWhatsApp = function () {
  const name = document.querySelector('.form-input[type="text"]').value || 'Cliente';
  const phone = document.querySelector('.form-input[type="tel"]').value || '';
  const dest = document.querySelector('.form-select').value || 'por definir';
  const msg = document.querySelector('.form-textarea').value || '';
  const text = `Hola! Soy ${name}${phone ? ` (${phone})` : ''}. Estoy interesado en viajar a: ${dest}. ${msg}`;
  window.open(`https://wa.me/573107777106?text=${encodeURIComponent(text)}`, '_blank');
};

// ── Movimiento ──────────────────────────────────────────────────────────

// Revelado al hacer scroll (la cuadrícula de servicios entra como un bloque:
// sus tarjetas comparten fondo y bordes).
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

  // Las animaciones infinitas del hero se pausan cuando no se ve.
  const hero = document.querySelector('.hero');
  if (hero) {
    new IntersectionObserver(([entry]) => {
      hero.classList.toggle('is-offscreen', !entry.isIntersecting);
    }).observe(hero);
  }
}
