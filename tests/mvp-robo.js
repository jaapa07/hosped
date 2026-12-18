// Avaliação do MVP: primeira ilha jogada do zero por um robô, sem invencibilidade. Uso: node tests/mvp-robo.js simples|atento [partidas] [ilha]
const { chromium } = require('playwright');
const PERFIL = process.argv[2] || 'simples', RUNS = +(process.argv[3] || 5), ILHA = +(process.argv[4] || 6);
(async () => {
  const b = await chromium.launch(); const out = [];
  for (let run = 0; run < RUNS; run++) {
    const pg = await b.newPage({ viewport: { width: 896, height: 504 } }), err = [];
    pg.on('pageerror', e => err.push(e.message));
    await pg.goto('http://127.0.0.1:8765/index.html');
    await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title');
    const r = await pg.evaluate(async ({ PERFIL, ILHA }) => {
      const ev = { posses: [], perdas: [], zonas: [], fim: null };
      const _lose = loseBody; loseBody = function (d) { ev.perdas.push({ t: +game.t.toFixed(1), tipo: d ? 'apodreceu' : 'destruido', zona: game.zoneIdx }); return _lose.apply(this, arguments); };
      const _fin = finishStage; finishStage = function (w, why) { ev.fim = { t: +game.t.toFixed(1), venceu: !!w, motivo: why || '', espirito: !!game.spirit }; return _fin.apply(this, arguments); };
      startStage(ILHA, save.known[save.known.length - 1]);
      const near = (p, L) => L.reduce((a, e) => { const d = Math.hypot(e.x - p.x, (e.y - p.y) * 2); return !a || d < a.d ? { e, d } : a; }, null);
      let lastPos = 0, lastZone = -1, hit = 0;
      for (let s = 0; s < 60 * 900; s++) {
        if (scene !== 'stage' || !game || game.over) break;
        const g = game, p = g.player; for (const k in keys) keys[k] = false;
        if (g.possessed > lastPos) { ev.posses.push(+g.t.toFixed(1)); lastPos = g.possessed; }
        if (g.zoneIdx !== lastZone) { ev.zonas.push({ z: g.zoneIdx, t: +g.t.toFixed(1) }); lastZone = g.zoneIdx; }
        let tx = null, ty = null, act = null;
        const ko = g.enemies.filter(e => e.state === 'ko');
        const vivos = g.enemies.filter(e => e.alive && e.state !== 'ko');
        const trocar = PERFIL === 'atento' ? p.hp < p.maxHp * 0.7 : p.hp < p.maxHp * 0.45;
        if (g.spirit || (!g.portal && ko.length && trocar)) {
          const t = near(g.spirit || p, ko); if (t) { tx = t.e.x; ty = t.e.y; if (t.d < 50) act = 'possess'; }
          else if (g.spirit) { const th = near(g.spirit, vivos); if (th) { tx = g.spirit.x - Math.sign(th.e.x - g.spirit.x || 1) * 300; ty = g.spirit.y + (th.e.y > g.spirit.y ? -60 : 60); } } // foge
        } else if (g.portal) { tx = g.portal.x; ty = g.portal.y; }
        else {
          const t = near(p, vivos);
          if (t && (g.locked || t.d < 300)) {
            tx = t.e.x - Math.sign(t.e.x - p.x || 1) * 55; ty = t.e.y; if (t.d < 90) act = 'attack';
            if (PERFIL === 'atento' && t.d < 120 && t.e.state === 'attack' && t.e.t < 0.15) act = 'guard';
            if (PERFIL === 'atento' && vivos.length >= 3 && g.fury >= 50) act = 'special';
          } else tx = p.x + 200;
          if (!t && g.locked) { const k = near(p, ko); if (k) { tx = k.e.x; ty = k.e.y; } }
          if (supremeReady()) act = 'supreme';
          if (PERFIL === 'atento' && g.chain.length && g.ecoCd <= 0 && vivos.length >= 2) act = 'eco';
        }
        if (tx != null) { if (tx > p.x + 8) keys.right = true; else if (tx < p.x - 8) keys.left = true; }
        if (ty != null) { if (ty > p.y + 5) keys.down = true; else if (ty < p.y - 5) keys.up = true; }
        if (act === 'guard') keys.guard = true;
        else if (act && s % 6 === 0) { pressed[act] = true; if (act === 'attack') keys.right = keys.left = false; }
        updateStage(1 / 60); if (s % 60 === 0) drawStage();
        for (const k in pressed) pressed[k] = false;
        if (s % 3000 === 0) await new Promise(r => setTimeout(r, 0));
      }
      const g = game;
      return { ...ev, moedas: save.coins + (g ? g.coins : 0), nivel: save.level, tempo: g ? +g.t.toFixed(1) : null, venceu: save.cleared.includes(ILHA) };
    }, { PERFIL, ILHA });
    r.erros = err.length; out.push(r); console.log(JSON.stringify(r));
    await pg.close();
  }
  const v = out.filter(r => r.venceu).length, pm = out.filter(r => r.posses.length).map(r => r.posses[0]);
  console.log('RESUMO', PERFIL, JSON.stringify({ venceu: `${v}/${out.length}`, primeira_posse_s: pm.length ? +(pm.reduce((a, b) => a + b) / pm.length).toFixed(1) : null,
    morte_media_s: +(out.filter(r => !r.venceu && r.fim).reduce((a, r) => a + r.fim.t, 0) / Math.max(1, out.filter(r => !r.venceu && r.fim).length)).toFixed(1),
    perdas_apodreceu: out.reduce((a, r) => a + r.perdas.filter(x => x.tipo === 'apodreceu').length, 0), perdas_destruido: out.reduce((a, r) => a + r.perdas.filter(x => x.tipo === 'destruido').length, 0),
    zona_max: Math.max(...out.map(r => Math.max(...r.zonas.map(z => z.z)))), erros: out.reduce((a, r) => a + r.erros, 0) }));
  await b.close();
})();
