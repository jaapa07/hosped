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
