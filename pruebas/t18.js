// Tareas agrupadas por finca (sin colarse otra finca en medio) y numeradas 1º, 2º... dentro de cada finca.
const run = require('./shot.js');
const ok = (c, t) => { console.log((c ? '  ✓ ' : '  ✗ ') + t); if (!c) process.exitCode = 1; };
(async () => {
  process.env.FECHA = '2026-11-17T09:00:00';
  await run(async p => {
    const col = p.locator('[data-hoy="true"]');
    const fincas = await col.locator('[data-tarea-id]').evaluateAll(l => l.map(x => x.dataset.finca));
    const vistas = []; fincas.forEach(f => { if (vistas[vistas.length - 1] !== f) vistas.push(f); });
    ok(fincas.length > 3, `hoy hay ${fincas.length} tareas`);
    ok(new Set(vistas).size === vistas.length, `cada finca sale en un solo bloque (${vistas.length} bloques)`);
    const grupos = await col.locator('[data-grupo]').evaluateAll(l => l.map(g => [...g.querySelectorAll('[data-numero]')].map(n => n.textContent)));
    ok(grupos.every(n => n.length === 0 || n.every((x, i) => x === (i + 1) + 'º')), 'los números van 1º, 2º, 3º… en cada finca: ' + JSON.stringify(grupos));
    ok((await col.locator('[data-grupo]').evaluateAll(l => l.filter(g => g.querySelectorAll('[data-tarea-id]').length === 1 && g.querySelector('[data-numero]')).length)) === 0, 'una finca con una sola tarea no lleva número');
    await p.screenshot({ path: 'g_pizarra.png' });
  });
  await run(async p => {
    await p.screenshot({ path: 'g_espejo.png', fullPage: true });
  }, { ruta: '/espejo/' });
})();
