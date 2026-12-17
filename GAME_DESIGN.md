# GAME DESIGN — HOSPEDEIRO

## Pilar
Você é uma alma que rouba corpos. Cada corpo tem classe, facção e golpes próprios. As almas dos corpos anteriores
ficam na Corrente de Almas e liberam ressonâncias, missões e poderes.

## Laço
Mapa de 8 regiões → fase de rolagem com arenas → chefe → memória do chefe → novas regiões, talentos e conjuntos.

## Combate (v4)
Soco, chute, finalização, contra-ataque, esquiva e defesa perfeitas (janela de 115 ms), eco de alma, especiais por corpo,
possessão de corpos nocauteados, criaturas com funções (flanco, veloz, pesado, controle, guarda, suporte), chefes com
fases em 65% e 30% e janelas de vulnerabilidade (×1,5 de dano; fora delas ×0,7).

## Pulo duplo e Golpe Supremo (v5.4)
- Pulo duplo dá alcance vertical para fugir de cercos e encadear soco no ar.
- O Supremo é a recompensa por encher a fúria: troca a barra inteira por uma explosão em área (3,2× o dano base), com carga
  invulnerável. Especial custa 50 de fúria; o Supremo pede a barra cheia, então guardar fúria vira uma decisão.

## Clima e hora (v5.5)
- Cada dimensão tem temperamento próprio: o Distrito fumega, a Cidade Neon chove, o Santuário solta folhas e pétalas,
  o Reino Congelado neva e mostra a aurora à noite, a Estação vê meteoros, o Laboratório borbulha e envenena, o Porto tem
  mar e vento, o Castelo tem cinzas, neblina e almas errantes.
- O dia passa enquanto você joga (8 minutos por dia). A noite fecha a visão nas bordas: o personagem leva a própria luz.
- Efeitos de combate deixam claro o que aconteceu: crítico, quebra de guarda, estado de cada inimigo, cura e escudo.

## Progressão
- Pontos de talento são conquistados (v5.6): 2 no início, depois por nível (10/20/30/40), memórias de chefe, 8 dimensões e 300 nocautes. A árvore completa só fecha perto do fim do jogo.
- Talentos T01–T40 em ramos.
- **Nível 1–50 (v5):** XP de inimigos (lacaio 6, criatura 10, elite 40, chefe 150, ×1+0,25 por nível de região), vitória (80), poder liberado (30). Cada nível dá +1% de dano e de vida. XP para o próximo nível: 50 + 30 × nível.

## Equipamentos (v5)
- 8 encaixes. Atributos por encaixe: arma (dano), elmo (vida, crítico), armadura (vida, defesa), luvas (dano, crítico), botas (velocidade, defesa), capa (defesa, energia), anel (crítico, dano), amuleto (energia, cura).
- Raridade multiplica atributos: Comum 1, Incomum 1,4, Raro 1,9, Épico 2,6, Lendário 3,5, Mítico 4,6, Primordial 6.
- Cada conjunto tem uma raridade e um nível mínimo; vai do Ferro-Velho (Comum, nv 1) ao Hospedeiro Primordial (Primordial, nv 45).
- Passiva por encaixe: arma (chance do elemento do conjunto), elmo (dano em atordoados), armadura (1º golpe da arena reduzido), luvas (dano a partir do 5º acerto), botas (recarga da esquiva), capa (energia em perfeitos), anel (moeda extra), amuleto (recarga do eco).
- Bônus 2/4/8 peças. Com 8 peças, finalizações aplicam o elemento em dobro.
- Defesa limitada a 60%. Aprimoramento: +8% nos atributos por nível, até +10.
- Sinergia: +8% de dano se o corpo possuído for da facção do conjunto.
- Drops: inimigos (por chance), baús (30% de peça da região), chefes (2 peças da região, 15% de peça do Devorador de Almas).
- Forja: conjunto liberado ao libertar a região; Devorador após um chefe; Primordial após 4 memórias.
- Catálogo completo: `docs/EQUIPAMENTOS.md`.

## Armas avulsas, consumíveis, cristais e relíquias (v5.2)
- Armas avulsas: sem bônus de conjunto; compensam com chance de elemento maior e um traço. Executor (dano em quem está com menos de 30% da vida), Berserker (dano com a sua vida abaixo de 40%), Vampiro (rouba vida a cada golpe), Colosso (dano em elites e chefes), Tempestade (a cada 6 acertos seguidos, elemento garantido e dano extra), Colheita (energia por nocaute).
- Consumíveis: comprados na loja ou achados; usados pelo cinto (R/F). Intervalo de 0,6 s entre usos; não funcionam sem corpo.
- Cristais: um engaste por peça. Atributo fixo ou +10% de chance de elemento.
- Relíquias: passivas globais; três espaços (níveis 1, 10 e 25); recompensas de marcos, não de sorte.
- Lista completa: `docs/EQUIPAMENTOS.md`.

## Interface e controles (v5.3)
- Até 3 jornadas paralelas (espaços de save), cada uma com resumo para escolher rápido.
- Progresso portátil por arquivo ou código de texto, sem servidor nem conta.
- Controle de videogame em tudo, inclusive menus. Vibração reforça dano recebido, possessão e perda de corpo.
- Acessibilidade: volumes separados, tremor de tela desligável, botões de toque maiores ou mais transparentes.

## Elementos
Impacto (empurrão e atordoamento), Elétrico (raio no inimigo próximo), Fogo (queimadura por 3 s), Gelo (congela),
Sombra (corte extra), Água (onda), Sangue (rouba vida), Máquina (escudo), Alma (energia), Primordial (elemento aleatório).
