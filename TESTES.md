# TESTES

Todos os testes são automatizados com Playwright (Chromium sem interface) contra `python3 -m http.server 8765`.
**Nenhum teste foi feito em celular, tablet ou outro dispositivo físico.**

## Como rodar
```
python3 -m http.server 8765 &
SHOTS=/tmp/ node tests/t7-equipamentos.js
```

## v8.2 — QA de ponta a ponta
Relatório completo em `Hospedeiro-8.2-QA.md` e registros em `qa82/`.
- Herdados: t7 21/21, t8 26 (13 por aparelho), t9 17/17, t10 24/24, t11 2/2, t12 11/11, t13 27/27, t14 14/14, t15 OK, qa81, qa8 e stress8 OK.
- Novos: `t16-robustez.js` 9/9. `q1-telas.js`: 46 telas × 2 perfis, sem erros. `q2-campanha.js`: 8/8 ilhas só com entradas (corpo
  invulnerável). `q3-saves.js`: código da v5.6 abre e códigos com campos estragados não quebram.
- Nenhum teste em aparelho ou controle físico.

## v5 (17/12/2026)
| Teste | O que cobre | Resultado |
|---|---|---|
| t7-equipamentos | 80 peças e 80 ícones carregados, 16 materiais, migração de save v4 sem perda, presente inicial, equipar, bloqueio por nível, aprimorar +3, venda com confirmação, desmontar, forja (e bloqueio do S10), voltar ao mapa, XP em combate, drops e coleta, inventário pela pausa, persistência após recarregar | 21/21 OK, sem erros de página |
| t5 (v4) | chefes, talentos, missões | sem erros |
| t6 (v4) | criaturas das 8 regiões, clipes de combo | sem erros |
| t2, t3 (antigos) | fluxo de fases, chefe, missões, defesa | sem erros |

## v5.6 — Pontos de talento conquistados
`tests/t14-talentos.js`: 14/14 OK, sem erros. Jogo novo com 2 pontos; abrir ramo e primeiro nó gastam os 2; nível 10,
memórias, 8 dimensões e 300 nocautes dão pontos; teto de 16; botão do mapa; painel "Como ganhar pontos"; save antigo com
pontos demais volta com a árvore vazia e aviso (resto do progresso intacto); save que já conquistou o bastante não muda.
Regressões: t7 21/21, t9 17/17, t10 24/24, t12 11/11, t13 27/27.

## v5.5 — Pacote 15
`tests/t13-clima.js`: 27/27 OK, sem erros. Cobre:
- 8 dimensões × 4 horas com camadas e rótulo; aurora e vaga-lumes à noite; os 24 climas usados em alguma dimensão;
- tempestade com relâmpago; teto de partículas com todas as camadas juntas e objetos reaproveitados; modos Leve e Desligado;
- passagem do tempo (Manhã → Tarde) e hora congelada com o ciclo desligado; hora salva no save;
- faíscas, crítico, onda de choque, explosão da bomba, congelado/queimando/eletrizado, veneno que não mata, bolhas,
  cura, escudo, invulnerável, subida de nível, absorção no nocaute, teletransporte na possessão, quebra de guarda, rastro;
- botões de ajuste.
Custo medido no Chromium do computador (sem celular): 0,6 ms por quadro com tempestade à noite, 1,9 ms com todas as camadas,
0,1 ms desligado. Regressões: t7 21/21, t8 13/13 por aparelho, t9 17/17, t10 24/24, t11 OK, t12 11/11.

## v5.4 — Pulo duplo e Golpe Supremo
`tests/t12-pulo-supremo.js`: 11/11 OK, sem erros. Pulo simples (64 px) e duplo (122 px), sem terceiro pulo, contador zera ao pousar;
Supremo bloqueado sem fúria cheia, gasta a fúria, deixa invulnerável, acerta os 3 inimigos em volta (35 de dano cada, contra 7 do
especial Rugido do Tigre), tecla T, botão SUPREMO no toque (Pixel 7 emulado). Regressões: t7 21/21, t8 13/13 por aparelho, t9 17/17, t10 24/24.

## v5.3 — Pacote 16
`tests/t10-pacote16.js`: 24/24 OK, sem erros. Cobre:
- save v1 antigo migrado para o Espaço 1, com o som desligado levado às preferências; título com o espaço em uso;
- tela de espaços; novo jogo no Espaço 2 sem tocar no 1; troca de espaço ida e volta;
- exportar e ler o código; códigos inválidos recusados; campos estranhos (`__proto__`) e tipos errados descartados;
- importar em espaço vazio; substituir espaço ocupado com confirmação; apagar com dupla confirmação;
- ajustes (som, volume da música aplicado ao áudio, tremor, tamanho e opacidade do toque); tela de controles; preferências após recarregar;
- controle simulado (`navigator.getGamepads` falso): foco nos menus, A ativa o botão, analógico move o personagem, X ataca, Start pausa e volta, tempo de jogo conta.

`tests/t11-toque16.js` (Pixel 7 emulado): "Colar código" só roda ao soltar o dedo, botões grandes cabem na tela.
Regressões: t7 21/21, t8 13/13 em cada aparelho emulado, t9 17/17.
**Nenhum controle físico foi usado**: o controle é simulado no navegador. Vibração e folha de compartilhar não foram verificadas em aparelho real.

## v5.2 — Pacote 13 parte 2
`tests/t9-itens.js`: 17/17 OK, sem erros. Cobre dados e 68 ícones, presente e cinto, relíquias retroativas, arma avulsa com traço,
engaste e troca de cristal, loja, segundo espaço de relíquia no nível 10, forja de avulsa, Bateria Viva, poção pela tecla R,
bomba, Óleo de Lâmina (+25%), saque de chefe, coleta de cristais, botões de cinto no toque, persistência.
Regressões: t7 21/21, t8 13/13 em cada aparelho emulado, t5 e t6 sem erros.

## v5.1 — celular (emulação)
`tests/t8-celular.js` emula iPhone 13 e Pixel 7 na horizontal no Chromium e usa eventos de toque reais (multitoque via protocolo do navegador).
13/13 verificações OK em cada aparelho, sem erros: resolução nativa, navegação só por toque, toque perto da borda de botão pequeno,
analógico começando na faixa preta, soco junto com o analógico, nada preso ao soltar, teto de partículas, pausa ao sair do app,
continuar por toque, tela cheia no primeiro toque, pausa com o celular em pé, resolução correta ao girar de volta.
Regressões de computador (t6, t7) continuam passando.
**Emulação não é um aparelho real:** o Safari do iPhone não permite tela cheia em páginas (só pelo atalho na tela inicial), e
desempenho, som e toque reais não foram medidos.

## Verificação visual
Capturas do inventário (mochila, detalhe com comparação, forja, materiais), drops em fase e HUD revisadas a olho.
Corrigido: rótulo da aba Mochila ficava sob a seta.

## Não testado
- Dispositivos físicos e toque.
- Desempenho em máquinas fracas.
- Navegadores além do Chromium.
