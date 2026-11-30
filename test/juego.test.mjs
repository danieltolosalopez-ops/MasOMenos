// Pruebas de la lógica y de los datos publicados: node --test test/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import {
  CATS, ORDEN_CATS, RONDAS, INICIO, semilla, azar, diasEntre, numeroDelDia, margen, elegirRival, elegirPar,
  generarReto, acierta, cuadros, textoCompartir, actualizarEstadisticas, formatear, bandera, fechaLocal,
} from '../public/juego.js';
import { _textos, IDIOMAS } from '../public/i18n.js';

const items = (n) => Array.from({ length: n }, (_, i) => ({ id: `x${i}`, v: 100 * 1.15 ** i }));

test('azar reproducible', () => {
  const a = azar(semilla('2026-11-30')), b = azar(semilla('2026-11-30'));
  assert.deepEqual([a(), a(), a()], [b(), b(), b()]);
});

test('fechas y número del reto', () => {
  assert.equal(diasEntre('2026-11-30', '2026-12-01'), 1);
  assert.equal(diasEntre('2026-03-28', '2026-03-30'), 2, 'cambio de hora');
  assert.equal(numeroDelDia(INICIO), 1);
  assert.equal(numeroDelDia('2027-11-30'), 366);
  assert.match(fechaLocal(new Date(2026, 0, 5)), /^2026-01-05$/);
});

test('el rival respeta la dificultad', () => {
  const lista = items(60), rnd = azar(1);
  for (const paso of [0, 4, 8, 12]) {
    const [lo, hi] = margen(paso);
    for (let i = 0; i < 30; i++) {
      const a = lista[Math.floor(rnd() * lista.length)];
      const b = elegirRival(lista, a, paso, rnd);
      const r = Math.max(a.v, b.v) / Math.min(a.v, b.v);
      assert.ok(b.id !== a.id);
      assert.ok(r >= lo / 1.3 - 1e-9 && r <= hi * 1.6 + 1e-9, `paso ${paso}: proporción ${r}`);
    }
  }
  assert.ok(margen(12)[1] < margen(0)[0] * 2, 'más difícil al avanzar');
});

test('reto diario: 10 duelos sin repetir elementos', () => {
  const porCat = Object.fromEntries(ORDEN_CATS.map((c) => [c, items(40).map((x) => ({ ...x, id: `${c}-${x.id}` }))]));
  const reto = generarReto(porCat, azar(7));
  assert.equal(reto.length, RONDAS);
  const ids = reto.flatMap(([, a, b]) => [a, b]);
  assert.equal(new Set(ids).size, ids.length);
  assert.equal(new Set(reto.map(([c]) => c)).size, RONDAS, 'categorías variadas');
});

test('acierta, empates y resultado para compartir', () => {
  assert.equal(acierta({ v: 1 }, { v: 2 }, 'mas'), true);
  assert.equal(acierta({ v: 1 }, { v: 2 }, 'menos'), false);
  assert.equal(acierta({ v: 3 }, { v: 3 }, 'menos'), true);
  assert.equal(cuadros([true, false, true]), '🟩🟥🟩');
  const txt = textoCompartir({ titulo: 'Más o Menos', numero: 4, aciertos: [true, true, false], url: 'https://x' });
  assert.match(txt, /^Más o Menos #4 🌍 2\/3\n🟩🟩🟥\nhttps:\/\/x$/);
});

test('estadísticas y racha de días', () => {
  let e = actualizarEstadisticas({}, 1, [true, true]);
  e = actualizarEstadisticas(e, 2, [true, false]);
  assert.equal(e.racha, 2); assert.equal(e.jugados, 2); assert.equal(e.puntos, 3);
  e = actualizarEstadisticas(e, 2, [true]);
  assert.equal(e.jugados, 2, 'el mismo día no cuenta dos veces');
  e = actualizarEstadisticas(e, 5, [false]);
  assert.equal(e.racha, 1); assert.equal(e.mejorRacha, 2);
});

test('números en varios idiomas', () => {
  assert.equal(formatear(48600000, 'compacto', 'es-ES'), '48,6 millones');
  assert.equal(formatear(48600000, 'compacto', 'en-GB'), '48.6 million');
  assert.equal(formatear(8849, 'entero', 'es-ES'), '8849');
  assert.equal(formatear(8849, 'entero', 'de-DE'), '8.849');
  assert.equal(formatear(83.14, 'decimal', 'es-ES'), '83,1');
  assert.match(formatear(34567, 'dolares', 'en-GB'), /US\$34,567|\$34,567/);
  assert.equal(bandera('ES'), '🇪🇸');
  assert.equal(bandera(''), '');
});

test('todos los idiomas tienen todos los textos y categorías', () => {
  const claves = Object.keys(_textos.es);
  for (const l of Object.keys(IDIOMAS)) {
    for (const k of claves) assert.ok(_textos[l][k] !== undefined, `${l}: falta ${k}`);
    for (const c of ORDEN_CATS) assert.equal(_textos[l].cats[c]?.length, 2, `${l}: falta la categoría ${c}`);
  }
});

const DATOS = new URL('../public/datos/', import.meta.url);
test('datos publicados coherentes', { skip: !existsSync(new URL('items.json', DATOS)) && 'aún no hay datos' }, () => {
  const it = JSON.parse(readFileSync(new URL('items.json', DATOS)));
  const di = JSON.parse(readFileSync(new URL('diario.json', DATOS)));
  assert.ok(Object.keys(it.cats).length >= 8, 'al menos 8 categorías');
  const existe = new Set();
  for (const [c, lista] of Object.entries(it.cats)) {
    assert.ok(CATS[c], `categoría desconocida ${c}`);
    assert.ok(lista.length >= 20, `${c}: pocos elementos`);
    for (const [id, v, , nombres] of lista) {
      assert.ok(Number.isFinite(v) && v > 0, `${c}/${id}: valor ${v}`);
      if (CATS[c].grupo === 'cosa') assert.ok(nombres?.en || nombres?.es, `${c}/${id}: sin nombre`);
      existe.add(`${c}/${id}`);
    }
  }
  assert.equal(di.inicio, INICIO);
  const hoy = numeroDelDia(fechaLocal());
  assert.ok(di.dias.length >= hoy + 30, 'quedan retos para al menos un mes');
  for (const dia of di.dias.slice(Math.max(0, hoy - 2), hoy + 30)) {
    assert.equal(dia.length, RONDAS);
    for (const [c, a, b] of dia) assert.ok(existe.has(`${c}/${a}`) && existe.has(`${c}/${b}`), `reto con elemento inexistente ${c}/${a}/${b}`);
  }
});
