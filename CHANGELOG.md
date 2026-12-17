# CHANGELOG

## v5.4 — Pulo duplo e Golpe Supremo
- Pulo duplo: aperte pulo de novo no ar para um segundo impulso (anel de vento). Sobe cerca do dobro do pulo simples. Volta ao pousar.
- Golpe Supremo (tecla T ou G; controle RT, L3 ou R3; botão SUPREMO no toque): exige fúria cheia e gasta toda ela. Meio segundo de carga invulnerável, depois explosão em área (raio 250) com 3,2× o dano base do corpo, derrubando todos em volta. Não pode ser bloqueado por inimigos de guarda. Funciona com qualquer corpo, inclusive os que têm poder próprio.
- HUD: barra fina de fúria para o Supremo em todos os corpos e aviso "SUPREMO PRONTO" piscando; botão de toque brilha quando pronto.
- Tela de controles e dica de teclas atualizadas. RT do controle deixou de ser defesa (agora é Supremo; defesa fica no RB).

## v5.3 — Pacote 16 (interface e controles)
- 3 espaços de save, cada um com resumo: nível, regiões, memórias, almas, moedas, peças, relíquias, tempo de jogo e última vez jogada. Botão "Espaços" no título; o título mostra o espaço em uso.
- O save antigo continua no Espaço 1, sem perda.
- Exportar e importar progresso: arquivo .txt (no celular, pela folha de compartilhar) e código de texto (`HOSP1:…`, copiado ao exportar; "Colar código" para importar). Código inválido é recusado; só campos conhecidos e com o tipo certo entram no save. Substituir um espaço ocupado pede confirmação; apagar também.
- Controle de videogame (padrão Xbox/PlayStation): analógico ou direcional move, X soco, A pulo, Y especial, B possuir, RB/RT defesa, LB eco, LT/Select cinto, Start pausa. Nos menus, o direcional escolhe o botão (com destaque), A confirma e B volta. Vibração do controle ao levar dano, possuir e perder um corpo.
- Ajustes ampliados: volume separado de música e efeitos, vibração, tremor de tela, tamanho (P/M/G) e opacidade dos botões de toque, tela cheia, acesso aos espaços de save e nova tela de controles.
- Preferências guardadas à parte do progresso (valem para todos os espaços do aparelho).
- No toque, exportar, importar arquivo, colar código e tela cheia rodam ao soltar o dedo, exigência dos navegadores para abrir arquivo, compartilhar e copiar.
- "Apagar progresso" saiu dos Ajustes e virou "Apagar" em cada espaço.

## v5.2 — Pacote 13, parte 2
- 24 armas avulsas (adaga, machado, foice, martelo, lança, espada) com 6 traços: Executor, Berserker, Vampiro, Colosso, Tempestade e Colheita. Caem de inimigos e chefes e podem ser forjadas (aba "Armas avulsas" da forja, liberadas por nível).
- 20 consumíveis: cura, regeneração, energia, escudo, invulnerabilidade, bomba, granada de gelo, recarga, ímã, fortuna e bônus temporários de dano, defesa, velocidade e crítico. Cinto com 2 espaços (teclas R e F; no celular, 2 botões abaixo do HUD). Efeitos ativos aparecem no HUD.
- 12 cristais de engaste: 7 de atributo e 5 de elemento. Um engaste por peça; trocar devolve o cristal antigo; vender ou desmontar a peça também devolve.
- 12 relíquias com passivas globais, até 3 equipadas (espaços nos níveis 1, 10 e 25). Liberadas por chefes de região, nível 20, oito regiões, 300 nocautes e oito memórias. Saves antigos recebem as relíquias que já conquistaram.
- Loja na nova aba "Itens" do inventário: consumíveis e cristais (cristais a partir do nível 8).
- Saques: baús e chefes deixam cristais e consumíveis; elites deixam cristais.
- Presente único: 3 Poções Pequenas e 2 Maçãs, já no cinto.
- 68 ícones novos (24 armas desenhadas por código, provisórias; 44 itens recoloridos do atlas do Pacote 03).
- Abas do inventário e da forja sem seta sobre o texto.

## v5.1 — Celular
- Tela desenhada na resolução real do aparelho (até 2x): texto e HUD nítidos em vez de esticados.
- Toques valem na página inteira: o analógico pode começar nas faixas pretas ao lado do jogo.
- Botões pequenos aceitam toque até ~20 px fora da borda (o mais próximo vence); na fase, 8 px para não roubar o analógico.
- Tela cheia e trava na horizontal no primeiro toque (Android); botão "Tela cheia" em Ajustes onde o navegador permite.
- Pausa automática ao trocar de app, receber ligação ou virar o celular em pé; som suspenso em segundo plano; progresso salvo ao sair.
- Controles soltos ao perder o foco (nada fica "preso" apertado).
- Som liberado também no fim do toque (exigência do iOS).
- Bloqueio de zoom por pinça, toque duplo, menu de toque longo e rolagem elástica.
- Teto de partículas: 350 no celular, 700 no computador.
- Manifesto e ícones para "Adicionar à tela inicial": abre em tela cheia e na horizontal.

## v5 — Auditoria + Pacote 13 (núcleo)
### Auditoria (Etapa 1)
- Ícones de talento T01–T40 reconvertidos: o redimensionamento deixava franja magenta. Agora usa alfa pré-multiplicado e zera pixels com alfa < 20.
- 270 sprites webp verificados; nenhum outro com franja. O magenta no retrato 10 faz parte da arte.
- Achados registrados em PENDENCIAS.md (partículas sem limite, folhas do Pacote 11 sem uso, padrões de chefe genéricos).
- Backup: tag local `v4-backup`.
### Pacote 13
- 80 peças em 10 conjuntos × 8 encaixes (arma, elmo, armadura, luvas, botas, capa, anel, amuleto), cada uma com ID, nome, descrição, história, ícone, raridade, atributos, nível mínimo, preço, fonte, chance de drop, passiva, sinergia e bônus 2/4/8.
- 7 raridades com cor e moldura; a Primordial tem moldura animada.
- 10 elementos com efeito em combate: impacto, elétrico, fogo (queimadura), gelo, sombra, água, sangue, máquina (escudo), alma, primordial.
- Sinergia: +8% quando a facção do corpo possuído combina com o conjunto.
- Nível 1–50 com XP de inimigos, chefes, vitórias e poderes liberados.
- Inventário (120 espaços): equipar, remover, comparar, filtros (peça, raridade, favoritos), ordenação, favoritar, aprimorar até +10, vender e desmontar com confirmação dupla e bloqueio para favoritos e equipados.
- Forja com catálogo 10×8 e receitas; conjuntos liberados por região, S09 após um chefe, S10 após 4 memórias.
- 16 materiais; drops de inimigos, baús, caixas e chefes.
- Acesso pelo mapa (botão Inventário) e pela pausa. HUD mostra o nível.
- Presente inicial único por save: Chave Inglesa Torta e Botinas de Graxa.
- `uiButtons` passa a guardar o rótulo do botão (usado pelos testes).

## v4 — Pacotes 09–12
Chefes B01–B08, criaturas E01–E24, combos, talentos T01–T40.

## v1–v3 — Pacotes 01–08
Base, combate, mundo, áudio, desintegração, especiais, almas, menus.
