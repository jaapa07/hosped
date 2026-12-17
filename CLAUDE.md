**Versão atual 9.9. Comece por V9.9.md e QA-9.9.md. As notas seguintes são históricas.**

**Atualização 9.4. Leia V9.4.md antes das notas anteriores.**

**Versão atual 9.3. Leia [V9.3.md](V9.3.md) antes das notas históricas.**

**Versão 8.7. Leia primeiro [V8.7.md](V8.7.md). As notas abaixo são históricas.**

# CLAUDE.md — estado real do projeto HOSPEDEIRO
 
**Versão 8.1** — Comece por INICIO-CLAUDE.md. As instruções e notas abaixo são históricas.
 
**Atualização 8.0** — Leia V8.md e Hospedeiro-8.0-QA.md. Os registros abaixo descrevem versões anteriores.
 
**Versão 7.0** — Leia V7.md primeiro. As notas de versões anteriores abaixo são históricas.


Arquivo de continuidade entre sessões. Atualize ao fim de cada etapa. Descreve só o que existe de fato.

## O jogo
Beat 'em up 2.5D em pixel art. Você nocauteia inimigos e possui os corpos. As almas dos corpos anteriores
ficam com você (Corrente de Almas) e mudam o que você pode fazer.

## Tecnologia
- Canvas 2D puro, 896×504, sem dependências nem build. Arquivos: `index.html` + `game.js` (~3.900 linhas) + `assets/`.
- Para rodar: `python3 -m http.server 8765` na pasta e abrir `http://localhost:8765/index.html`.
- Save: `localStorage['hospedeiro_save_v1']`, mesclado com `DEFAULT_SAVE()` por `Object.assign`.
  Campos novos devem ter padrão em `DEFAULT_SAVE()`; saves antigos migram sozinhos. **Nunca renomeie IDs.**
- `loadAll()` carrega o essencial e bloqueia; `loadExtra()` carrega em segundo plano (especiais, dissolução, combos, equipamentos, materiais).
- Ganchos de teste: `window.__hosp` (game, scene, startStage, possess, spawnEnemy, damage, openInventory, addItem, gainXp, addMat…).
  Funções e constantes de topo do `game.js` também são globais (script clássico).
- `uiButtons` guarda `{x,y,w,h,cb,label}` de cada botão desenhado no quadro; os testes clicam por rótulo.

## Mapa do game.js (procure pelos marcadores)
- Dados: HEROES, MINIONS, REGIONS, MISSIONS, POWERS, CREATURES (E01–E24), BOSSES (B01–B08), CLIPS, TALENTS (T01–T40),
  depois o bloco do **Pacote 13** (`RARITY`, `GEAR_SETS`, `GEAR`, `MATERIALS`, `REGION_SET`, `xpNeed`).
- Lógica do Pacote 13: `gear()` (com cache `gearCache`; zere com `refreshPlayerGear()` ao mudar equipamento),
  `gearProc`, `lootFrom`, `gainXp`, `craftCost`, `upgradeCost`, logo antes de `// ---- talentos: helpers`.
- Interface do Pacote 13: `drawInventory`, `drawBag`, `drawForge`, `drawMats`, antes de `let resultView`.
- Ganchos de equipamento: `bodyMaxHp`, `furyMax`, `healPlayer`, velocidade em `updatePlayer`, bloco ofensivo e defensivo de
  `damage()`, `knockOut` (loot + XP), `openedChest`, quebra de caixas, `collect`, `drawPickup`, `finishStage`, `releasePower`.

## Estado por pacote
| Pacote | Estado |
|---|---|
| 01–12 | Integrados (v1–v4). |
| 13 Equipamentos | **Completo (v5–v5.2)**: 80 peças de conjunto + 24 armas avulsas, 7 raridades, bônus 2/4/8, 10 elementos, 6 traços, inventário, forja, +10, venda, desmontagem, 16 materiais, 20 consumíveis (cinto R/F), 12 cristais (engaste), 12 relíquias (3 espaços), loja, nível 1–50. |
| 16 Interface | **v5.3**: 3 espaços de save, exportar/importar (arquivo e código `HOSP1:`), controle de videogame, ajustes ampliados, tela de controles. Falta: molduras premium (arte). |
| 15 Clima/VFX | **v5.5**: 24 climas por código, clima por dimensão, dia e noite, 16 efeitos de combate (`clima.js`). |
| 14, 17–22 | Não iniciados no código. Arte depende de geração de imagem (ver PENDENCIAS.md). |

## Celular (v5.1)
- `resize()` ajusta `cv.width` à resolução do aparelho (até 2x, máx. 2560 px) e `renderScale`; o laço aplica
  `ctx.setTransform(renderScale…)`. Todo desenho continua em coordenadas 896×504. Não use `setTransform` em outro lugar.
- Toques são ouvidos na janela inteira; `hitButton()` dá margem extra a botões pequenos no toque.
- Pausa automática: `visibilitychange` e celular em pé (`portraitMQ`). Tela cheia: `enterFullscreen()`.

## Pacote 16 (v5.3): onde está
- Bloco logo após `let save = DEFAULT_SAVE();`: `prefs` (chave `hospedeiro_prefs`), `slotKey(n)` (espaço 1 = `hospedeiro_save_v1`,
  os outros `hospedeiro_save_v1_s2/_s3`), `cleanSave()` (só chaves de `DEFAULT_SAVE` com o tipo certo; use em toda leitura externa),
  `readSlot`, `loadSlot`, exportar/importar, `drawSlots`, `drawControls`, `pollPad`, foco por controle.
- Som: `applyAudio()` usa `prefs.music`, `prefs.sfx`, `prefs.mute`. `save.mute` ficou só para migração.
- `button(..., { gesture: true })`: no toque a ação roda no `touchend` (necessário para arquivo, compartilhar, copiar, tela cheia).
- `rumble(ms, força)` respeita `prefs.vib`. Tremor de tela respeita `prefs.shake`. Botões de toque escalam com `prefs.touchSize`.
- Campo novo de save: `playT`, `lastPlayed`. Campo novo de save precisa entrar em `DEFAULT_SAVE` (senão `cleanSave` descarta).

## Pulo duplo e Supremo (v5.4)
- Pulo duplo: `p.jumps` (1 no chão, 2 no ar), zerado no pouso em `updatePlayer`.
- Supremo: `SUP_HIT`, `SUP_END`, `SUP_R`, `SUP_MUL`, `supremeReady()`, `startSupreme()`, `updateSupreme()` antes de `useEco()`;
  estado do jogador `'supreme'`; ação `supreme` (KeyT, KeyG, botões 7/10/11 do controle, botão de toque). `damage(..., { unblockable })`.

## Pacote 15 (v5.5): onde está
- `clima.js`, carregado ANTES de `game.js` (só definições; nada no topo usa W, H, ctx, game ou prefs).
- `WX_REGION`: clima por dimensão (grade, sempre, opcoes, fase, e pontos do cenário em coordenadas da imagem 1536×504:
  quedas, mar, fogo, chão). `wxBgEach`/`wxBgWorld` tratam o cenário que alterna normal e espelhado.
- Ordem de desenho em `drawStage`: cenário → `wxDrawBack` → `vfxDraw(true)` (rastros) → personagens → partículas →
  `vfxDraw(false)` → `wxDrawFront` → (fim do tremor) `wxDrawGrade` (tinta do horário) → `wxDrawLights` → HUD.
- Reservas fixas `WXP` e `VFXP` (`pget`, `pstep`); nunca crie objetos por partícula. `wxCap()` define o teto.
- Hora: `save.dayT` (0–1), `DAY_CYCLE`, `dayPhase()`, `dayGrade()`. Preferências `prefs.wx` (0/1/2) e `prefs.day`.
- Efeitos de combate: `vfxHit`, `vfxShock`, `vfxExplosion`, `vfxHeal`, `vfxLevelUp`, `vfxTeleport`, `vfxAbsorb`, `vfxArmorBreak`;
  estados lidos de `f.frozen`, `f.burn`, `f.poison`, `f.shockT`, `game.dome`, `game.buffs.invul`.

## Talentos (v5.6)
- Pontos conquistados: `TALENT_SOURCES` (com `pts`), `talentEarned()`, `talentFree()`. `checkTalentEarn()` é chamado ao subir
  de nível, ganhar memória, libertar dimensão e aos 300 nocautes. `fixTalents()` roda no carregamento e em `loadSlot`.
- Campos de save: `talEarned` (último total avisado), `talentReset` (mostra o aviso de árvore reiniciada).

## Equipamentos v5.7
Leia V5.7.md. Os 104 ícones foram substituídos. Preserve os IDs e use calculateGear para comparar trocas.

## Repositório e entrega
- Repositório: github.com/jaapa07/hosped, branch `main`.
- Jogo no ar (GitHub Pages, público, atualiza a cada push na main): https://jaapa07.github.io/hosped/ Tag local de backup: `v4-backup` (72a17ef).
- Artefato privado no claude.ai (slug 62f473c0-298b-4820-985f-213ed0c95d10, versão 1797481950-a689), acesso só do dono.
- ZIPs de entrega: até 29 MB, nome `Hospedeiro-NN-Nome-01.zip`.

## Pacote 13 parte 2 (v5.2): onde está
- Dados: `TRAITS`, `AV_DEF` (armas avulsas entram em `GEAR` com `set: 'AV'`), `CONSUMABLES`, `CRYSTALS`, `RELICS`, logo após `INV_CAP`.
  Use `iconKey(G)`, `itemEl(G)` e `itemMat(G)` em vez de supor que toda peça tem conjunto.
- Lógica: `relic()`, `checkRelics()`, `useCons()`, `tickBuffs()`, `buffV()`, `lootMul()`, `lootExtra()`, antes de `// ---- talentos: helpers`.
- Interface: `drawItens()`, `cycleCrystal()`, `drawBeltHud()`; botões de cinto em `touchButtons()`.
- Save: `cons`, `crys`, `relics`, `relEq`, `belt`, `kos`, `gift13b`; peças guardam o cristal em `it.k`.

## Próxima tarefa
Etapa 5 (consciência das almas, afinidade, corrupção) e Etapa 8 (bestiário, conquistas, arena).
Pacote 14 (cenários) depende de arte.
