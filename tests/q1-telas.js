// QA próprio: varre todas as telas, mede botões e textos, tira capturas. Uso: node q1-telas.js [porta]
const { chromium, devices } = require('playwright');
const PORT = process.argv[2] || '8765', OUT = process.env.SHOTS || '/tmp/';
const SCREENS = [
  ['titulo', `scene='title'`],
  ["legado","scene='records'"],["lendas","open8(5)"],["jornadas","open7(6)"],
  ['espacos', `drawSlots&&(scene='slots')`],
  ['ajustes', `scene='settings'`],
  ['controles', `scene='controls'`],
  ['mapa', `goMap()`],
  ['santuario0', `open8(0)`], ['santuario1', `open8(1)`], ['santuario2', `open8(2)`], ['santuario3', `open8(3)`],
  ...[0, 1, 2, 3, 4, 5].map(i => ['fenda' + i, `open7(${i})`]),
  ['mochila', `openInventory('map');invTab='mochila'`], ['forja', `openInventory('map');invTab='forja'`],
  ['materiais', `openInventory('map');invTab='materiais'`], ['itens', `openInventory('map');invTab='itens'`],
  ['talentos', `openTalents('map')`], ['diario', `openDiary('map')`], ['livro', `scene='book'`],
  ['selecao', `selectedRegion=2;scene='select'`],
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ['fase' + i, `startStage(${i},13);game.player.invul=99`]),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ['limiar' + i, `startStage(${i},13,'limiar${i}');game.player.invul=99`]),
  ['treino', `startStage(0,13,'treino')`],
  ['pausa', `startStage(1,13);scene='pause'`], ['pausaAjuda', `startStage(1,13);scene='pause';pauseHelp=true`],
  ['vitoria', `startStage(1,13);finishStage(true)`], ['derrota', `startStage(1,13);finishStage(false)`],
];
(async () => {
  const b = await chromium.launch();
  const report = { problemas: [], erros: [] };
  for (const prof of ['pc', 'toque']) {
    const ctxo = prof === 'pc' ? { viewport: { width: 896, height: 504 } } : { ...devices['Pixel 7 landscape'] };
    const c = await b.newContext(ctxo), pg = await c.newPage();
    pg.on('pageerror', e => report.erros.push(prof + ': ' + e.message));
    pg.on('console', m => { if (m.type() === 'error') report.erros.push(prof + ' console: ' + m.text()); });
    await pg.goto(`http://127.0.0.1:${PORT}/index.html`);
    await pg.waitForFunction(() => window.__hosp && __hosp.extraLoaded && __hosp.scene === 'title', null, { timeout: 30000 });
    // save de meio de jogo, com nomes longos e muitos itens
    await pg.evaluate(() => {
      save.known = [13, 14, 15, 16, 17, 18, 19, 20]; save.former = [14, 15, 16]; save.cleared = [0, 1, 2]; save.level = 24; save.coins = 9876;
      save.memorias = save.memorias.length ? save.memorias : []; for (let j = 1; j <= 8; j++) { const it = addItem('S03-' + j, true); save.equip[SLOTS[j - 1]] = it.u; }
      for (let i = 0; i < 30; i++) addItem(GEAR[(i*7) % GEAR.length].id, true);
      gearCache = null; persist();
      // registra textos desenhados fora da área lógica
      const ft = CanvasRenderingContext2D.prototype.fillText;
      window.__outText = [];
      CanvasRenderingContext2D.prototype.fillText = function (s, x, y, ...r) {
        if (this.canvas.id && s && String(s).trim()) {
          const w = this.measureText(s).width, al = this.textAlign;
          const x0 = al === 'center' ? x - w / 2 : (al === 'right' || al === 'end') ? x - w : x;
          const m = this.getTransform(), sc = m.a || 1;
          const X0 = (m.e + x0 * sc) / renderScale, X1 = X0 + w * sc / renderScale;
          if (X0 < -2 || X1 > 898) window.__outText.push([scene, String(s).slice(0, 50), Math.round(X0), Math.round(X1)]);
        }
        return ft.call(this, s, x, y, ...r);
      };
    }).catch(e => report.erros.push(prof + ' setup: ' + e.message));
    for (const [nome, code] of SCREENS) {
      try {
        await pg.evaluate(code => { window.__outText = []; game = null; (0, eval)(code); }, code);
      } catch (e) { report.problemas.push(`${prof}/${nome}: falhou ao abrir (${e.message.split('\n')[0]})`); continue; }
      await pg.waitForTimeout(nome.startsWith('fase') || nome.startsWith('limiar') ? 700 : 260);
      const info = await pg.evaluate(() => ({ scene, btn: uiButtons.map(o => ({ l: (o.label || '').slice(0, 30), x: o.x, y: o.y, w: o.w, h: o.h })), out: window.__outText.slice(0, 12) }));
      await pg.screenshot({ path: `${OUT}${prof}-${nome}.png` });
      const B = info.btn, W = 896, H = 504;
      for (const o of B) {
        if (o.x < -1 || o.y < -1 || o.x + o.w > W + 1 || o.y + o.h > H + 1) report.problemas.push(`${prof}/${nome}: botão fora da tela "${o.l}" ${o.x},${o.y} ${o.w}x${o.h}`);
        if (prof === 'toque' && (o.h < 26 || o.w < 26) && o.l) report.problemas.push(`${prof}/${nome}: alvo de toque pequeno "${o.l}" ${o.w}x${o.h}`);
      }
      for (let i = 0; i < B.length; i++) for (let j = i + 1; j < B.length; j++) {
        const a = B[i], c2 = B[j];
        const ix = Math.min(a.x + a.w, c2.x + c2.w) - Math.max(a.x, c2.x), iy = Math.min(a.y + a.h, c2.y + c2.h) - Math.max(a.y, c2.y);
        if (ix > 2 && iy > 2 && ix * iy > 0.15 * Math.min(a.w * a.h, c2.w * c2.h) && prof === 'pc')
          report.problemas.push(`${nome}: botões sobrepostos "${a.l}" × "${c2.l}"`);
      }
      if (prof === 'pc') for (const t of info.out) report.problemas.push(`${nome}: texto sai da tela "${t[1]}" (${t[2]}..${t[3]})`);
    }
    await c.close();
  }
  await b.close();
  const uniq = [...new Set(report.problemas)];
  console.log(uniq.join('\n') || 'sem problemas de layout');
  console.log('ERROS', JSON.stringify([...new Set(report.erros)], null, 1));
})();
