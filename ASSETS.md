# ASSETS — inventário real

Tudo listado aqui existe em `assets/`. Origem: pacotes enviados pelo usuário (01–12), salvo quando indicado.

| Pasta | Conteúdo | Origem |
|---|---|---|
| herois, ataque, lacaios, inimigos, chefes | folhas de sprite (webp) | Pacotes 01, 02, 09, 10 |
| cenarios, ilhas, mundo | fundos e mapa-múndi | Pacotes 01, 03 |
| efeitos, especiais, dissolucao, combos | efeitos e animações | Pacotes 02, 05, 06, 11 |
| almas | retratos de almas | Pacote 07 |
| talentos | 40 ícones T01–T40, 64 px | Pacote 12 (reconvertidos na v5 sem franja) |
| musicas, sons | áudio | Pacote 04 |
| **equipamentos** | **80 ícones `S01–S10_{arma,elmo,armadura,luvas,botas,capa,anel,amuleto}.png`, 128 px, fundo transparente** | **v5, ver abaixo** |
| **materiais** | **16 ícones `M01–M16.png`, 128 px, fundo transparente** | **v5, recolorização do atlas de itens do Pacote 03** |

## Ícones de equipamento (v5)
- **Elmo, armadura, luvas, botas (40):** células do atlas de equipamentos do Pacote 03, recoloridas por conjunto (troca de matiz HLS). Qualidade final aceitável.
- **Arma, capa, anel, amuleto (40):** pixel art 24×24 desenhada por código, com paleta por conjunto, contorno automático e ampliação ×5. **Provisórios.** Prompts para a arte final em `docs/PROMPTS_ARTE.md`.
- Gerador: script Python fora do repositório (recolorização + desenho). Os PNG gerados são a fonte.

## Ícones do Pacote 13 parte 2 (v5.2)
- `equipamentos/AV01–AV24.png`: armas avulsas em 6 formatos, pixel art desenhada por código. **Provisórias** (prompts em `docs/PROMPTS_ARTE.md`).
- `consumiveis/C01–C20.png`, `cristais/K01–K12.png`, `reliquias/R01–R12.png`: itens do atlas do Pacote 03 recoloridos.
- `icons/icon-180/192/512.png` (v5.1): ícone de atalho feito a partir do retrato de alma 01.

## Não existe ainda
Nenhum asset dos Pacotes 14–22 foi produzido: cenários novos, clima, molduras de interface, retratos emocionais, cinemáticas, sprites do chefe final, animações novas. Ver PENDENCIAS.md.

## Pacote 15 (v5.5)
Nenhuma imagem nova. Clima, luz e efeitos de combate são desenhados por código em `clima.js`.
Texturas opcionais para trocar o desenho por código estão listadas em PENDENCIAS.md.
