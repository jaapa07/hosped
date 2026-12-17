# Hospedeiro 8.2 · Relatório de QA de ponta a ponta

**Parecer: versão candidata para teste com jogadores.** Todas as verificações automatizadas passaram, na 8.1 recebida e na 8.2.
Ainda falta o que só pessoas e aparelhos reais validam: celular físico (Safari e Chrome Android), controle físico, som, equilíbrio da dificuldade e da economia.
**Nenhum teste foi feito em celular, tablet ou controle físico.**

Ambiente: Chromium sem interface (Playwright), servidor HTTP local, com a pasta Jogo + Recursos mesclada.

## 1. Bateria herdada da 8.1, executada de novo

| Suíte | 8.1 recebida | 8.2 |
|---|---|---|
| t7-equipamentos | 21 OK | 21 OK |
| t8-celular (iPhone 13 e Pixel 7 emulados) | 26 OK | 26 OK |
| t9-itens | 17 OK | 17 OK |
| t10-pacote16 | 24 OK | 24 OK |
| t11-toque16 | 2 OK | 2 OK |
| t12-pulo-supremo | 11 OK | 11 OK |
| t13-clima | 27 OK | 27 OK |
| t14-talentos | 14 OK | 14 OK |
| t15-fenda | 1 OK (agrupada) | 1 OK |
| qa81.py, qa8.py, stress8.py | OK | OK |
| perf8.py (campanha e Floresta, computador e toque) | 60,0 FPS, p95 16,7–16,8 ms, 0 quadros acima de 50 ms | não repetido (sem mudança no laço de desenho além do try/catch) |

## 2. QA novo desta rodada

| Script | O que faz | Resultado |
|---|---|---|
| q1-telas.js | Abre 46 telas em 2 perfis (computador 896×504 e Pixel 7 com toque): título, espaços, ajustes, controles, mapa, 4 abas do Santuário, 6 da Fenda, 4 do inventário, talentos, diário, livro, seleção, 8 fases, 8 arenas do Limiar, treino, pausa (resumo e ajuda), vitória e derrota. Mede botões fora da tela ou sobrepostos, textos que saem da tela e alvos de toque pequenos. Tira capturas. | 0 erros de página. Nenhum botão ou texto fora da tela. Alvos de toque com 22–24 px de altura na mochila e na forja (ver pendências). |
| q2-campanha.js | Joga as 8 ilhas em sequência só com entradas do jogador (andar, socar, Supremo, possuir, entrar no portal), a partir de um save novo. | Com o corpo invulnerável: 8/8 ilhas, 8 memórias, nível 18, 12 pontos de talento, final "Pacto dos vivos", 0 erros. Sem invulnerabilidade, o robô (que não defende nem esquiva) perde na 1ª ilha entre 68 e 100 s. Isso não mede a dificuldade para uma pessoa. |
| q3-saves.js | Exporta um código HOSP1 na v5.6 e lê na 8.x. Importa 3 códigos com os campos novos estragados e abre mapa, Santuário, Fenda, fase e Limiar. | 8.1: o código da v5.6 abre. **Defeito:** um código com humanidade negativa ou rival em ilha inexistente derrubava 3 telas e congelava o jogo. 8.2: corrigido, tudo abre. |
| t16-robustez.js | Fixa as correções da 8.2 (9 verificações). | 9/9 OK. |
| Revisão visual | Capturas de todas as telas conferidas a olho. | 3 detalhes de interface corrigidos (abaixo). |

## 3. Defeitos encontrados e corrigidos na 8.2

| Gravidade | Defeito | Correção |
|---|---|---|
| Alta | Qualquer exceção numa tela parava o `requestAnimationFrame`: o jogo congelava sem aviso. | `try/catch` no laço de quadros. A fase vai para a pausa e as outras telas voltam ao mapa, com aviso na tela. |
| Média | `save.abyss` e `save.sanctuary` vindos de um código importado não eram validados. Humanidade −50 quebrava o nome da forma, rival com `claim` inválido quebrava o mapa, e nível de refúgio negativo dava preço negativo. | Validação em `soul7()` e `home8()`: limites, tipos e descarte de Nêmesis inválido. |
| Baixa | "Tempo lento/acelerado" e "Treino 30 s" ficavam sobre o nome da fase durante a faixa de entrada. | Aviso movido para logo abaixo da faixa. |
| Baixa | "Nível 1" no Santuário parecia o nível do personagem (24 no HUD). | "Refúgio nível 1". |
| Baixa | No Limiar, o HUD mostrava um clima (ex.: "Chuva forte") que não é desenhado nessas arenas. | Rótulo oculto nas arenas com fundo próprio. |

## 4. Pendências e melhorias sugeridas (não feitas)

1. **Aparelhos reais**: jogar 20 minutos no iPhone (Safari) e num Android (Chrome), com rotação, troca de app, som e exportação. É o maior risco aberto.
2. **Dificuldade da 1ª ilha**: um robô sem defesa perde em cerca de 85 s. Vale observar uma pessoa nova jogando antes de mexer em números.
3. **Alvos de toque pequenos** na mochila (filtros com 24 px) e na forja (abas com 22 px). Hoje dependem da margem de toque de 20 px. Aumentar para 30 px exige rearranjar a linha de filtros.
4. **Encaixes de roupa (mount81)**: são estimativas automáticas. Falta revisar quadro a quadro o elmo em personagens com orelhas, a mão com arma longa e as botas na corrida.
5. **Código denso**: a extensão 7/8 (cerca de 650 linhas no fim de game.js) usa nomes curtos e linhas longas. Separar em `fenda.js` e `santuario.js`, como foi feito com `clima.js`, facilita a manutenção.
6. **Economia**: medir moedas por ilha (a campanha automática terminou com 220 moedas) contra os custos de forja, refúgio e mercado antes de ajustar.

## Como reproduzir

```
python3 -m http.server 8765 &
for t in tests/t*.js; do node $t; done
node tests/q1-telas.js; node tests/q2-campanha.js; INVUL=0 node tests/q2-campanha.js
# q3 precisa da v5.6 servida na porta 8766
python3 tests/qa81.py; python3 tests/qa8.py; python3 tests/stress8.py; python3 tests/perf8.py 8765 extras
```
Os scripts Python pedem o pacote `playwright` do Python. Se o Chromium não estiver no lugar padrão, passe o caminho dele em `EXE`.
