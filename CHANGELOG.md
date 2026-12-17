# CHANGELOG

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
