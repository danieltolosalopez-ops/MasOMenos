// Capturas para Google Play y App Store (las hace GitHub: Actions → Capturas de las tiendas). IDIOMA=es|en|…
const IDIOMA = process.env.IDIOMA || 'es';
export default async ({ ir, js, clic, esperar, captura }) => {
  await ir('');
  await js(`localStorage.clear(); localStorage.setItem('mom.idioma', ${JSON.stringify(JSON.stringify(IDIOMA))}); localStorage.setItem('mom.visto', 'true'); true`);
  await ir(''); await esperar(1200);
  await captura('01-menu');
  await clic('#btn-diario'); await esperar(600);
  await captura('02-duelo');
  await clic('[data-r="mas"]'); await esperar(1500);
  await captura('03-revelado');
  for (let i = 0; i < 10; i++) {
    const accion = await js("document.querySelector('#carta-b [data-accion]')?.dataset.accion || ''");
    await clic('#carta-b [data-accion]'); await esperar(400);
    if (accion === 'final') break;
    await clic(i % 3 ? '[data-r="mas"]' : '[data-r="menos"]'); await esperar(1300);
  }
  await captura('04-resultado');
};
