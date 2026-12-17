# PENDÊNCIAS

## Limitação principal
Não há ferramenta de geração de imagem nesta sessão. Arte nova só por recolorização ou pixel art desenhada por código.
Prompts detalhados para a arte que falta: `docs/PROMPTS_ARTE.md`.

## Pacote 13 — parte 2
- [ ] 24 armas extras (dados + ícones)
- [ ] 20 consumíveis (dados + ícones; o atlas de itens já tem poções e comidas que podem servir de base)
- [ ] 12 cristais com engaste em peças
- [ ] 12 relíquias (passivas globais)
- [ ] Arte final para 40 ícones provisórios (arma, capa, anel, amuleto)

## Pacotes 14–22
| Pacote | Viável só com código | Depende de arte |
|---|---|---|
| 14 Cenários | rolagem em 6 camadas (motor) | 16 cenas × 6 camadas |
| 15 Clima/VFX | chuva, neve, neblina, ciclo dia e noite por filtros e partículas | texturas de clima opcionais |
| 16 Interface | 3 slots (toque ajustado na v5.1), exportar/importar save, controle de videogame | molduras premium |
| 17 História | sistema de diálogos e cinemáticas com imagens existentes | 160 retratos emocionais, quadros de cinemática |
| 18 Abismo | fase, padrões do chefe em 4 formas | sprites do Primeiro Hospedeiro |
| Etapa 5 | consciência, afinidade 0–100, corrupção 0–100 | retratos por estado |
| Etapa 6 | 20 fusões de almas | sprites das formas fundidas |
| Etapa 7 | ajustes de combate | animações novas |
| Etapa 8 | bestiário, 100 conquistas, arena, boss rush, NG+ | ícones de conquista |

## Celular
- [ ] Testar em aparelhos reais (iPhone e Android): desempenho, som, sensação do toque.
- [ ] Opção de tamanho e posição dos botões de toque; vibração ao acertar.
- [ ] Telas muito largas (20:9) ficam com faixas pretas; aproveitar a largura exigiria refazer o layout em 896×504.

## Achados da auditoria ainda abertos
- Folhas H do Pacote 11 não são usadas (o jogo usa o atlas A).
- Ataques de chefe usam padrões genéricos (investida, faixas, pulsos), não específicos de cada chefe.
- Vida dos JSON é escalada no código (inimigos ×0,5, chefes ×0,34); documentar ou ajustar nos dados.
