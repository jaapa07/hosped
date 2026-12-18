# CHANGELOG

## v9.9.5 — Curva de dificuldade por ilha
- Cada ilha tem sua própria força de inimigos (`DIFF99`), subindo na ordem da campanha. Antes ilhas do mesmo perigo
  destoavam (Distrito mais fácil que o Porto; degrau brusco no Reino Congelado). Detalhes e medições em MVP.md, seção 7.
- Novo teste: tests/mvp-campanha.js (campanha inteira com progresso) e tests/mvp-campanha-soma.js.

## v9.9.4 — MVP: primeira sessão mais curta e justa
- Avaliação completa em MVP.md (robôs sem invencibilidade e carregamento em 4G simulado).
- Primeira ilha: ao perder o corpo, espírito protegido por 2 s e "corpo à deriva" se não houver corpo caído (até 2x).
  Robô simples: 1/8 → 10/10 vitórias; robô atento: 4/8 → 9/10. Outras ilhas sem mudança.
- Carregamento: ~4,6 MB (Supremos, Limiar, talentos, chefes das outras ilhas) vão para depois do título.
  Título em 4G bom: 16,3 s → 12,6 s. Proteção contra imagem ainda não carregada.
- Primeiro acesso: tutorial em destaque no título; mapa do jogador novo com 6 botões (o resto aparece depois da primeira partida).
- Novos scripts: tests/mvp-robo.js e tests/mvp-carga.js.

## v9.9.3 — HUD sem sobreposições, clima no jogo, botões e controle personalizáveis
- HUD: nome do corpo não encosta mais em "Feras · Médio" (a largura era medida com a fonte errada); nomes longos encolhem.
- Nêmesis: a placa sobe acima da barra de vida e o rótulo "ELITE" não aparece mais por baixo dela.
- "DISFARÇADO" foi para a lista da direita (antes cobria o clima).
- Toque: botões ficam mais transparentes quando há um lutador atrás; o aviso "POSSUIR" não fica escondido atrás deles
  (vai para a esquerda com uma seta). Contador dos itens do cinto em uma etiqueta legível.
- Som ambiente de chuva e vento, gerado no navegador (sem arquivo), só dentro da fase e seguindo o volume de Efeitos.
- Clima no jogo: o vento leva o jogador ~5% no sentido do vento enquanto anda; a chuva faz a queimadura durar 1,8 s em vez de 3 s.
  O aviso do início da fase diz quando isso vale.
- Ajustes → Posicionar botões: arraste cada botão de toque; "Restaurar padrão" volta ao original (`prefs.touchPos`).
- Controles → Remapear controle: escolha a ação e aperte o botão; a ação que usava esse botão fica com o antigo
  (`prefs.padMap`). A tabela de Controles mostra os botões atuais.
- Equipamentos voltam a NÃO ser desenhados no corpo (`VISUAL_EQUIP=false`), a pedido do dono do projeto. t17 segue a chave.

## v9.9.2 — Chuva e noite menos escuras
- Chuva escurece bem menos o cenário: tempestade 0,42 → 0,20; chuva forte/nevasca 0,30 → 0,14; garoa 0,16 → 0,07
  (`wxDrawGrade` em clima.js).
- Noite mais clara: tinta azul mais leve e vinheta menor (`DAY_PHASES`, fase noite). Ainda dá para ver que é noite.
- Brilho médio medido no Porto: noite com tempestade 33 → 52, tarde com tempestade 82 → 97, noite seca 41 → 59.

## v9.9.1 — Base 9.9 + passo um pouco mais rápido
- Projeto atualizado para a entrega 9.9 (Jogo + Recursos). Novidades da 8.7 à 9.9 estão em V8.7.md, V9.3.md, V9.4.md,
  V9.9.md e QA-9.9.md.
- O jogador anda 8% mais rápido (`PLAYER_WALK = 1.08` em game.js). Inimigos, golpes, esquiva e pulo não mudaram.

## v8.6 — Menus organizados
- Todo menu secundário tem o mesmo botão de voltar, no mesmo lugar (canto superior direito), dizendo para onde vai:
  "← Início", "← Mapa", "← Ajustes", "← Pausa", "← Mochila".
- Esc (teclado) e B/Start (controle) fazem sempre o mesmo que esse botão, em todas as telas.
- Antes não voltavam com Esc: escolha de corpo e tela de resultado. Agora voltam ao mapa.
- O mapa ganhou "← Início" (antes não havia como voltar ao título pelo mapa).
- Diário e Mochila abertos pela pausa voltam para a pausa; a Fenda aberta pela Mochila volta para a Mochila.
- Linha de cima do mapa reorganizada: Santuário · Diário · Ressonâncias · Ajustes · ← Início.
- Textos de cabeçalho do Diário, Talentos e Mochila afastados do botão de voltar.

## v8.5 — Equipamentos só dão atributos
- Os equipamentos deixaram de aparecer no personagem: nada de elmo, armadura, luvas, botas, capa, arma, amuleto, anel
  nem asas do conjunto completo. Continuam dando todos os atributos, passivas, cristais, traços e bônus de conjunto
  (8 peças iguais seguem dando +10% de dano). Inventário, forja, ícones e mochila não mudaram.
- A aba Visuais do Santuário saiu (não havia mais o que mostrar); as outras quatro abas ficaram mais largas.
- Asas e aura da forma do Abismo e da humanidade (Fenda) continuam, porque não são equipamento.
- Para voltar a desenhar as peças, troque `VISUAL_EQUIP` para `true` no topo de game.js. O código de trajes (trajes.js,
  armor8, wear7, traje82) foi mantido.
- Testes: t17 confere que nada do equipamento é desenhado na fase e que os atributos continuam; qa8 e qa81 se adaptam
  à ausência da aba Visuais.

## v8.4 — Ajustes de equipamento por corpo (pacote Equipamentos-20)
- Mesclada a tabela `traje82` do pacote (com `capacete81` e `ajuste82`), mantendo as peças pintadas no corpo da v8.3.
- Armadura: centro e largura do peito próprios de cada um dos 20 corpos, com inclinação quando a cabeça vai à frente.
- Botas e luva: tamanho por corpo; a luva e o anel seguem o ponto da mão ajustado.
- Elmo: deslocamento lateral, avanço em corrida e ataque e largura por corpo. A base continua na testa (como na v8.3),
  porque a altura original do pacote cobria o rosto de vários corpos.
- Capa atrás do peito ajustado, com largura por corpo. Arma com escala por corpo, presa à mão no golpe e ao lado do
  peito parada. Anel de volta, pequeno, na mão.
- Elmo encontra a cabeça no próprio desenho de cada pose (topo e centro dos pixels perto do ponto de encaixe), porque
  em alguns corpos, como o Tigre, o ponto ficava acima e atrás da cabeça e o elmo flutuava.
- Provador do Santuário com margem maior em cima para chifres.
- Os 104 ícones do pacote são idênticos aos do projeto; nenhum foi trocado.

## v8.3 — Peças vestidas no corpo
- Elmo, armadura, luvas e botas deixaram de ser ícones colados sobre o personagem (a armadura caía na cintura, o elmo
  tapava o rosto e as botas pareciam figurinhas). Agora a arte de cada peça é recortada pela silhueta do próprio quadro
  do sprite e recebe a sombra do desenho original: a armadura veste o peito (do pescoço à cintura), cada bota usa uma
  metade do par no seu pé e a luva cobre a mão da frente. O elmo fica no alto da cabeça, com a base na testa.
- Funciona nos 20 corpos e nas 680 poses com encaixe (parado, corrida, ataques, combos, golpes e especiais), na fase e
  na prévia do Santuário → Visuais. Capa, arma, asas e amuleto continuam como antes (o amuleto ficou menor, no peito).
- Cada pose vestida é montada uma vez (cerca de 1 ms) e guardada; até 260 ficam na memória.
- Código novo em `trajes.js` (carregado antes de game.js). Teste `tests/t17-trajes.js` (8 verificações).

## v8.2 — QA de ponta a ponta e robustez
Feita sobre a 8.1 recebida. Nenhuma regra de jogo, ID, preço ou formato de save (HOSP1, chaves, 3 espaços) mudou.
- Um erro numa tela não trava mais o jogo. Antes, o laço de quadros parava e a tela congelava. Agora a fase vai para a
  pausa (a partida continua) e as outras telas voltam ao mapa, com o aviso "Algo falhou nesta tela. O progresso está salvo.".
- Os campos novos do save (`abyss` e `sanctuary`) são validados ao carregar ou importar: humanidade fica entre 0 e 100,
  nível do refúgio entre 1 e 5, contadores não negativos, mapas sempre como objeto, e um Nêmesis com corpo, ilha ou nível
  inválido é descartado. Antes, um código editado à mão ou corrompido (por exemplo, humanidade −50 ou rival numa ilha
  inexistente) derrubava o mapa, o Santuário e a Fenda. Nível de refúgio negativo deixava "Ampliar" com preço negativo.
- O aviso de estado ("Tempo lento/acelerado", "Treino 30 s", "Agarrado", "Especial roubado") saiu de cima do nome da
  fase e fica logo abaixo da faixa do título.
- No Santuário, "Nível 1" passou a "Refúgio nível 1", para não confundir com o nível do personagem.
- Nas arenas do Limiar o HUD não mostra mais um clima que não é desenhado ali.
- Novo teste `tests/t16-robustez.js` (9 verificações) e scripts de QA `q1-telas.js`, `q2-campanha.js` e `q3-saves.js`.
  Registros em `qa82/`. Relatório: `Hospedeiro-8.2-QA.md`.

## v5.6 — Pontos de talento conquistados
- Os 16 pontos de talento não vêm mais todos de uma vez. Agora são conquistados: 2 no início (dá para abrir um ramo e
  aprender o primeiro nó), +1 nos níveis 10, 20, 30 e 40, +1 por memória de chefe de região (8), +1 por libertar as 8
  dimensões e +1 aos 300 nocautes.
- Aviso "+1 PONTO DE TALENTO" na hora em que um ponto é conquistado.
- Tela de talentos mostra "Livres X · conquistados Y/16" e o painel "Como ganhar pontos" com o progresso de cada fonte.
- Saves antigos com mais pontos gastos do que conquistados voltam com a árvore vazia (uma vez, com aviso) para escolher de
  novo; nenhum outro progresso muda. Remover talentos continua devolvendo o ponto.

## v5.5 — Pacote 15 (clima, dia e noite, efeitos de combate)
Tudo desenhado por código, em `clima.js` (sem imagens novas).
- 24 climas: garoa, chuva forte, tempestade, relâmpagos (com trovão), neve, nevasca, neblina, fumaça, fogo, brasas, cinzas, folhas, pétalas, vento, poeira, bolhas, goteiras, ondas, cachoeiras, reflexos no chão molhado, almas errantes, vaga-lumes, meteoros e aurora.
- Clima próprio por dimensão, sorteado a cada entrada, com camadas que dependem da hora (aurora à noite no Reino Congelado, vaga-lumes no Santuário, neblina de manhã no porto). Cachoeiras, mar e braseiros já pintados nos cenários ganharam movimento.
- Ciclo de dia e noite: manhã, tarde, pôr do sol e noite, com transição suave. Um dia dura 8 minutos de fase e a hora fica salva. À noite a tela escurece nas bordas e há uma luz em volta do personagem; as luzes (fogo, almas, vaga-lumes) continuam brilhando. Cenários com luz própria pintada recebem menos tinta. Chuva fecha o céu.
- Mapa mostra a hora atual e o clima típico de cada dimensão; o HUD mostra hora e clima da fase.
- 16 efeitos de combate: faíscas de impacto, rastro de movimento, ondas de choque, explosões, congelamento, envenenamento, queimadura, eletricidade, escudo, cura, invulnerabilidade, absorção espiritual, teletransporte, quebra de guarda, acerto crítico e subida de nível.
- Veneno novo: inimigos do Laboratório Abandonado têm 20% de chance de envenenar (3 s, sem poder matar). Possuir outro corpo cura o veneno.
- Partículas em duas reservas fixas (900 de clima, 420 de combate) com objetos reaproveitados; teto de 640/400 no computador e 320/200 no celular.
- Ajustes: "Clima e efeitos" (Completo, Leve, Desligado) e "Dia e noite" (Ligado, Desligado).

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
