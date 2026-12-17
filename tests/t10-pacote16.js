// Pacote 16: espaços de save, exportar/importar, controle de videogame, ajustes
const { chromium } = require('playwright');
const out = process.env.SHOTS || '/tmp/';
const W8 = (pg, ms) => pg.waitForTimeout(ms);
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const ctx = await b.newContext({ viewport: { width: 896, height: 504 } });
  const pg = await ctx.newPage();
  pg.on('pageerror', e => errs.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  // save antigo (v1, sem preferências) com som desligado: deve migrar para o espaço 1
  await pg.addInitScript(() => {
    if (!sessionStorage.x) { sessionStorage.x = 1; localStorage.clear(); localStorage.setItem('hospedeiro_save_v1', JSON.stringify({ cleared: [0, 1, 6], known: [13, 2], coins: 777, mute: true, level: 7, gift13: true })); }
    // controle simulado
    window.__pad = { id: 'Controle de teste', connected: true, buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })), axes: [0, 0, 0, 0] };
    window.__padOn = false;
    navigator.getGamepads = () => window.__padOn ? [window.__pad] : [];
  });
  const load = async () => {
    await pg.waitForFunction(() => window.__hosp && __hosp.scene === 'title', null, { timeout: 30000 });
    await pg.waitForFunction(() => __hosp.extraLoaded, null, { timeout: 30000 });
    await W8(pg, 500);
  };
  await pg.goto('http://localhost:8765/index.html'); await load();
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FAIL') + ' ' + m);
  const click = async (lab, i = 0) => {
    const r = await pg.evaluate(([lab, i]) => { const l = uiButtons.filter(b => b.label && String(b.label).startsWith(lab)); const b = l[i]; return b ? [b.x + b.w / 2, b.y + b.h / 2] : null; }, [lab, i]);
    if (!r) { console.log('  (sem botão ' + lab + ')'); return false; }
    await pg.mouse.click(r[0], r[1]); await W8(pg, 150); return true;
  };
  let s = await pg.evaluate(() => ({ slot: prefs.slot, coins: save.coins, lvl: save.level, mute: prefs.mute, title: uiButtons.map(b => b.label) }));
  ok(s.slot === 1 && s.coins === 777 && s.lvl === 7, 'save antigo continua no espaço 1 ' + JSON.stringify([s.coins, s.lvl]));
  ok(s.mute === true, 'som desligado migrado para preferências');
  ok(s.title.some(l => l && l.startsWith('Entrar · Espaço 1')) && s.title.includes('Espaços'), 'título mostra espaço em uso');
  // espaços
  await click('Espaços');
  s = await pg.evaluate(() => ({ sc: scene, l: uiButtons.map(b => b.label) }));
  ok(s.sc === 'slots' && s.l.filter(l => l === 'Novo jogo').length === 2 && s.l.includes('Continuar'), 'tela de espaços: 1 em uso + 2 vazios');
  await pg.screenshot({ path: out + 'p16-espacos.png' });
  await click('Novo jogo', 0);
  s = await pg.evaluate(() => ({ slot: prefs.slot, coins: save.coins, cleared: save.cleared.length, k: localStorage.getItem('hospedeiro_save_v1_s2') != null, g: game }));
  ok(s.slot === 2 && s.coins !== 777 && s.k && s.g === null, 'novo jogo no espaço 2 ' + JSON.stringify(s));
  const old = await pg.evaluate(() => JSON.parse(localStorage.getItem('hospedeiro_save_v1')).coins);
  ok(old === 777, 'espaço 1 preservado');
  await pg.evaluate(() => { save.coins = 4321; persist(); loadSlot(1); });
  s = await pg.evaluate(() => [prefs.slot, save.coins, readSlot(2).coins]);
  ok(s[0] === 1 && s[1] === 777 && s[2] === 4321, 'troca de espaço ida e volta ' + JSON.stringify(s));
  // exportar / importar
  s = await pg.evaluate(() => {
    const code = exportCode(readSlot(1)), d = parseCode(code);
    const bad = [parseCode('lixo'), parseCode('HOSP1:@@@'), parseCode('HOSP1:' + btoa('{"x":1}'))];
    const evil = parseCode('HOSP1:' + btoa(JSON.stringify({ known: [1], coins: 'muito', __proto__: { hacked: 1 }, constructor: { prototype: { hacked: 1 } }, cleared: [0], level: 3 }).replace('"__proto__"', '"__proto__"')));
    const raw = '{"known":[1],"cleared":[0],"__proto__":{"hacked":1},"coins":"x","level":3}';
    const evil2 = parseCode('HOSP1:' + btoa(raw));
    return { code: code.slice(0, 6), coins: d && d.coins, bad: bad.map(x => x == null), e2: evil2 && { c: evil2.coins, l: evil2.level, h: ({}).hacked, own: Object.prototype.hasOwnProperty.call(evil2, 'hacked') } };
  });
  ok(s.code === 'HOSP1:' && s.coins === 777, 'código exportado e lido de volta');
  ok(s.bad.every(Boolean), 'códigos inválidos recusados ' + JSON.stringify(s.bad));
  ok(s.e2 && s.e2.c === 0 && s.e2.l === 3 && s.e2.h === undefined && !s.e2.own, 'campos estranhos e tipos errados descartados ' + JSON.stringify(s.e2));
  await pg.evaluate(() => { scene = 'slots'; slotsBack = 'title'; offerImport(3, exportCode(readSlot(1))); });
  await W8(pg, 150);
  s = await pg.evaluate(() => [readSlot(3) && readSlot(3).coins, prefs.slot, pendingImport]);
  ok(s[0] === 777 && s[2] === null, 'importar em espaço vazio grava direto ' + JSON.stringify(s));
  await pg.evaluate(() => { const d = readSlot(1); d.coins = 999; offerImport(3, exportCode(d)); });
  await W8(pg, 150);
  s = await pg.evaluate(() => readSlot(3).coins);
  await pg.screenshot({ path: out + 'p16-importar.png' });
  await click('Confirmar');
  const s3 = await pg.evaluate(() => readSlot(3).coins);
  ok(s === 777 && s3 === 999, 'substituir espaço ocupado pede confirmação ' + [s, s3]);
  // apagar com dupla confirmação
  await pg.evaluate(() => { scene = 'slots'; });
  await W8(pg, 100);
  await click('Apagar', 2);
  s = await pg.evaluate(() => readSlot(3) != null);
  await click('Confirmar');
  const s2 = await pg.evaluate(() => readSlot(3) == null);
  ok(s && s2, 'apagar pede confirmação antes');
  // ajustes
  await pg.evaluate(() => { scene = 'settings'; settingsBack = 'title'; });
  await W8(pg, 150);
  await click('Som: Desligado');
  await click('−', 0); await click('−', 0);
  await click('Tremor de tela'); await click('Tamanho'); await click('Opacidade');
  s = await pg.evaluate(() => ({ ...prefs }));
  ok(!s.mute && Math.abs(s.music - 0.6) < 1e-9 && s.shake === false && s.touchSize === 1.2 && s.touchAlpha === 0.9, 'ajustes alteram preferências ' + JSON.stringify(s));
  await pg.screenshot({ path: out + 'p16-ajustes.png' });
  s = await pg.evaluate(() => musicGain ? +musicGain.gain.value.toFixed(3) : 'sem áudio');
  ok(s === 'sem áudio' || Math.abs(s - 0.42 * 0.6) < 0.01, 'volume da música aplicado ' + s);
  await click('Controles');
  s = await pg.evaluate(() => scene);
  ok(s === 'controls', 'tela de controles abre');
  await pg.screenshot({ path: out + 'p16-controles.png' });
  // persistência após recarregar
  await pg.reload(); await load();
  s = await pg.evaluate(() => ({ p: prefs, c: save.coins }));
  ok(s.p.music === 0.6 && s.p.shake === false && s.p.slot === 1 && s.c === 777, 'preferências persistem após recarregar');
  // controle de videogame nos menus
  const padBtn = async (i, on) => pg.evaluate(([i, on]) => { __padOn = true; __pad.buttons[i].pressed = on; }, [i, on]);
  await pg.evaluate(() => { __padOn = true; });
  await W8(pg, 100);
  await pg.evaluate(() => { __pad.axes[0] = 1; }); await W8(pg, 80); await pg.evaluate(() => { __pad.axes[0] = 0; }); await W8(pg, 80);
  s = await pg.evaluate(() => [usingPad, focusedButton() && focusedButton().label]);
  ok(s[0] && s[1], 'controle move o foco no título ' + JSON.stringify(s));
  await pg.screenshot({ path: out + 'p16-foco.png' });
  // ir ao mapa e entrar na fase com A sobre "Entrar"
  await pg.evaluate(() => { padFocus = null; });
  await W8(pg, 60);
  await padBtn(0, true); await W8(pg, 80); await padBtn(0, false); await W8(pg, 300);
  s = await pg.evaluate(() => scene);
  ok(s === 'map', 'botão A ativa o botão focado (título → mapa) ' + s);
  await pg.evaluate(() => { startStage(selectedRegion, save.known[0]); });
  await W8(pg, 800);
  const x0 = await pg.evaluate(() => game.player.x);
  await pg.evaluate(() => { __pad.axes[0] = 1; }); await W8(pg, 600); await pg.evaluate(() => { __pad.axes[0] = 0; });
  const x1 = await pg.evaluate(() => game.player.x);
  ok(x1 > x0 + 20, `controle move o personagem (${Math.round(x0)} → ${Math.round(x1)})`);
  const a0 = await pg.evaluate(() => game.player.state);
  await padBtn(2, true); await W8(pg, 50);
  const a1 = await pg.evaluate(() => game.player.state);
  await padBtn(2, false); await W8(pg, 300);
  ok(a1 !== a0, 'botão X ataca ' + a0 + ' → ' + a1);
  await padBtn(9, true); await W8(pg, 80); await padBtn(9, false); await W8(pg, 150);
  s = await pg.evaluate(() => scene);
  ok(s === 'pause', 'Start pausa');
  await padBtn(9, true); await W8(pg, 80); await padBtn(9, false); await W8(pg, 150);
  s = await pg.evaluate(() => [scene, save.playT > 0]);
  ok(s[0] === 'stage' && s[1], 'Start volta ao jogo e tempo de jogo conta ' + JSON.stringify(s));
  ok(errs.length === 0, 'sem erros de página ' + errs.slice(0, 3).join(' | '));
  await b.close();
})();
