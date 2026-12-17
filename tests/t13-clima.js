// Pacote 15: clima, dia e noite, efeitos de combate
const { chromium } = require('playwright');
const out = process.env.SHOTS || '/tmp/';
const W8 = (pg, ms) => pg.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const pg = await b.newPage({ viewport: { width: 896, height: 504 } });
  pg.on('pageerror', e => errs.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  await pg.addInitScript(() => { if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.clear(); localStorage.setItem('hospedeiro_save_v1', JSON.stringify({ cleared: [0, 1, 2, 3, 4, 5, 6], known: [13, 2], coins: 500, gift13: true, gift13b: true, level: 3 })); } });
  await pg.goto('http://localhost:8765/index.html');
  await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded, null, { timeout: 30000 });
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  let s = await pg.evaluate(() => ({ reg: Object.keys(WX_REGION).length, dayT: save.dayT, pool: WXP.all.length + VFXP.all.length, prefs: [prefs.wx, prefs.day] }));
  ok(s.reg === 8 && s.dayT === 0.05 && s.pool === 1320 && s.prefs[0] === 2 && s.prefs[1] === true, 'clima das 8 dimensões, hora inicial, reservas fixas ' + JSON.stringify(s));
  // cada dimensão monta clima e rótulo, sem erro, nas 4 horas
  s = await pg.evaluate(async () => {
    const res = [];
    for (let r = 0; r < 8; r++) for (const t of [0.1, 0.35, 0.6, 0.85]) {
      save.dayT = t; startStage(r, 13);
      for (let i = 0; i < 20; i++) await new Promise(q => requestAnimationFrame(q));
      res.push([r, t, [...WX.layers].length, wxLabel(), WXP.live.length]);
    }
    return res;
  });
  ok(s.every(x => x[2] >= 1 && x[3].includes('·')), '8 dimensões × 4 horas com camadas e rótulo');
  ok(s.filter(x => x[0] === 3 && x[1] === 0.85).every(x => x[3].startsWith('☾ Noite')), 'rótulo da noite');
  const night3 = await pg.evaluate(() => { save.dayT = 0.85; startStage(3, 13); return [...WX.layers]; });
  ok(night3.includes('aurora') && night3.includes('reflexos'), 'Reino Congelado à noite tem aurora ' + night3.join(','));
  const night2 = await pg.evaluate(() => { save.dayT = 0.85; startStage(2, 13); return [...WX.layers]; });
  ok(night2.includes('vagalumes') && night2.includes('cachoeira'), 'Santuário à noite tem vaga-lumes e cachoeira');
  // todos os 24 tipos de clima pedidos têm desenho
  const all = ['chuva_leve', 'chuva_forte', 'tempestade', 'relampago', 'neve', 'nevasca', 'neblina', 'fumaca', 'fogo', 'brasa', 'cinzas', 'folhas', 'petalas', 'vento', 'poeira', 'bolhas', 'agua', 'ondas', 'cachoeira', 'reflexos', 'espiritos', 'vagalumes', 'meteoros', 'aurora'];
  const used = await pg.evaluate(() => { const u = new Set(); for (const d of Object.values(WX_REGION)) { d.sempre.forEach(l => u.add(l)); d.opcoes.forEach(o => o[1].forEach(l => u.add(l))); Object.values(d.fase).forEach(l => l.forEach(x => u.add(x))); } return [...u]; });
  ok(all.every(k => used.includes(k)), 'os 24 climas aparecem em alguma dimensão ' + all.filter(k => !used.includes(k)).join(','));
  // tempestade: partículas, relâmpago
  await pg.evaluate(() => { save.dayT = 0.85; startStage(1, 13); wxInit(game.region, ['reflexos', 'tempestade', 'relampago']); WX.nextBolt = 0.05; });
  await W8(pg, 400);
  s = await pg.evaluate(() => ({ n: WXP.live.filter(o => o.k === 'tempestade').length, bolt: WX.bolts > 0, cap: wxCap(WXP) }));
  ok(s.n > 100 && s.bolt, 'tempestade com chuva e relâmpago ' + JSON.stringify(s));
  await W8(pg, 200);
  await pg.screenshot({ path: out + 'p15-tempestade.png' });
  // limites: força todas as camadas ao mesmo tempo
  await pg.evaluate(() => wxInit(game.region, ['tempestade', 'nevasca', 'neve', 'folhas', 'petalas', 'cinzas', 'brasa', 'espiritos', 'vagalumes', 'bolhas', 'poeira', 'fumaca', 'vento', 'esporos']));
  await W8(pg, 600);
  s = await pg.evaluate(() => ({ live: WXP.live.length, cap: wxCap(WXP), free: WXP.free.length, all: WXP.all.length }));
  ok(s.live <= s.cap && s.live + s.free === s.all, 'teto de partículas respeitado e objetos reaproveitados ' + JSON.stringify(s));
  // modo leve e desligado
  await pg.evaluate(() => { prefs.wx = 1; wxInit(game.region, ['tempestade']); });
  await W8(pg, 300);
  const leve = await pg.evaluate(() => WXP.live.length);
  await pg.evaluate(() => { prefs.wx = 0; });
  await W8(pg, 100);
  const off = await pg.evaluate(() => WXP.live.length);
  await pg.evaluate(() => { prefs.wx = 2; savePrefs(); });
  ok(leve > 40 && leve <= 130 && off === 0, `modo leve (${leve}) e desligado (${off})`);
  // dia passa e muda de fase
  s = await pg.evaluate(async () => { save.dayT = 0.249; startStage(6, 13); const a = WX.phaseI; for (let i = 0; i < 90; i++) await new Promise(q => requestAnimationFrame(q)); return [a, WX.phaseI, +save.dayT.toFixed(4)]; });
  ok(s[0] === 0 && s[1] === 1 && s[2] > 0.25, 'o tempo passa e a fase muda de Manhã para Tarde ' + JSON.stringify(s));
  s = await pg.evaluate(async () => { prefs.day = false; const t0 = save.dayT; for (let i = 0; i < 30; i++) await new Promise(q => requestAnimationFrame(q)); const t1 = save.dayT; prefs.day = true; return t0 === t1; });
  ok(s, 'dia e noite desligado congela a hora');
  // efeitos de combate
  await pg.evaluate(() => { save.dayT = 0.3; startStage(6, 13); game.tip = null; });
  await W8(pg, 600);
  const setup = () => pg.evaluate(() => { const g = game, p = g.player; g.enemies.length = 0; for (let i = 0; i < 2; i++) { spawnEnemy('', 1); const e = g.enemies[g.enemies.length - 1]; e.provoked = true; e.x = p.x + 70 + i * 40; e.y = p.y; e.state = 'hurt'; e.stun = 30; e.maxHp = e.hp = 9999; e.enterTo = e.x; } });
  await setup();
  const vk = () => pg.evaluate(() => { const c = {}; for (const o of VFXP.live) c[o.k] = (c[o.k] || 0) + 1; return c; });
  await pg.evaluate(() => { const e = game.enemies[0]; damage(e, 10, game.player, {}); });
  s = await vk(); ok(s.spark >= 5 && s.flash >= 1, 'faíscas de impacto ' + JSON.stringify(s));
  await pg.evaluate(() => { const e = game.enemies[0]; e.invul = 0; save.relics = save.relics || []; const old = Math.random; Math.random = () => 0.001; damage(e, 10, game.player, {}); Math.random = old; });
  s = await vk(); ok(s.star >= 1, 'acerto crítico com estrela ' + JSON.stringify(s));
  await pg.evaluate(() => { const e = game.enemies[1]; e.invul = 0; damage(e, 10, game.player, { knockdown: true, heavy: true, kb: 300 }); });
  s = await vk(); ok(s.shock >= 1, 'onda de choque');
  await pg.evaluate(() => { save.cons.C11 = 1; save.belt[0] = 'C11'; });
  const bomb = await pg.evaluate(() => CONSUMABLES.find(c => c.ef === 'bomba'));
  await pg.evaluate((id) => { save.cons[id] = 2; save.belt[0] = id; game.consCd = 0; useCons(0); }, bomb.id);
  s = await vk(); ok(s.fire >= 5 && s.smoke >= 5, 'explosão da bomba ' + JSON.stringify({ fire: s.fire, smoke: s.smoke }));
  await pg.screenshot({ path: out + 'p15-explosao.png' });
  await W8(pg, 900);
  await setup();
  await pg.evaluate(() => { const e = game.enemies[0]; e.frozen = 2; e.burn = { t: 3, tick: 0.5, dmg: 1 }; e.shockT = 1; });
  await W8(pg, 300);
  // as faíscas elétricas surgem em rajadas: junta o máximo de 8 amostras para não depender de um único quadro
  s = {}; for (let i = 0; i < 8; i++) { const q = await vk(); for (const k in q) s[k] = Math.max(s[k] || 0, q[k]); await W8(pg, 60); }
  ok(s.shard >= 4 && s.fire >= 1 && s.bolt >= 1, 'congelado, queimando e eletrizado ' + JSON.stringify({ shard: s.shard, fire: s.fire, bolt: s.bolt }));
  await pg.screenshot({ path: out + 'p15-estados.png' });
  // veneno: tira vida mas não mata
  s = await pg.evaluate(async () => { const p = game.player; p.hp = 3; p.poison = { t: 1.2, tick: 0.01, dmg: 50 }; let min = 99; const g = game; for (let i = 0; i < 150; i++) { g.locked = false; g.t = 0; await new Promise(q => requestAnimationFrame(q)); min = Math.min(min, p.hp); } return [Math.round(min * 100) / 100, p.poison]; });
  ok(s[0] >= 1 && s[1] === null, 'veneno tira vida sem matar e acaba ' + JSON.stringify(s));
  const pois = await pg.evaluate(async () => { game.player.hp = game.player.maxHp; game.player.poison = { t: 1, tick: 0.5, dmg: 1 }; for (let i = 0; i < 15; i++) await new Promise(q => requestAnimationFrame(q)); const c = VFXP.live.filter(o => o.k === 'bubble').length; return c; });
  ok(pois >= 1, 'bolhas de veneno');
  await pg.evaluate(() => { game.dome = 30; game.buffs.invul = { t: 2, v: 1 }; healPlayer(5); });
  const healP = (await vk()).pillar;
  await W8(pg, 900);
  s = await vk(); s.pillar = healP; ok(s.pillar >= 1 && s.glyph >= 3 && s.hex >= 1, 'cura, escudo e invulnerável ' + JSON.stringify({ pillar: s.pillar, glyph: s.glyph, hex: s.hex }));
  await pg.screenshot({ path: out + 'p15-cura-escudo.png' });
  await pg.evaluate(() => { game.dome = 0; game.buffs.invul = null; delete game.buffs.invul; save.xp = xpNeed(save.level) - 1; gainXp(5); });
  s = await vk(); ok(s.pillar >= 1 && s.shock >= 2, 'subir de nível ' + JSON.stringify({ pillar: s.pillar, shock: s.shock }));
  await pg.screenshot({ path: out + 'p15-nivel.png' });
  await W8(pg, 1200);
  await setup();
  await pg.evaluate(() => { const e = game.enemies[0]; e.hp = 1; damage(e, 50, game.player, {}); });
  s = await vk(); ok(s.soul >= 3, 'absorção espiritual no nocaute ' + s.soul);
  await pg.evaluate(() => { const e = game.enemies[0]; game.possessTarget = e; possess(e); });
  s = await vk(); ok(s.pillar >= 1 && s.mote >= 5, 'teletransporte na possessão');
  await pg.evaluate(() => { vfxArmorBreak(game.player.x + 60, game.player.y); game.player.state = 'dodge'; game.player.t = 0; game.player.dodgeDir = { x: 1, y: 0 }; });
  await W8(pg, 120);
  s = await vk(); ok(s.shard >= 5 && s.trail >= 1, 'quebra de armadura e rastro de movimento ' + JSON.stringify({ shard: s.shard, trail: s.trail }));
  s = await pg.evaluate(() => VFXP.live.length <= wxCap(VFXP) && VFXP.live.length + VFXP.free.length === VFXP.all.length);
  ok(s, 'reserva de efeitos de combate respeitada');
  // hora salva
  s = await pg.evaluate(() => { save.dayT = 0.61; persist(); return JSON.parse(localStorage.getItem(slotKey(prefs.slot))).dayT; });
  ok(s === 0.61, 'hora do dia fica no save');
  // ajustes
  await pg.evaluate(() => { scene = 'settings'; settingsBack = 'title'; });
  await W8(pg, 150);
  const lab = await pg.evaluate(() => uiButtons.map(b => b.label).filter(Boolean));
  ok(lab.some(l => l.startsWith('Clima e efeitos: Completo')) && lab.some(l => l.startsWith('Dia e noite: Ligado')), 'ajustes de clima e de dia e noite');
  await pg.screenshot({ path: out + 'p15-ajustes.png' });
  await pg.evaluate(() => goMap());
  await W8(pg, 200);
  await pg.screenshot({ path: out + 'p15-mapa.png' });
  ok(errs.length === 0, 'sem erros ' + errs.slice(0, 3).join(' | '));
  await b.close();
})();
