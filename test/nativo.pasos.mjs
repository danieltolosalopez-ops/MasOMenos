// Comportamiento de la app nativa: aviso diario, compartir y botón Atrás.
export default async ({ ir, js, clic, esperar }) => {
  const ok = (c, m) => { if (!c) throw new Error(m); };
  await ir(''); await js("localStorage.clear(); localStorage.setItem('mom.idioma', '\"es\"'); true"); await ir(''); await esperar(800);
  await js('window.__atras()'); await esperar(200);
  ok(!(await js("document.querySelector('#dlg-ayuda').open")), 'Atrás cierra la ayuda');
  await clic('#btn-ajustes');
  ok(!(await js("document.querySelector('#fila-aviso').hidden")), 'Aparece el aviso diario en la app');
  await clic('#aviso-diario'); await esperar(400);
  const a = await js("JSON.parse(localStorage.getItem('__avisos') || '[]')");
  ok(a.length === 1 && a[0].schedule?.on?.hour === 19, 'Aviso diario mal programado: ' + JSON.stringify(a));
  await js('window.__atras()'); await esperar(200);
  // Un duelo y Atrás vuelve al menú; Atrás en el menú sale
  await clic('#btn-diario'); await esperar(300);
  await clic('[data-r="mas"]'); await esperar(1200);
  await js('window.__atras()'); await esperar(200);
  ok(!(await js("document.querySelector('#inicio').hidden")), 'Atrás vuelve al menú');
  await js('window.__atras()'); await esperar(200);
  ok(await js("JSON.parse(localStorage.getItem('__llamadas')).some(l => l[1] === 'exitApp')"), 'Atrás en el menú sale de la app');
  // Terminar el reto y compartir con el plugin nativo
  await clic('#btn-diario'); await esperar(300);
  for (let i = 0; i < 9; i++) { await clic('[data-r="menos"]'); await esperar(1100); await clic('#carta-b [data-accion]'); await esperar(300); }
  await clic('[data-accion="compartir"]'); await esperar(400);
  ok(await js("JSON.parse(localStorage.getItem('__llamadas')).some(l => l[0] === 'Share')"), 'Compartir usa el plugin nativo');
};
