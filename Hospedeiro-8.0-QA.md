# Hospedeiro 8.0 · Relatório de QA

**Parecer — versão candidata para teste de jogadores.** As verificações automatizadas terminaram sem falhas pendentes. A aprovação para produção ainda depende de avaliação visual, de equilíbrio e de aparelhos reais. O projeto foi testado localmente em cópias descartáveis.

## Cobertura funcional

Chromium 158.0.8127.0 sem interface, Playwright, GPU desativada. Servidor HTTP local. As nove suítes JS anteriores encerraram com código zero, sem linhas FAIL. Foram registradas 143 linhas OK, incluindo verificações agrupadas. Os arquivos brutos estão em qa8 no ZIP.

| Suíte | Linhas OK | Cobertura |
|---|---:|---|
| t7 |21| Migração, itens, aprimoramentos, forja e coleta |
| t8 |26| iPhone e Pixel simulados, rotação, toque e pausa |
| t9 |17| Consumíveis, cristais, relíquias e persistência |
| t10 |24| Espaços de progresso, controles e navegação |
| t11 |2| Área de toque e botões grandes |
| t12 |11| Pulo duplo e supremo |
| t13 |27| Clima, efeitos e ciclos de luz |
| t14 |14| Talentos e compatibilidade |
| t15 |1 agrupada| Fenda, desafios, finais, Novo Jogo+ e exportação |

### Verificações novas

- qa8.py repetiu o roteiro com mouse e toque. Entrou no Santuário pelo mapa, melhorou o refúgio, transmutou materiais, percorreu as abas e iniciou uma viagem pela interface.
- As oito arenas foram iniciadas individualmente nos dois perfis. O teste avança o relógio e força nocautes para exercitar ondas, resultados e separação da campanha. Ele não avalia a dificuldade ou se um humano consegue vencer.
- Nêmesis, regência sem abrir portal indevido, vínculo hostil, abandono, Eco duplo, arremesso, agarrão, fuga, bloqueio do especial nos oito chefes, retorno do treino e exportação passaram.
- Vinte corpos × dez conjuntos foram renderizados por perfil. A checagem detecta exceções e valores inválidos. Não compara pixels com uma referência aprovada.
- stress8.py realizou 40 entradas e saídas, 36.000 atualizações de 1/60 s, equivalentes a dez minutos de lógica acelerada. Pico de 24 partículas e dois inimigos nesse roteiro. Sem estado numérico inválido ou retorno tardio à tela de resultado. Ele usa invulnerabilidade, renderiza só alguns quadros e não mede vazamento de memória.

## Defeitos tratados

| Caso | Correção aplicada |
|---|---|
| Temporizador de treino atrasava durante congelamento de impacto | Tempo verificado antes da pausa de impacto |
| Risco de alterar recursos ou progresso no treino | Cópia temporária, persistência isolada, itens e gestão de inventário bloqueados, restauração na saída |
| Botão do Santuário cobria o título | Largura limitada e texto ajustado |
| Novo ataque de duas almas usava campo incompatível | Conjunto de alvos atingidos alinhado ao Eco original |
| Risco de encerrar a ilha ao vencer o rival regente | Recompensa própria e separação da rotina do chefe final |
| Pausa ignorada em quadros de impacto | Leitura de pausa antecipada |
| Resultado de arena podia mostrar nome da ilha-base ao reabrir | Nome recuperado do relatório de partida |

## Desempenho observado

Uma execução por perfil e versão, 25 intervalos de aquecimento e 120 medidos por cenário. Seis inimigos adicionados, corpo invulnerável, gerador aleatório inicializado com semente fixa. FPS calculado pelo intervalo médio entre callbacks de animação. P95 é o 114º intervalo em ordem crescente. Os valores são amostras curtas sob o limite de aproximadamente 60 Hz do ambiente.

| Versão | Cenário | Canvas | FPS médio | P95 | Intervalos acima de 50,1 ms |
|---|---|---|---:|---:|---:|
| 7.0 | Campanha | 896 × 504 | 60,0 | 16,7 ms | 0 |
| 8.0 | Campanha | 896 × 504 | 59,5 | 16,8 ms | 0 |
| 8.0 | Floresta | 896 × 504 | 60,0 | 16,7 ms | 0 |
| 7.0 | Campanha | 1386 × 780, toque | 60,0 | 16,7 ms | 0 |
| 8.0 | Campanha | 1386 × 780, toque | 59,0 | 16,7 ms | 0 |
| 8.0 | Floresta | 1386 × 780, toque | 59,0 | 16,8 ms | 0 |

Título e recursos extras disponíveis em 703 ms no desktop e 669 ms no perfil de toque da 8.0. Na 7.0 foram 757 e 583 ms. A variação de uma execução não permite atribuir causalidade. Uma bateria com limitação de rede e repetição em hardware real é necessária.

## Prioridades para o próximo ciclo

1. Validar Safari no iPhone e Chrome Android por pelo menos 20 minutos, com rotação, troca de app, áudio, restauração e aquecimento. O Chromium simulado não valida WebKit.
2. Conferir os encaixes de elmo, luvas e botas nos golpes de cada classe. Os acessórios são camadas com posições compartilhadas. As roupas não têm um desenho próprio para cada quadro.
3. Fazer campanha humana com save exportado e cópia de segurança. Avaliar dificuldade dos inimigos espelhados, preço da alquimia e penalidade de corrupção.
4. Medir no aparelho o custo de memória das oito paisagens, carregadas junto com o jogo. Avaliar carregamento sob demanda para rede móvel.
5. Os testes usam entradas simuladas e chamadas diretas à lógica. Não houve certificação de controles físicos, comparação exaustiva de capturas, auditoria de som nem teste de distribuição em produção.

## Como reproduzir

Na raiz do projeto, execute `python3 -m http.server 8765`. Use Playwright para Node e Python com Chromium instalado. Rode cada arquivo JS em tests com Node e depois `python3 tests/qa8.py`, `python3 tests/stress8.py` e `python3 tests/perf8.py 8765 extras`. Para a linha de base, sirva a 7.0 em outra porta e passe apenas essa porta ao mesmo perf8.py. O ambiente de QA usou cópias das suítes anteriores com o caminho do Chromium e a porta locais adaptados. Os testes geram arquivos em /tmp. Guarde os resultados de cada execução em diretórios separados.
