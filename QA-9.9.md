# QA 9.9 · Chromium e Playwright

O conjunto de testes cobre regressões e fluxos específicos. As capturas de demonstração foram feitas com sessões descartáveis. Os testes antigos podem citar a versão para a qual foram criados.

## Resultados

- Tutorial completo por teclado e por eventos de toque. O teste confere que o corpo da aula e seu nocaute não entram na coleção nem nos totais. Estatísticas de partida verificadas com conclusão repetida para evitar contabilizar em dobro.
- O robô de campanha atravessou as oito dimensões, obteve oito memórias e chegou ao final Pacto dos vivos. Invulnerabilidade ativada para testar o fluxo. Não mede dificuldade real.
- Bateria t7 a t17. Inventário, toque, itens, pulo, Supremo, clima, talentos, Fenda, dados inválidos e trajes. As 680 entradas de encaixe geraram quadros. Testes complementares de 20 Supremos e 20 desbloqueios lendários com contadores simulados, persistência e falhas por tempo ou dano.
- Importação de código gerado em 9.4 para 9.9, com nível, moedas e ilhas preservados. Três cenários com dados alterados foram abertos pelo teste de robustez.
- Perfis de iPhone 13 e Pixel 7 com Chromium em paisagem. Multitoque, entrada e saída de inventário, giro, pausa e retorno. A primeira passagem revelou conflito na borda esquerda do Inventário, corrigido e retestado nos dois perfis. Também foi corrigida a sobreposição de Conquistas e Estação Orbital.
- A auditoria detectou sobreposição na árvore de talentos e oito alvos de toque pequenos. Os nós bloqueados foram retirados da seleção e os botões da mochila e da forja ampliados.

## Desempenho observado

Medição de cadência do requestAnimationFrame em Chromium automatizado, 25 quadros de aquecimento e 120 amostras por cenário, com seis inimigos adicionados. Não representa benchmark de aparelho físico.

| Perfil | Cena | FPS médio | p95 em ms | Quadros acima de 50,1 ms |
|---|---|---:|---:|---:|
| Desktop 896 × 504 | Campanha | 60,0 | 16,7 | 0 |
| Desktop 896 × 504 | Limiar 2 | 60,0 | 16,7 | 0 |
| Toque 1344 × 756 interno | Campanha | 60,0 | 16,8 | 0 |
| Toque 1344 × 756 interno | Limiar 2 | 59,0 | 16,8 | 0 |

## Repetição e limites

Sirva o projeto na porta 8765. Com Playwright Python e Chromium instalados, rode python3 tests/qa99.py 8765 e python3 tests/perf8.py 8765 extra. Os testes JS usam Playwright Node. O q3-saves.js exige outra instância na porta 8766. Os testes de regressão devem usar perfis descartáveis. Antes do lançamento, validar Safari em iPhone, Android de entrada, reprodução de áudio, aquecimento em sessões longas, suporte a controles físicos e a progressão com jogadores.

A segunda varredura de layout, ampliada para Legado, Lendárias e Novas Jornadas, terminou sem alertas de layout nem erros de página nos dois perfis. Os testes de talentos e equipamentos também passaram após as correções.
