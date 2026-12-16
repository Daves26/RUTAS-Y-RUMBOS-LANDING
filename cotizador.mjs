// Usa el calendario de la agencia, no el día UTC (que cambia a las 19:00 en Colombia).
export function todayInColombia(now = new Date()) {
  const parts = new Intl.DateTimeFormat('es-CO', {
    timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const date = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${date.year}-${date.month}-${date.day}`;
}

function validDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function formatDate(value) {
  return value.split('-').reverse().join('/');
}

export function buildQuote(fields, today = todayInColombia()) {
  const { destino, salida, regreso, viajeros, mensaje, nombre, telefono } =
    Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, value.trim()]));

  const specificDestination = destino && destino !== 'otro';
  if (!specificDestination && !mensaje) {
    return { field: 'mensaje', error: 'Escribe a dónde quieres viajar o qué tipo de viaje buscas.' };
  }
  if (salida && (!validDate(salida) || salida < today)) {
    return { field: 'salida', error: 'Elige hoy o una fecha posterior para la salida.' };
  }
  if (regreso && !salida) {
    return { field: 'salida', error: 'Indica la fecha de salida si ya tienes una de regreso.' };
  }
  if (regreso && (!validDate(regreso) || regreso < salida)) {
    return { field: 'regreso', error: 'El regreso no puede ser anterior a la salida.' };
  }
  if (viajeros && (!/^\d+$/.test(viajeros) || !Number.isSafeInteger(+viajeros) || +viajeros < 1)) {
    return { field: 'viajeros', error: 'Indica un número entero de viajeros a partir de 1.' };
  }
  if (telefono && (!/^\+?[\d ().-]+$/.test(telefono) || !/^\d{7,15}$/.test(telefono.replace(/\D/g, '')))) {
    return { field: 'telefono', error: 'Usa entre 7 y 15 dígitos. Puedes incluir el prefijo del país.' };
  }

  const text = [
    nombre ? `¡Hola! Soy ${nombre}.` : '¡Hola!',
    specificDestination ? `Quisiera cotizar un viaje a ${destino}.` : 'Quisiera cotizar un viaje.',
    salida && `Salida: ${formatDate(salida)}`,
    regreso && `Regreso: ${formatDate(regreso)}`,
    viajeros && `Viajeros: ${Number(viajeros)}`,
    telefono && `Teléfono: ${telefono}`,
    mensaje,
  ].filter(Boolean).join('\n');
  return { url: `https://wa.me/573107777106?text=${encodeURIComponent(text)}` };
}

export function initQuote(form) {
  if (!form) return;
  const { salida, regreso } = form.elements;
  const fallback = form.querySelector('.form-fallback');
  const link = fallback.querySelector('a');

  function updateDates() {
    salida.min = todayInColombia();
    regreso.min = salida.value > salida.min ? salida.value : salida.min;
  }

  function clearFeedback() {
    for (const input of form.elements) input.setCustomValidity('');
    fallback.hidden = true;
    link.removeAttribute('href');
  }

  form.addEventListener('focusin', updateDates);
  form.addEventListener('input', () => {
    clearFeedback();
    updateDates();
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const result = buildQuote(Object.fromEntries(new FormData(form)));
    if (result.error) {
      const input = form.elements.namedItem(result.field);
      input.setCustomValidity(result.error);
      input.reportValidity();
      return;
    }
    // Con noopener, open() puede devolver null incluso si el navegador abrió el borrador.
    link.href = result.url;
    fallback.hidden = false;
    window.open(result.url, '_blank', 'noopener,noreferrer');
  });
  updateDates();
  // Si no carga JS, solo se ofrecen los enlaces directos, sin enviar datos al sitio.
  form.hidden = false;
}
