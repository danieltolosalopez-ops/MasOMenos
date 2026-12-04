// Pruebas del generador de datos (sin conexión): node --test test/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { conservarFijos } from '../scripts/datos.mjs';
import { INICIO } from '../public/juego.js';

test('los retos fijos conservan sus elementos aunque falten en los datos nuevos', () => {
  const e = (id, v) => [id, v, 'XX', { es: id, en: id }];
  // Hoy es el reto 1: son fijos los días 1 a 16. El día 17 ya se puede rehacer.
  const dias = Array.from({ length: 30 }, () => [['edificio', 'Q2', 'Q6']]);
  dias[0] = [['edificio', 'Q1', 'Q2']];
  dias[15] = [['edificio', 'Q3', 'Q6']];
  dias[16] = [['edificio', 'Q5', 'Q2']];
  const anterior = { inicio: INICIO, dias };
  const previos = { cats: { edificio: [e('Q1', 100), e('Q2', 200), e('Q3', 300), e('Q5', 500), e('Q6', 600)] } };
  const cats = { edificio: [e('Q2', 210), e('Q6', 600)] };

  const conservados = conservarFijos(cats, previos, anterior, 1);
  assert.deepEqual([...conservados].sort(), ['edificio/Q1', 'edificio/Q3']);
  assert.deepEqual(cats.edificio.map((x) => x[0]).sort(), ['Q1', 'Q2', 'Q3', 'Q6']);
  assert.equal(cats.edificio.find((x) => x[0] === 'Q2')[1], 210, 'los datos nuevos no se pisan');

  // Con otra fecha de inicio no se conserva nada.
  const otros = { edificio: [e('Q2', 210)] };
  assert.equal(conservarFijos(otros, previos, { inicio: '2000-01-01', dias }, 1).size, 0);
  assert.equal(otros.edificio.length, 1);
});
