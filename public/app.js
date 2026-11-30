// app.js — interfaz de «Más o Menos».
import {
  CATS, ORDEN_CATS, RONDAS, acierta, actualizarEstadisticas, bandera, cuadros, elegirPar, elegirRival,
  fechaLocal, formatear, numeroDelDia, textoCompartir,
} from './juego.js';
import { IDIOMAS, cat, detectarIdioma, idiomaActual, locale, nombreCosa, nombrePais, ponerIdioma, t, traducirPagina } from './i18n.js';
import { esNativa, avisoDiario, permisoAvisos, compartirTexto, registrarSW, alPulsarAtras, cerrarDialogoAbierto } from './native.js';

const URL_JUEGO = 'https://danieltolosalopez-ops.github.io/MasOMenos/';
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sin espacio */ } };
const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;

ponerIdioma(detectarIdioma(leer('mom.idioma', null)));

const estado = {
  porCat: {},        // cat -> [{ id, v, iso, nombres }]
  diario: null,
  numero: 0,
  modo: null,        // 'diario' | 'infinito'
  tema: null,        // categoría del modo infinito ('mezcla' = todas)
  a: null, b: null, catActual: null,
  paso: 0, aciertos: [], usados: new Set(), contestado: false,
};

function toast(texto) {
  const el = $('#toast'); el.textContent = texto; el.classList.add('ver');
  clearTimeout(toast.h); toast.h = setTimeout(() => el.classList.remove('ver'), 2600);
}

// ── Datos ────────────────────────────────────────────────────────────────────
async function cargar() {
  try {
    const [items, diario] = await Promise.all([
      fetch('datos/items.json').then((r) => { if (!r.ok) throw new Error('sin datos'); return r.json(); }),
      fetch('datos/diario.json').then((r) => { if (!r.ok) throw new Error('sin datos'); return r.json(); }),
    ]);
    for (const [c, lista] of Object.entries(items.cats)) {
      if (!CATS[c]) continue;
      estado.porCat[c] = lista.map(([id, v, iso, nombres]) => (CATS[c].grupo === 'pais'
        ? { id, v, iso: [id], cat: c }
        : { id, v, iso: String(iso || '').split(',').filter(Boolean), nombres, cat: c }));
    }
    estado.diario = diario;
    estado.numero = numeroDelDia(fechaLocal(), diario.inicio);
  } catch {
    $('#cargando').textContent = t('sinDatos');
    return false;
  }
  $('#cargando').hidden = true;
  return true;
}

const nombre = (x) => (CATS[x.cat].grupo === 'pais' ? nombrePais(x.id) : nombreCosa(x.nombres));
const banderas = (x) => x.iso.map(bandera).join(' ');
const valor = (x) => formatear(x.v, CATS[x.cat].formato, locale());
function buscar(c, id) { return estado.porCat[c]?.find((x) => x.id === id) || null; }

function retoDeHoy() {
  const dias = estado.diario?.dias || [];
  if (!dias.length) return [];
  const dia = dias[(Math.max(1, estado.numero) - 1) % dias.length];
  return dia.map(([c, a, b]) => [buscar(c, a), buscar(c, b)]).filter(([a, b]) => a && b);
}

// ── Menú ─────────────────────────────────────────────────────────────────────
function pintarMenu() {
  traducirPagina();
  $('#enlace-privacidad').href = `privacy.html#${idiomaActual()}`;
  const partida = leer('mom.dia', null);
  const hecho = partida?.numero === estado.numero ? partida.aciertos : null;
  $('#diario-sub').textContent = `${t('retoN', { n: estado.numero })}${hecho?.length === RONDAS ? ` · ${t('jugado', { n: hecho.filter(Boolean).length })}` : ''}`;
  $('#btn-diario').textContent = hecho?.length === RONDAS ? t('verResultado') : t('jugar');
  const records = leer('mom.records', {});
  const temas = ['mezcla', ...ORDEN_CATS.filter((c) => estado.porCat[c]?.length)];
  $('#temas').innerHTML = temas.map((c) => {
    const etiqueta = c === 'mezcla' ? t('mezcla') : cat(c)[0];
    const emoji = c === 'mezcla' ? '🎲' : CATS[c].emoji;
    const rec = records[c] ? `<small>${esc(t('record', { n: records[c] }))}</small>` : '';
    return `<button type="button" role="listitem" class="tema${c === 'mezcla' ? ' mezcla' : ''}" data-tema="${c}"><span aria-hidden="true">${emoji}</span><span>${esc(etiqueta)}</span>${rec}</button>`;
  }).join('');
}

function mostrar(id) {
  for (const s of ['inicio', 'juego', 'final']) $(`#${s}`).hidden = s !== id;
  window.scrollTo(0, 0);
}

// ── Partida ──────────────────────────────────────────────────────────────────
function empezarDiario() {
  const reto = retoDeHoy();
  if (!reto.length) { toast(t('sinDatos')); return; }
  const guardada = leer('mom.dia', null);
  const aciertos = guardada?.numero === estado.numero ? guardada.aciertos : [];
  Object.assign(estado, { modo: 'diario', reto, aciertos: [...aciertos], paso: aciertos.length });
  if (estado.paso >= reto.length) { finalDiario(); return; }
  mostrar('juego');
  duelo();
}

function empezarInfinito(tema) {
  const rnd = Math.random;
  Object.assign(estado, { modo: 'infinito', tema, paso: 0, aciertos: [], usados: new Set() });
  const disponibles = ORDEN_CATS.filter((x) => estado.porCat[x]?.length);
  const c = tema === 'mezcla' ? disponibles[Math.floor(rnd() * disponibles.length)] : tema;
  const par = elegirPar(estado.porCat[c], 0, rnd, estado.usados);
  if (!par) { toast(t('sinDatos')); return; }
  [estado.a, estado.b] = par;
  estado.catActual = c;
  estado.usados.add(estado.a.id); estado.usados.add(estado.b.id);
  mostrar('juego');
  pintarDuelo();
}

function duelo() {
  [estado.a, estado.b] = estado.reto[estado.paso];
  estado.catActual = estado.a.cat;
  pintarDuelo();
}

function carta(x, oculta) {
  return `<div class="bandera" aria-hidden="true">${banderas(x)}</div>
    <h2 class="nombre">${esc(nombre(x))}</h2>
    ${oculta ? '' : `<p class="cifra">${esc(valor(x))}</p><p class="unidad">${esc(cat(x.cat)[1])}</p>`}`;
}

function pintarDuelo() {
  estado.contestado = false;
  const [nombreCat] = cat(estado.catActual);
  $('#pregunta').textContent = `${CATS[estado.catActual].emoji} ${nombreCat}: ${t('masOMenos')}`;
  $('#carta-a').innerHTML = carta(estado.a, false);
  const b = $('#carta-b');
  b.className = 'carta misterio entra';
  b.innerHTML = `${carta(estado.b, true)}
    <div class="respuestas">
      <button type="button" class="respuesta" data-r="mas"><span class="flecha" aria-hidden="true">▲</span>${esc(t('mas'))}</button>
      <button type="button" class="respuesta" data-r="menos"><span class="flecha" aria-hidden="true">▼</span>${esc(t('menos'))}</button>
    </div>`;
  pintarProgreso();
}

function pintarProgreso() {
  if (estado.modo === 'diario') {
    const viendo = estado.contestado ? estado.paso : estado.paso + 1; // tras contestar, sigue siendo el mismo duelo
    $('#progreso').textContent = t('ronda', { i: Math.min(viendo, RONDAS), n: RONDAS });
    $('#puntos').innerHTML = Array.from({ length: RONDAS }, (_, i) =>
      `<li class="${i < estado.aciertos.length ? (estado.aciertos[i] ? 'bien' : 'mal') : i === estado.paso ? 'ahora' : ''}"></li>`).join('');
  } else {
    $('#progreso').textContent = t('racha', { n: estado.paso });
    $('#puntos').innerHTML = '';
  }
}

/** La cifra rueda desde cero hasta su valor, como un contador. */
function rodar(el, x) {
  const fin = x.v, formato = CATS[x.cat].formato, loc = locale();
  if (sinMovimiento) { el.textContent = formatear(fin, formato, loc); return Promise.resolve(); }
  return new Promise((ok) => {
    const t0 = performance.now(), dur = 900;
    const paso = (ahora) => {
      const k = Math.min(1, (ahora - t0) / dur), e = 1 - (1 - k) ** 3;
      const v = k < 1 ? (formato === 'decimal' ? Math.round(fin * e * 10) / 10 : Math.round(fin * e)) : fin;
      el.textContent = formatear(v, formato, loc);
      if (k < 1) requestAnimationFrame(paso); else ok();
    };
    requestAnimationFrame(paso);
  });
}

async function responder(r) {
  if (estado.contestado) return;
  estado.contestado = true;
  const ok = acierta(estado.a, estado.b, r);
  const b = $('#carta-b');
  b.querySelector('.respuestas').remove();
  b.insertAdjacentHTML('beforeend', `<p class="cifra"></p><p class="unidad">${esc(cat(estado.b.cat)[1])}</p>`);
  await rodar(b.querySelector('.cifra'), estado.b);
  b.classList.add(ok ? 'bien' : 'mal');
  b.insertAdjacentHTML('beforeend', `<p class="veredicto ${ok ? 'bien' : 'mal'}">${ok ? '✓' : '✗'} ${esc(ok ? t('bien') : t('mal'))}</p>`);
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(ok ? 15 : [30, 40, 30]);

  if (estado.modo === 'diario') {
    estado.aciertos.push(ok);
    estado.paso += 1;
    guardar('mom.dia', { numero: estado.numero, aciertos: estado.aciertos });
    pintarProgreso();
    const ultimo = estado.paso >= estado.reto.length;
    b.insertAdjacentHTML('beforeend', `<button class="boton" type="button" data-accion="${ultimo ? 'final' : 'siguiente'}">${esc(ultimo ? t('verFinal') : t('siguiente'))}</button>`);
    if (ultimo) {
      const est = actualizarEstadisticas(leer('mom.est', {}), estado.numero, estado.aciertos);
      guardar('mom.est', est);
    }
  } else if (ok) {
    estado.paso += 1;
    pintarProgreso();
    b.insertAdjacentHTML('beforeend', `<button class="boton" type="button" data-accion="seguir">${esc(t('siguiente'))}</button>`);
  } else {
    b.insertAdjacentHTML('beforeend', `<button class="boton" type="button" data-accion="final">${esc(t('verFinal'))}</button>`);
  }
  b.querySelector('[data-accion]')?.focus();
}

function seguirInfinito() {
  // B pasa arriba y llega un rival nuevo, más difícil cuanto más larga es la racha.
  let c = estado.catActual, a = estado.b;
  if (estado.tema === 'mezcla') {
    const cats = ORDEN_CATS.filter((x) => estado.porCat[x]?.length);
    c = cats[Math.floor(Math.random() * cats.length)];
    if (c !== a.cat) {
      const par = elegirPar(estado.porCat[c], estado.paso, Math.random, estado.usados);
      if (par) { [estado.a, estado.b] = par; estado.catActual = c; estado.usados.add(par[0].id); estado.usados.add(par[1].id); pintarDuelo(); return; }
      c = a.cat;
    }
  }
  let rival = elegirRival(estado.porCat[c], a, estado.paso, Math.random, estado.usados);
  if (!rival) { estado.usados = new Set([a.id]); rival = elegirRival(estado.porCat[c], a, estado.paso, Math.random, estado.usados); }
  estado.a = a; estado.b = rival; estado.catActual = c;
  estado.usados.add(rival.id);
  pintarDuelo();
}

// ── Final ────────────────────────────────────────────────────────────────────
function cuentaAtras() {
  const ahora = new Date(), manana = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() + 1);
  const s = Math.max(0, Math.floor((manana - ahora) / 1000));
  const p2 = (n) => String(n).padStart(2, '0');
  return `${p2(Math.floor(s / 3600))}:${p2(Math.floor((s % 3600) / 60))}:${p2(s % 60)}`;
}

function finalDiario() {
  const n = estado.aciertos.filter(Boolean).length;
  const repaso = estado.reto.map(([a, b], i) => {
    const ok = estado.aciertos[i];
    return `<li><span>${ok ? '🟩' : '🟥'}</span><span>${esc(cat(a.cat)[0])}: ${esc(nombre(b))} <b>${esc(valor(b))}</b> · ${esc(nombre(a))} <b>${esc(valor(a))}</b></span></li>`;
  }).join('');
  $('#final').innerHTML = `
    <h2>${esc(t('resultado'))} · ${esc(t('retoN', { n: estado.numero }))}</h2>
    <p class="marcador">${n}<small>/${estado.aciertos.length}</small></p>
    <p class="cuadros" aria-label="${esc(t('puntos', { n, total: estado.aciertos.length }))}">${cuadros(estado.aciertos)}</p>
    <div class="acciones">
      <button class="boton grande" type="button" data-accion="compartir">${esc(t('compartir'))}</button>
      <button class="boton claro" type="button" data-accion="menu">${esc(t('menu'))}</button>
    </div>
    <p class="cuenta" id="cuenta">${esc(t('proximo', { t: cuentaAtras() }))}</p>
    <ul class="repaso">${repaso}</ul>`;
  mostrar('final');
  clearInterval(finalDiario.h);
  finalDiario.h = setInterval(() => { const el = $('#cuenta'); if (el) el.textContent = t('proximo', { t: cuentaAtras() }); else clearInterval(finalDiario.h); }, 1000);
}

function finalInfinito() {
  const records = leer('mom.records', {});
  const nuevo = estado.paso > (records[estado.tema] || 0);
  if (nuevo) { records[estado.tema] = estado.paso; guardar('mom.records', records); }
  const titulo = estado.tema === 'mezcla' ? t('mezcla') : cat(estado.tema)[0];
  $('#final').innerHTML = `
    <h2>${esc(t('infinito'))} · ${esc(titulo)}</h2>
    <p class="marcador">${estado.paso}</p>
    <p>${esc(nuevo && estado.paso > 0 ? t('nuevoRecord') : t('record', { n: records[estado.tema] || 0 }))}</p>
    <div class="acciones">
      <button class="boton grande" type="button" data-accion="otra">${esc(t('otraVez'))}</button>
      <button class="boton claro" type="button" data-accion="compartir-inf">${esc(t('compartir'))}</button>
      <button class="boton claro" type="button" data-accion="menu">${esc(t('menu'))}</button>
    </div>`;
  mostrar('final');
}

async function compartir(texto) {
  const r = await compartirTexto(texto, t('marca'));
  if (r === 'copiado') toast(t('copiado'));
}

// ── Estadísticas y ajustes ───────────────────────────────────────────────────
function pintarEstadisticas() {
  const e = { jugados: 0, puntos: 0, racha: 0, mejorRacha: 0, dist: Array(RONDAS + 1).fill(0), ...leer('mom.est', {}) };
  const max = Math.max(1, ...e.dist);
  const media = e.jugados ? (e.puntos / e.jugados).toLocaleString(locale(), { maximumFractionDigits: 1 }) : '–';
  const records = leer('mom.records', {});
  const filas = Object.entries(records).map(([c, n]) => `<li><span>${esc(c === 'mezcla' ? t('mezcla') : cat(c)[0])}</span><b>${n}</b></li>`).join('');
  $('#estadisticas').innerHTML = `
    <div class="cifras-est">
      <div><b>${e.jugados}</b><span>${esc(t('jugados'))}</span></div>
      <div><b>${media}</b><span>${esc(t('media'))}</span></div>
      <div><b>${e.racha}</b><span>${esc(t('rachaDias'))}</span></div>
      <div><b>${e.mejorRacha}</b><span>${esc(t('mejorRacha'))}</span></div>
    </div>
    <p class="nota">${esc(t('distribucion'))}</p>
    <ol class="barras">${e.dist.map((n, i) => `<li><span>${i}</span><i style="width:${Math.max(8, (n / max) * 100)}%">${n}</i></li>`).reverse().join('')}</ol>
    <p class="nota">${esc(t('records'))}</p>
    ${filas ? `<ul class="records">${filas}</ul>` : `<p class="nota">${esc(t('sinRecords'))}</p>`}`;
  $('#dlg-estadisticas').showModal();
}

function abrirAjustes() {
  const sel = $('#sel-idioma');
  sel.innerHTML = Object.entries(IDIOMAS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('');
  sel.value = idiomaActual();
  $('#fila-aviso').hidden = !esNativa;
  $('#aviso-diario').checked = !!leer('mom.aviso', false);
  $('#dlg-ajustes').showModal();
}

// ── Eventos ──────────────────────────────────────────────────────────────────
$('#btn-diario').addEventListener('click', empezarDiario);
$('#temas').addEventListener('click', (e) => { const b = e.target.closest('[data-tema]'); if (b) empezarInfinito(b.dataset.tema); });
$('#btn-estadisticas').addEventListener('click', pintarEstadisticas);
$('#btn-ajustes').addEventListener('click', abrirAjustes);
$('#btn-ayuda').addEventListener('click', () => $('#dlg-ayuda').showModal());
$('#btn-salir').addEventListener('click', () => { pintarMenu(); mostrar('inicio'); });
$('#carta-b').addEventListener('click', (e) => {
  const r = e.target.closest('[data-r]')?.dataset.r;
  if (r) { responder(r); return; }
  const accion = e.target.closest('[data-accion]')?.dataset.accion;
  if (accion === 'siguiente') duelo();
  else if (accion === 'seguir') seguirInfinito();
  else if (accion === 'final') (estado.modo === 'diario' ? finalDiario() : finalInfinito());
});
$('#final').addEventListener('click', (e) => {
  const accion = e.target.closest('[data-accion]')?.dataset.accion;
  if (accion === 'menu') { pintarMenu(); mostrar('inicio'); }
  else if (accion === 'otra') empezarInfinito(estado.tema);
  else if (accion === 'compartir') compartir(textoCompartir({ titulo: t('marca'), numero: estado.numero, aciertos: estado.aciertos, url: URL_JUEGO }));
  else if (accion === 'compartir-inf') {
    const tema = estado.tema === 'mezcla' ? t('mezcla') : cat(estado.tema)[0];
    compartir(`${t('marca')} · ${t('infinito')} (${tema}): ${t('racha', { n: estado.paso })} 🔥\n${URL_JUEGO}`);
  }
});
document.addEventListener('keydown', (e) => {
  if ($('#juego').hidden || document.querySelector('dialog[open]')) return;
  if (e.key === 'ArrowUp') $('[data-r="mas"]')?.click();
  else if (e.key === 'ArrowDown') $('[data-r="menos"]')?.click();
});
$('#sel-idioma').addEventListener('change', (e) => {
  ponerIdioma(e.target.value); guardar('mom.idioma', e.target.value);
  pintarMenu();
  if (!$('#juego').hidden) { const b = estado.contestado; pintarDuelo(); estado.contestado = b; }
});
$('#aviso-diario').addEventListener('change', async (e) => {
  const activar = e.target.checked;
  if (activar && (await permisoAvisos(true)) !== 'granted') { e.target.checked = false; return; }
  await avisoDiario({ id: 1, titulo: t('avisoTitulo'), texto: t('avisoTexto'), hora: 19, minuto: 0, activar });
  guardar('mom.aviso', activar);
});

alPulsarAtras(() => {
  if (cerrarDialogoAbierto()) return true;
  if (!$('#inicio').hidden) return false;
  pintarMenu(); mostrar('inicio');
  return true;
});

// ── Arranque ─────────────────────────────────────────────────────────────────
(async () => {
  traducirPagina();
  if (!(await cargar())) return;
  pintarMenu();
  if (!leer('mom.visto', false)) { $('#dlg-ayuda').showModal(); guardar('mom.visto', true); }
  registrarSW();
})();
