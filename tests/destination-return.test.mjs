import assert from 'node:assert/strict';
import test from 'node:test';
import { initDestinationReturn } from '../destination-return.mjs';

const routes = ['/destinos/cartagena/', '/destinos/europa/', '/destinos/mexico/',
  '/destinos/punta-cana/', '/destinos/san-andres/'];

function fixture({ state = null, type = 'navigate' } = {}) {
  const listeners = {};
  const body = {};
  const focuses = [];
  const document = { activeElement: body, body };
  const history = {
    state,
    replaceState(updated) { this.state = updated; },
  };
  const cards = routes.map((href) => ({
    target: '',
    download: false,
    hasAttribute(name) { return name === 'download' && this.download; },
    getAttribute(name) { return name === 'href' ? href : null; },
    focus(options) { focuses.push({ href, options }); document.activeElement = this; },
    addEventListener(name, handler) { this[name] = handler; },
  }));
  const win = {
    history, document,
    performance: { getEntriesByType: () => [{ type }] },
    addEventListener(name, handler) { listeners[name] = handler; },
  };
  initDestinationReturn({ querySelectorAll: () => cards }, win);
  return { win, cards, focuses, show: (event = {}) => listeners.pageshow(event) };
}

test('recupera la tarjeta exacta con ratón o teclado y respeta el scroll del historial', () => {
  for (const [i, href] of routes.entries()) {
    const { win, cards, focuses, show } = fixture({ state: { other: 1 }, type: 'back_forward' });
    cards[i].click({ button: 0, detail: i % 2 });
    show();
    assert.equal(win.history.state.other, 1);
    assert.deepEqual(focuses, [{ href, options: { preventScroll: true } }]);
  }
});

test('solo recupera foco al volver, no en navegación nueva ni al recargar', () => {
  for (const type of ['navigate', 'reload']) {
    const { cards, focuses, show } = fixture({ type });
    cards[0].click({ button: 0 });
    show();
    assert.deepEqual(focuses, []);
  }
  const { focuses, show } = fixture({ type: 'back_forward' });
  show();
  assert.deepEqual(focuses, []);
});

test('reconoce regreso por BFCache sin volver a enfocar un elemento activo', () => {
  const { win, cards, focuses, show } = fixture();
  cards[1].click({ button: 0 });
  show({ persisted: true });
  show({ persisted: true });
  assert.deepEqual(focuses, [{ href: routes[1], options: { preventScroll: true } }]);

  const alreadyFocused = new EventTarget();
  win.document.activeElement = alreadyFocused;
  show({ persisted: true });
  assert.equal(win.document.activeElement, alreadyFocused);
});

test('no registra clic cancelado, en otra pestaña ni con botón secundario', () => {
  const { cards, focuses, show } = fixture({ type: 'back_forward' });
  for (const extra of [{ ctrlKey: true }, { metaKey: true }, { shiftKey: true },
    { altKey: true }, { button: 1 }, { defaultPrevented: true }]) {
    cards[0].click({ button: 0, ...extra });
  }
  cards[0].target = '_blank';
  cards[0].click({ button: 0 });
  cards[0].target = '';
  cards[0].download = true;
  cards[0].click({ button: 0 });
  show();
  assert.deepEqual(focuses, []);
});

test('un estado ajeno a las tarjetas o una escritura rechazada no rompe la navegación', () => {
  const { win, show, focuses, cards } = fixture({ type: 'back_forward' });
  win.history.state = { rutasDestinationCard: '/ruta-que-no-es-una-ficha' };
  show();
  assert.deepEqual(focuses, []);
  win.history.replaceState = () => { throw new DOMException('Historia no disponible', 'SecurityError'); };
  assert.doesNotThrow(() => cards[0].click({ button: 0 }));
  show();
  assert.deepEqual(focuses, []);
});
