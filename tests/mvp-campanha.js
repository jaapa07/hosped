// Curva de dificuldade: campanha inteira na ordem do jogo, levando progresso; até 3 tentativas por ilha.
const { chromium } = require('playwright');
const PERFIL = process.argv[2] || 'atento', RUNS = +(process.argv[3] || 3), PORT = process.argv[4] || '8765';
(async () => {
  const b = await chromium.launch(); const tab = {};
  for (let run = 0; run < RUNS; run++) {
    const pg = await b.newPage({ viewport: { width: 896, height: 504 } }), err = [];
    pg.on('pageerror', e => err.push(e.message));
    await pg.goto('http://127.0.0.1:' + PORT + '/index.html');
    await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title');
    const rows = await pg.evaluate(async ({ PERFIL }) => {
      const upkeep = () => { // jogador médio: aprende talentos livres e veste a melhor peça de cada encaixe
        for (let k = 0; k < 40; k++) { const t = TALENTS.find(t => talentState(t.id) === 'livre'); if (!t || !learnTalent(t.id)) break; }
        for (const sl of SLOTS) { let best = null, bs = -1; for (const it of save.inv) { const G = GEAR_BY_ID[it.id]; if (!G || G.slot !== sl || G.lvl > save.level) continue; const sc = G.lvl * 10 + Object.values(G.stats || {}).reduce((a, v) => a + (+v || 0), 0); if (sc > bs) { bs = sc; best = it; } } if (best) save.equip[sl] = best.u; }
        gearCache = null; if (typeof refreshPlayerGear === 'function') try { refreshPlayerGear(); } catch (e) {}
      };
      const play = async (ILHA) => {
        const ev = { posses: [], perdas: [], zonas: [], fim: null };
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
        const g = game; const hpPct = g && g.player ? Math.round(100 * g.player.hp / g.player.maxHp) : 0;
        return { venceu: save.cleared.includes(ILHA), tempo: g ? +g.t.toFixed(0) : 0, perdas: ev.perdas.length, hp: hpPct };
      };
      const _lose = loseBody; let perdasRun = 0; loseBody = function () { perdasRun++; return _lose.apply(this, arguments); };
      const out = [];
      for (let n = 0; n < 8; n++) {
        const order = [...REGIONS].sort((a, b) => (a.tier - b.tier) || (a.i - b.i));
        const target = order.find(x => isUnlocked(x) && !save.cleared.includes(x.i)); if (!target) break;
        let tent = 0, r = null;
        while (tent < 3) { tent++; upkeep(); r = await play(target.i); game = null; scene = 'map'; if (r.venceu) break; }
        out.push({ ilha: target.nome, tier: target.tier, tentativas: tent, venceu: r.venceu, tempo: r.tempo, perdas: r.perdas, hp: r.hp, nivel: save.level });
        if (!r.venceu) break;
      }
      return out;
    }, { PERFIL });
    for (const r of rows) { const t = tab[r.ilha] = tab[r.ilha] || { tier: r.tier, chegou: 0, venceu: 0, tent: 0, tempo: 0, hp: 0, perdas: 0, nivel: 0 }; t.chegou++; t.tent += r.tentativas; t.perdas += r.perdas; if (r.venceu) { t.venceu++; t.tempo += r.tempo; t.hp += r.hp; t.nivel += r.nivel; } }
    console.log('run', run, rows.map(r => `${r.ilha.split(' ')[0]}:${r.venceu ? 'V' : 'D'}${r.tentativas}`).join(' '), 'erros', err.length);
    await pg.close();
  }
  console.log('TAB ' + JSON.stringify(tab));
  console.log('ILHA | tier | chegou | venceu | tentativas/ilha | tempo médio (vitória) | vida final % | nível');
  for (const [n, t] of Object.entries(tab)) console.log([n, t.tier, t.chegou, t.venceu, (t.tent / t.chegou).toFixed(1), t.venceu ? Math.round(t.tempo / t.venceu) + 's' : '-', t.venceu ? Math.round(t.hp / t.venceu) : '-', t.venceu ? (t.nivel / t.venceu).toFixed(1) : '-'].join(' | '));
  await b.close();
})();
