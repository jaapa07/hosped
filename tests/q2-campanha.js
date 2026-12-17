// QA próprio: campanha das 8 ilhas jogada só por entradas (teclas), do save novo ao final.
// INVUL=1 deixa o corpo invulnerável (testa o fluxo); INVUL=0 mede até onde um robô simples chega.
const { chromium } = require('playwright');
const PORT = process.argv[2] || '8765', INVUL = process.env.INVUL !== '0';
(async () => {
  const b = await chromium.launch(), pg = await b.newPage({ viewport: { width: 896, height: 504 } }), err = [];
  pg.on('pageerror', e => err.push(e.message));
  await pg.goto(`http://127.0.0.1:${PORT}/index.html`);
  await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title');
  await pg.evaluate(() => {
    window.__bot = function (steps, invul) {
      const near = (p, L) => L.reduce((a, e) => { const d = Math.hypot(e.x - p.x, (e.y - p.y) * 2); return !a || d < a.d ? { e, d } : a; }, null);
      for (let s = 0; s < steps; s++) {
        if (scene !== 'stage' || !game || game.over) return scene;
        const g = game, p = g.player; for (const k in keys) keys[k] = false;
        if (invul) { p.invul = 9; if (p.hp < p.maxHp * .5) p.hp = p.maxHp; }
        let tx = null, ty = null, act = null;
        const ko = g.enemies.filter(e => e.state === 'ko');
        if (g.spirit || (!g.portal && ko.length && p.hp < p.maxHp * .45)) {
          const t = near(p, g.enemies.filter(e => e.state === 'ko'));
          if (t) { tx = t.e.x; ty = t.e.y; if (t.d < 50) act = 'possess'; }
        } else if (g.portal) { tx = g.portal.x; ty = g.portal.y; }
        else {
          const t = near(p, g.enemies.filter(e => e.alive && e.state !== 'ko'));
          if (t && (g.locked || t.d < 300)) { tx = t.e.x - Math.sign(t.e.x - p.x || 1) * 55; ty = t.e.y; if (t.d < 90) act = 'attack'; }
          else tx = p.x + 200;
          if (!t && g.locked) { const k = near(p, g.enemies.filter(e => e.state === 'ko')); if (k) { tx = k.e.x; ty = k.e.y; } }
          if (g.t % 3 < .02 && typeof supremeReady === 'function' && supremeReady()) act = 'supreme';
        }
        if (tx != null) { if (tx > p.x + 8) keys.right = true; else if (tx < p.x - 8) keys.left = true; }
        if (ty != null) { if (ty > p.y + 5) keys.down = true; else if (ty < p.y - 5) keys.up = true; }
        if (act && s % 6 === 0) { pressed[act] = true; if (act === 'attack') { keys.right = keys.left = false; } }
        updateStage(1 / 60); if (s % 30 === 0 && scene === 'stage') drawStage();
        for (const k in pressed) pressed[k] = false;
      }
      return scene;
    };
  });
  const rows = [];
  for (let i = 0; i < 8; i++) {
    const r = await pg.evaluate(async ({ i, invul }) => {
      const reg = REGIONS ? REGIONS.find(x => x.ord === i) || REGIONS[i] : null;
      const order = [...REGIONS].sort((a, b) => (a.tier - b.tier) || (a.i - b.i));
      const target = order.find(x => isUnlocked(x) && !save.cleared.includes(x.i));
      if (!target) return { erro: 'nenhuma ilha liberada', cleared: save.cleared.slice() };
      startStage(target.i, save.known[save.known.length - 1]);
      const t0 = performance.now(); let sc;
      for (let k = 0; k < 60 && (sc = __bot(1000, invul)) === 'stage'; k++) await new Promise(r => setTimeout(r, 0));
      const g = game;
      return { ilha: target.nome, cena: sc, venceu: save.cleared.includes(target.i), tempoFase: g ? Math.round(g.t) : null,
        posses: g ? g.possessed : null, memorias: save.memorias.length, nivel: save.level, moedas: save.coins,
        pontosTalento: talentEarned(), hp: g && Math.round(g.player.hp), ms: Math.round(performance.now() - t0) };
    }, { i, invul: INVUL });
    rows.push(r); console.log(JSON.stringify(r));
    if (!r.venceu) break;
    await pg.evaluate(() => { game = null; goMap(); });
  }
  const end = await pg.evaluate(() => ({ cleared: save.cleared.length, fim: Object.keys(save.abyss?.ends || {}), scene, lastWin: !!save.lastWin }));
  console.log('FIM', JSON.stringify(end), 'ERROS', JSON.stringify(err));
  await b.close();
})();
