// Recorrido completo en la web: reto del día, modo infinito, idioma y estadísticas.
export default async ({ ir, js, clic, esperar, captura }) => {
  const ok = (c, m) => { if (!c) throw new Error(m); };
  await ir(''); await js("localStorage.clear(); localStorage.setItem('mom.idioma', '\"es\"'); true"); await ir(''); await esperar(900);
  ok(await js("document.querySelector('#dlg-ayuda').open"), 'La primera vez se ve la ayuda');
  await captura('00-ayuda');
  await js("document.querySelector('#dlg-ayuda').close(); true");
  ok(/Reto n\.º \d+/.test(await js("document.querySelector('#diario-sub').textContent")), 'Número del reto');
  ok((await js("document.querySelectorAll('#temas .tema').length")) >= 9, 'Temas del modo infinito');
  await captura('01-menu');

  // Reto del día: 10 duelos
  await clic('#btn-diario'); await esperar(400);
  for (let i = 0; i < 10; i++) {
    ok(await js("!!document.querySelector('[data-r=\"mas\"]')"), `Duelo ${i + 1}: faltan los botones`);
    const nombres = await js("[...document.querySelectorAll('.nombre')].map(n => n.textContent)");
    ok(nombres.length === 2 && nombres.every((n) => n && n !== '?'), `Duelo ${i + 1}: nombres raros ${nombres}`);
    if (i === 0) await captura('02-duelo');
    await clic(i % 2 ? '[data-r="menos"]' : '[data-r="mas"]'); await esperar(1300);
    const cifra = await js("document.querySelector('#carta-b .cifra').textContent");
    ok(cifra && cifra !== '—', `Duelo ${i + 1}: no se revela la cifra`);
    if (i === 0) await captura('03-revelado');
    await clic('#carta-b [data-accion]'); await esperar(400);
  }
  ok(!(await js("document.querySelector('#final').hidden")), 'Pantalla final');
  const marcador = await js("document.querySelector('.marcador').textContent");
  ok(/^\d+\/10$/.test(marcador), 'Marcador ' + marcador);
  ok((await js("document.querySelectorAll('.repaso li').length")) === 10, 'Repaso de los 10 duelos');
  // Ni el nombre más largo de los datos (un lago con 45 letras seguidas en francés) puede salirse de la pantalla
  ok(await js(`(() => { const ul = document.querySelector('.repaso'), li = ul.firstElementChild.cloneNode(true);
    li.lastElementChild.textContent = 'Superficie du lac : Chargoggagoggmanchauggagoggchaubunagungamaugg 5,8 · Lac de Zoug 38,3';
    ul.append(li); const cabe = li.scrollWidth <= ul.clientWidth && li.lastElementChild.scrollWidth <= li.lastElementChild.clientWidth; li.remove(); return cabe; })()`), 'Un nombre muy largo se sale del repaso');
  await captura('04-final');
  // Al volver, el reto aparece como hecho y conserva el resultado
  await ir('?otra=1'); await esperar(900);
  ok(/Ver resultado/.test(await js("document.querySelector('#btn-diario').textContent")), 'Reto marcado como hecho');

  // Modo infinito hasta fallar (respondiendo siempre "Más")
  await js("document.querySelector('[data-tema=\"montana\"]').click(); true"); await esperar(400);
  let racha = 0;
  for (let i = 0; i < 40; i++) {
    await clic('[data-r="mas"]'); await esperar(1200);
    const siguiente = await js("document.querySelector('#carta-b [data-accion]').dataset.accion");
    if (siguiente === 'final') break;
    racha++;
    await clic('#carta-b [data-accion]'); await esperar(300);
  }
  await clic('#carta-b [data-accion]'); await esperar(300);
  ok(Number(await js("document.querySelector('.marcador').textContent")) === racha, 'Racha final correcta');

  // Cambio de idioma
  await clic('[data-accion="menu"]');
  await clic('#btn-ajustes');
  await js("const s = document.querySelector('#sel-idioma'); s.value = 'en'; s.dispatchEvent(new Event('change')); true"); await esperar(300);
  await js("document.querySelector('#dlg-ajustes').close(); true");
  ok(await js("document.querySelector('.marca').textContent") === 'More or Less', 'Marca en inglés');
  ok(/Challenge #\d+/.test(await js("document.querySelector('#diario-sub').textContent")), 'Menú en inglés');
  await clic('#btn-estadisticas');
  ok(/Played/.test(await js("document.querySelector('#estadisticas').textContent")), 'Estadísticas en inglés');
  await captura('05-estadisticas-en');
};
