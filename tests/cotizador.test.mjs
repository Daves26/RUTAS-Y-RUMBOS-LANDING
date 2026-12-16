import test from 'node:test';
import assert from 'node:assert/strict';
import { buildQuote, todayInColombia } from '../cotizador.mjs';

const quote = (fields) => buildQuote(fields, '2026-12-31');
const draft = (fields) => new URL(quote(fields).url);

test('el día cambia a medianoche de Colombia, no a la medianoche UTC', () => {
  assert.equal(todayInColombia(new Date('2027-01-01T04:59:59Z')), '2026-12-31');
  assert.equal(todayInColombia(new Date('2027-01-01T05:00:00Z')), '2027-01-01');
});

test('exige un destino o una idea; no obliga a entregar datos personales', () => {
  assert.equal(quote({}).field, 'mensaje');
  assert.equal(quote({ destino: 'otro', mensaje: ' \n ' }).field, 'mensaje');
  assert.ok(quote({ destino: 'Cartagena' }).url);
  assert.ok(quote({ mensaje: 'Una escapada a la playa' }).url);
  assert.doesNotMatch(draft({ destino: 'otro', mensaje: 'Japón' }).searchParams.get('text'), /Cliente|otro/);
});

test('no admite una fecha pasada, inexistente o un regreso incoherente', () => {
  const base = { destino: 'Europa' };
  for (const salida of ['2026-12-30', '2027-02-29', '31/12/2026']) {
    assert.equal(quote({ ...base, salida }).field, 'salida');
  }
  assert.equal(quote({ ...base, regreso: '2027-01-03' }).field, 'salida');
  assert.equal(quote({ ...base, salida: '2027-01-03', regreso: '2027-01-02' }).field, 'regreso');
  assert.ok(quote({ ...base, salida: '2026-12-31', regreso: '2026-12-31' }).url);
  assert.ok(quote({ ...base, salida: '2028-02-29' }).url);
});

test('acepta teléfonos internacionales y rechaza texto, signos solos y cifras de más', () => {
  const base = { destino: 'México' };
  for (const telefono of ['abc12345678', '000', '+ ( )', '1234567890123456', '555+1234567']) {
    assert.equal(quote({ ...base, telefono }).field, 'telefono');
  }
  assert.ok(quote({ ...base, telefono: '+1 (202) 555-0123' }).url);
});

test('viajeros es opcional y debe ser un entero positivo', () => {
  const base = { destino: 'Europa' };
  for (const viajeros of ['-2', '0', '1.5', '2e3']) {
    assert.equal(quote({ ...base, viajeros }).field, 'viajeros');
  }
  assert.ok(quote({ ...base, viajeros: '1' }).url);
});

test('conserva el contacto de ventas, fechas, acentos, símbolos y saltos en un solo borrador', () => {
  const url = draft({
    nombre: '  Ángela  ', telefono: '+57 300 000 0000', destino: 'San Andrés & Providencia',
    salida: '2026-12-31', regreso: '2027-01-03', viajeros: '2', mensaje: 'A+B #1\n¿50%? 🌴',
  });
  assert.equal(url.origin + url.pathname, 'https://wa.me/573107777106');
  assert.deepEqual([...url.searchParams.keys()], ['text']);
  assert.equal(url.hash, '');
  assert.equal(url.searchParams.get('text'), [
    '¡Hola! Soy Ángela.', 'Quisiera cotizar un viaje a San Andrés & Providencia.',
    'Salida: 31/12/2026', 'Regreso: 03/01/2027', 'Viajeros: 2',
    'Teléfono: +57 300 000 0000', 'A+B #1', '¿50%? 🌴',
  ].join('\n'));
});
