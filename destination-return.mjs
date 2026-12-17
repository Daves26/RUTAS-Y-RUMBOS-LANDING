// Guardar el enlace de origen en esta entrada del historial de Inicio, no en
// almacenamiento compartido entre pestañas. El navegador restaura el scroll.
const stateKey = 'rutasDestinationCard';

export function initDestinationReturn(grid, win = window) {
  if (!grid) return;
  const cards = new Map(
    [...grid.querySelectorAll('a.dest-card[href]')].map((card) => [card.getAttribute('href'), card]),
  );

  for (const [href, card] of cards) {
    card.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
          (card.target && card.target.toLowerCase() !== '_self') ||
          card.hasAttribute('download')) return;

      const state = win.history.state;
      if (state != null && (typeof state !== 'object' || Array.isArray(state))) return;

      try {
        win.history.replaceState({ ...state, [stateKey]: href }, '');
      } catch {
        // Si no se puede escribir el estado, el enlace sigue funcionando.
      }
    });
  }

  win.addEventListener('pageshow', (event) => {
    const isReturn = event.persisted || win.performance.getEntriesByType('navigation')[0]?.type === 'back_forward';
    if (!isReturn) return;

    const card = cards.get(win.history.state?.[stateKey]);
    const focused = win.document.activeElement;
    // No desplazar el foco que el navegador ya restauró a otro control.
    if (card && (!focused || focused === win.document.body)) {
      card.focus({ preventScroll: true });
    }
  });
}
