**Versão atual 9.9. Comece por V9.9.md e QA-9.9.md. As notas seguintes são históricas.**

**Versão atual 9.3. Leia [V9.3.md](V9.3.md) antes das notas históricas.**

**Versão 8.7. Leia primeiro [V8.7.md](V8.7.md). As notas abaixo são históricas.**

# Hospedeiro (protótipo)
 
**Versão 8.1** — Comece por INICIO-CLAUDE.md. As instruções e notas abaixo são históricas.
 
**Atualização 8.0** — Leia V8.md e Hospedeiro-8.0-QA.md. Os registros abaixo descrevem versões anteriores.
 
**Versão 7.0** — Leia V7.md primeiro. As notas de versões anteriores abaixo são históricas.


Brawler 2.5D em pixel art. Você é um espírito lutador: nocauteia inimigos e **possui o corpo deles**.

Para jogar, abra `index.html` por um servidor local (por exemplo `python3 -m http.server` nesta pasta) e acesse `http://localhost:8000`. Funciona no computador e no celular, na horizontal.


**Jogar:** https://jaapa07.github.io/hosped/ (no celular, gire na horizontal; "Adicionar à tela inicial" abre em tela cheia).

## Mecânicas do protótipo

- **Possessão:** inimigo nocauteado fica caído por alguns segundos. Perto dele, aperte POSSUIR para trocar de corpo. O corpo antigo cai e pode ser possuído de novo.
- **Apodrecimento:** todo corpo perde vida com o tempo. É preciso trocar de corpo para sobreviver.
- **Espírito:** se o corpo cair, você vira espírito e tem 8 segundos para possuir outro corpo. Um golpe nesse estado encerra a partida.
- **Disfarce:** inimigos da mesma facção do seu corpo ignoram você até serem atacados. Arenas só com inimigos disfarçados são liberadas sem luta.
- **Memórias:** a primeira vez que você usa uma facção na partida, ganha um bônus permanente até o fim dela.
  - Sucata (Ferro-Velho): +20% de dano.
  - Oriente (Disciplina): 20% de chance de esquivar.
  - Sci-fi (Blindagem): o corpo apodrece 35% mais devagar.
  - Feras (Instinto): +15% de velocidade.
  - Monstros (Fome): cada golpe cura 1 de vida.
- **Especial por facção** (custa 50 de fúria): Investida, Onda Espiritual, Pulso, Rugido e Dreno.
- **Corrente de Almas:** as últimas 3 almas que você possuiu ficam com você (HUD no topo). Elas valem para tudo que depende de personagens anteriores:
  - **Eco** (U ou Q / botão ECO): a alma mais recente aparece como fantasma e dá um golpe com o efeito da facção dela (atordoar, empurrar, derrubar ou curar). Recarga de 9 s.
  - **Ressonâncias:** 10 sequências de almas (4 de heróis específicos, 6 de facções) dão poderes enquanto a sequência estiver na corrente. Cada uma descoberta entra no **Livro de Ressonâncias**, aberto pelo mapa.
  - **Rejeição:** almas rivais na corrente (Oriente × Monstros, Sci-fi × Feras) fazem o corpo apodrecer 2× mais rápido, a menos que uma ressonância esteja ativa.
  - **Guardiões:** cada ilha tem um NPC com um baú que só abre se o corpo atual ou a corrente tiver a alma pedida (uma facção, ou 3 a 4 facções diferentes).
- **Defesa e esquiva** (I ou Shift / botão DEFESA): segure para bloquear (75% menos dano). Apertar logo antes do golpe faz a **defesa perfeita**, que anula o dano e atordoa o atacante. Com uma direção, o botão faz uma **esquiva**; um golpe que passa durante ela conta como **esquiva perfeita**.
- **Diário das Almas** (mapa, pausa ou Coleção no título): toda alma que você deixa para trás passa a conversar com você. Cada uma pede uma **missão de memória** numa ilha específica (quebrar caixas, ligar geradores, curar viajantes com poções, pousar em marcas, acender braseiros, ativar selos, combos, defesas perfeitas e outras). Ao cumprir, volte ao Diário e fale com ela de novo para **liberar o poder**.
- **Poderes das almas:** 20 especiais próprios (Roda em Brasa, Corvo do Vazio, Lótus do Amanhecer, Campo Magnético, Selo do Escaravelho e outros) com animação, magia, som e recarga. Um corpo com o poder liberado troca o especial de facção pelo poder da alma, e o Eco dessa alma também passa a usá-lo. Os chefes já lutam com o poder deles.
- **Dissolução:** lacaios viram pó ao cair, corpos abandonados se desfazem e o corpo novo se forma do pó ao ser possuído.
- **Lacaios sem alma:** mascarados, goblins, robôs e espectros não podem ser possuídos e nunca são enganados pelo disfarce.
- **Inimigos da região** (24, três por ilha): também sem alma, cada um com um papel e um aviso antes de agir.
  - Flanco: dá a volta e salta pelas costas.
  - Veloz: salta para onde você estava.
  - Pesado: planta os pés e avança em linha reta. O Pé de Neve salta e faz tremor; a Escama Ácida gira a cauda.
  - Controle: marca o piso e deixa um perigo nele. Pode ser poça quente, pulso que empurra de faixa, água que deixa lento, gelo que congela, satélite que cai, nuvem ou puxão.
  - Guarda: bloqueia o primeiro golpe de frente e revida. As costas ficam expostas.
  - Suporte: o Doutor Frasco cura aliados e a Noiva da Névoa os deixa intocáveis por um pulso.
  - As ondas de cada ilha seguem `encontros.json`, misturadas com corpos possuíveis e lacaios.
- **Chefes de região** (8): cada ilha termina com uma elite possuível (o herói-chefe antigo) e depois o chefe da região.
  - O chefe tem 3 fases, que trocam a 65% e a 30% da vida. Cada fase tem seu quadro, sua regra e seus tempos de aviso e de vulnerabilidade.
  - Os ataques sempre avisam antes no piso: investida numa faixa, faixas que explodem (alternadas a partir da fase 2) e pulsos de fora para dentro na fase 3.
  - Depois de cada ataque, o chefe fica **vulnerável** e leva 50% a mais de dano; fora dessa janela, leva 30% a menos.
  - Ao cair, deixa a **memória da região**. As memórias aparecem no mapa.
- **Combos** (atlas de 14 quadros por herói):
  - O soco virou sequência de soco, chute e gancho final, que lança o alvo.
  - A esquiva baixa só é invulnerável entre 45 e 200 ms.
  - A defesa perfeita tem janela de 115 ms; logo depois, SOCO faz o **contra-ataque** de dois golpes.
  - Quem cai usa os quadros de queda e levanta.
  - Os tempos de cada clipe seguem a velocidade do corpo, de 0,8 a 1,22.
- **Talentos** (mapa → Talentos): até 16 pontos, conquistados ao longo da jornada (início, níveis 10/20/30/40, memórias de chefe, 8 dimensões e 300 nocautes), em 4 ramos (Fúria, Guarda, Alma e Trilha) com 40 passivas.
  - Abrir um ramo custa 1 ponto, e cada talento custa mais 1.
  - Um talento que sustenta outro ativo não pode ser removido. Fora isso, dá para refazer a configuração livremente.
  - A ordem das proteções contra golpe fatal é Selo do Escaravelho, depois Última fortaleza, depois Renascença.
  - Cada ilha tem 3 baús (dois soltos e o do guardião) para os talentos de baú.
- **Cenário:** caixas e barris quebráveis soltam comida, poção e moedas. Depois do chefe, um portal leva para fora.
- **Mapa:** 8 ilhas que vão sendo liberadas em sequência, cada uma com 3 arenas, uma elite e um chefe. Todo corpo possuído entra na coleção e pode ser escolhido como corpo inicial.

## Equipamentos (v5)
- 80 peças em 10 conjuntos e 8 encaixes, 7 raridades, bônus de 2/4/8 peças, 10 elementos.
- Nível 1–50. Inventário pelo mapa ou pela pausa: equipar, comparar, filtrar, favoritar, aprimorar até +10, vender, desmontar.
- Forja com 16 materiais. Catálogo completo em `docs/EQUIPAMENTOS.md`.
- Documentos do projeto: CLAUDE.md, ROADMAP.md, CHANGELOG.md, ASSETS.md, GAME_DESIGN.md, TESTES.md, PENDENCIAS.md.

## Controles

| Ação | Teclado | Controle | Toque |
|---|---|---|---|
| Mover | Setas ou WASD | Analógico ou direcional | Arrastar na metade esquerda |
| Soco (soco, chute, gancho; contra-ataque após defesa perfeita) | J ou Z | X / Quadrado | SOCO |
| Pulo (de novo no ar: pulo duplo; soco no ar) | K, X ou Espaço | A / Xis | PULO |
| Golpe Supremo (fúria cheia) | T ou G | RT, L3 ou R3 | SUPREMO |
| Especial | L ou C | Y / Triângulo | ESPEC |
| Possuir | E ou V | B / Círculo | POSSUIR |
| Eco da corrente | U ou Q | LB | ECO |
| Defesa (com direção: esquiva) | I, O ou Shift | RB | DEFESA |
| Cinto 1 / 2 | R / F | LT / Select | botões abaixo do HUD |
| Pausa | Esc ou P | Start | botão II |

Nos menus com controle: direcional escolhe, A confirma, B volta. Ajustes permitem mudar volume, vibração, tremor de tela e
tamanho e opacidade dos botões de toque.

## Clima e dia/noite
- Cada dimensão tem clima próprio e o dia passa enquanto você joga (manhã, tarde, pôr do sol, noite).
- Ajustes → Ambiente: "Clima e efeitos" (Completo, Leve, Desligado) e "Dia e noite".

## Progresso
- 3 espaços de save (título → Espaços). O progresso fica no navegador do aparelho.
- Exportar gera um arquivo e copia um código `HOSP1:…`; importe em outro aparelho por arquivo ou "Colar código".

## Estrutura

- `index.html`: página e escala da tela.
- `game.js`: o jogo inteiro (Canvas 2D, sem dependências).
- `clima.js`: clima, dia e noite e efeitos de combate, desenhados por código.
- `assets/`: tudo convertido para WebP ou MP3.
  - `herois/` (parado, corrida e pulo) e `ataque/` (preparo, soco e recuperação), quadros de 192 px.
  - `lacaios/`, `efeitos/`, `mundo/` (itens, objetos, NPCs, interface e decoração em grade).
  - `cenarios/` (1536 × 504) e `ilhas/` (448 × 448).
  - `musicas/` (um loop por ilha e um do mapa) e `sons/` (efeitos).
  - `especiais/` (movimentos, magias, golpes e sons dos 20 poderes), `dissolucao/` (morte e renascimento) e `almas/` (retratos e sinais do Diário).
  - `chefes/` (B01–B08, 3 quadros de 320 px, um por fase), `inimigos/` (E01–E24, 3 poses de 192 px), `combos/` (A01–A20, atlas de 14 quadros) e `talentos/` (T01–T40, ícones de 64 px).
  - Os sprites novos foram reduzidos a 256 cores, sem perda visível. Assim ocupam um terço do tamanho.

## Limitações conhecidas

- Os cenários têm uma tela de largura e se repetem espelhados. Camadas separadas permitiriam paralaxe real.
- Lacaios usam 4 quadros para tudo, e os inimigos da região usam 3 (parado, avanço e ação). Os chefes têm um quadro por fase e se movem por efeito, sem animação de caminhada.
- A vida dos JSON foi reduzida para o dano dos corpos: os inimigos ficam com metade e os chefes com 34%. O balanceamento ainda não foi ajustado em jogo.
- Os ataques dos chefes usam três padrões comuns (investida, faixas e pulsos) com a cor e os tempos de cada um. Regras únicas, como cópias falsas, casulos que curam ou a ordem da coroa, aparecem só como texto da fase. Só a Órbita Zero tem efeito próprio: ela puxa o jogador para o centro.
- O talento Arquivo vivo dá 20% a mais de moedas ao liberar um poder, porque o jogo não tem experiência. Os talentos de energia usam a barra de fúria.
- Os quadros novos do pacote 11 vêm em dois formatos (H e A). O jogo usa só o atlas A, que já contém as 5 poses novas.
- Telas de título, resultado, Coleção e Ajustes seguem o pacote de menus; o mapa ainda usa o visual anterior.
- O progresso fica só no navegador (localStorage).
