# Hospedeiro · MVP e avaliação (v9.9.4)

Avaliação feita em 18/12/2026 com Chromium automatizado (Playwright), num computador. **Não houve teste em celular
físico, com controle físico nem com jogadores reais.** Os números de jogo vêm de robôs, que jogam pior e de outro jeito
que uma pessoa: servem para comparar versões e achar travas, não para medir diversão.

## 1. O que é o MVP

O núcleo que precisa funcionar bem para alguém jogar pela primeira vez e querer voltar:

1. Abrir o link e chegar ao título rápido.
2. Aprender os controles (tutorial de 1 minuto).
3. Mapa → Porto dos Corsários → escolher corpo → lutar, nocautear, **possuir** → chefe → vitória.
4. Resultado e progresso salvos (save local).
5. Jogar no computador (teclado) e no celular (toque).

Todo o resto (Santuário, Fenda, Talentos, Ressonâncias, Torre, Limiar, lendárias, conquistas, equipamentos) é
**profundidade** e não precisa aparecer no primeiro minuto.

## 2. Resultados

| Critério | Antes (9.9.3) | Agora (9.9.4) | Meta MVP | Situação |
|---|---|---|---|---|
| Tempo até o título, 4G bom (10 Mbps) | 16,3 s | 12,6 s | ≤ 5 s | ⚠ ainda longo |
| Tempo até o título, 4G fraco (4 Mbps) | 40,5 s | 30,8 s | ≤ 15 s | ❌ longo |
| Dados até o título | ≈ 19 MB | ≈ 14,6 MB | ≤ 5 MB | ⚠ |
| Primeira ilha, robô simples (sem invencibilidade) | 1 de 8 | 10 de 10 | ≥ 7 de 10 | ✅ |
| Primeira ilha, robô atento | 4 de 8 | 9 de 10 | ≥ 8 de 10 | ✅ |
| Primeira troca de corpo | 35–47 s de fase | igual | ≤ 60 s | ✅ |
| Duração da primeira ilha | 87–120 s | igual | 1–3 min | ✅ |
| Moedas ao vencer a primeira ilha | 80–164 | igual | — | a validar com pessoas |
| Botões no mapa para jogador novo | 10 | 6 | ≤ 6 | ✅ |
| Erros de página em todos os testes | 0 | 0 | 0 | ✅ |
| Quadros por segundo (QA 9.9, computador) | 59–60 | — | ≥ 55 | ✅ (sem medida em celular) |

## 3. O que a avaliação encontrou

1. **Carregamento.** O jogo baixava cerca de 19 MB em ~450 arquivos antes do título. Em 4G fraco eram 40 s de tela
   preta com barra, o maior risco de abandono num MVP.
2. **Primeira ilha mais difícil que as seguintes.** O robô atento vencia o Porto 4 de 8 vezes, mas vencia as ilhas
   seguintes (Distrito Industrial e Santuário Escarlate) 4 de 5. A dificuldade dava um salto justamente na entrada.
3. **Morte certa na arena do chefe.** Todas as derrotas aconteciam na arena final: o corpo apodrecia ou era destruído,
   não havia corpo caído para possuir e o espírito morria com um golpe (proteção de só 0,6 s). Perder ali significava
   refazer a ilha inteira (~100 s).
4. **Excesso de opções no começo.** O mapa de um jogador novo mostrava 10 botões (Fenda, Ressonâncias, Talentos com
   pontos, Mochila com 8 novos...), e o tutorial era um botão secundário no título.

## 4. O que foi feito (v9.9.4)

- **Corpo à deriva (só na primeira ilha):** ao perder o corpo, o espírito fica 2 s protegido e, se não houver corpo
  caído por perto, um cai ao lado para ser possuído (até 2 vezes por partida). As outras ilhas não mudaram.
- **Carregamento:** ícones de Supremo, mundos do Limiar, ícones de talento e chefes das outras ilhas (~4,6 MB) passam a
  carregar depois do título. Uma proteção faz o jogo pular imagens que ainda não chegaram, em vez de travar.
- **Primeiro acesso:** "Aprender a jogar · 1 min" fica em destaque no título enquanto o tutorial não foi feito. No mapa,
  Santuário, Fenda, Talentos e Ressonâncias aparecem depois da primeira partida (aviso no mapa).

## 5. O que ainda falta para fechar o MVP

1. **Comprimir as imagens com perda (decisão sua).** Sprites e cenários já estão comprimidos sem perda. Em WebP
   qualidade 90 eles ficam cerca de 3 vezes menores (ex.: corpos 817 KB → 272 KB a cada 4 arquivos), o que levaria o
   título para perto de 5–6 s em 4G bom. Pode aparecer leve borrão nas bordas da pixel art: vale ver uma amostra antes.
2. **Teste com 5 a 8 pessoas novas**, em celular de verdade, medindo: tempo até a primeira posse, se fizeram o tutorial,
   se venceram o Porto na primeira, em que ponto desistiram e se voltaram no dia seguinte.
3. **Celular físico:** desempenho, som (incluindo o novo som de chuva e vento) e conforto dos botões.
4. **Telas 20:9** e **balanceamento da economia e da Torre** ficam para depois do teste com pessoas.

## 6. Como repetir

Com o projeto servido na porta 8765:

- `node tests/mvp-robo.js simples 10` e `node tests/mvp-robo.js atento 10` (primeira ilha, sem invencibilidade)
- `node tests/mvp-robo.js atento 5 2` (outra ilha, para comparar a curva)
- `node tests/mvp-carga.js` (tempo até o título em 4G simulado)

## 7. Curva de dificuldade das ilhas (v9.9.5)

Medida com `tests/mvp-campanha.js`: o robô atento joga a campanha inteira na ordem do jogo, levando nível, talentos
(aprende os livres) e a melhor peça de cada encaixe de uma ilha para a outra, com até 3 tentativas por ilha.
Antes: 4 campanhas. Depois: 12 campanhas.

| Ilha (ordem) | Perigo | Tentativas antes | Tentativas agora | Vida final antes | Vida final agora |
|---|---|---|---|---|---|
| Porto dos Corsários | 0 | 1,00 | 1,00 | 56% | 61% |
| Distrito Industrial | 1 | 1,00 | 1,25 | 90% | 65% |
| Cidade Neon | 1 | 1,00 | 1,42 | 66% | 65% |
| Santuário Escarlate | 2 | 1,00 | 1,25 | 28% | 73% |
| Estação Orbital | 2 | 2,00 | 1,25 | 60% | 45% |
| Reino Congelado | 3 | 2,50 | 1,64 | 17% | 48% |
| Laboratório Abandonado | 3 | 2,00 | 1,80 | 42% | 41% |
| Castelo da Lua Sangrenta | 4 | 2,00 | 2,14 | 100% (1 vitória) | 25% |

- **Problema:** a força dos inimigos vinha só do perigo (0–4). Ilhas com o mesmo perigo ficavam muito diferentes: o
  Distrito era mais fácil que o Porto e o Reino Congelado era um degrau brusco.
- **Ajuste:** cada ilha ganhou um valor próprio em `DIFF99` (topo de `startStage`, game.js):
  Porto 0 · Distrito 1,6 · Cidade 1,8 · Santuário 2,4 · Estação 2,5 · Reino 2,65 · Laboratório 2,9 · Castelo 3,4.
  Vida dos inimigos = +15% por ponto, dano = +12% por ponto (mesma fórmula de antes). Estrelas de perigo no mapa e
  regras de liberação não mudaram.
- Para deixar uma ilha mais fácil ou mais difícil, mude só o número dela em `DIFF99` (0,2 já faz diferença).
- Robô não é gente: a ordem de dificuldade é confiável, a dificuldade absoluta precisa ser confirmada com jogadores.
  Com 3 tentativas por ilha, o robô completou a campanha em 5 de 12 vezes; pessoas costumam tentar mais vezes e
  aprender os padrões dos chefes.
- Para repetir: `node tests/mvp-campanha.js atento 3 > c1.log` (rode 4 em paralelo) e `node tests/mvp-campanha-soma.js c*.log`.
