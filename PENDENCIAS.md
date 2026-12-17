# PENDÊNCIAS

## Limitação principal
Não há ferramenta de geração de imagem nesta sessão. Arte nova só por recolorização ou pixel art desenhada por código.
Prompts detalhados para a arte que falta: `docs/PROMPTS_ARTE.md`.

## Pacote 13 — parte 2
- [x] 24 armas avulsas, 20 consumíveis, 12 cristais, 12 relíquias (v5.2)
- [ ] Arte final para 64 ícones provisórios (40 de arma, capa, anel e amuleto dos conjuntos + 24 armas avulsas)
- [ ] Balanceamento fino de preços, chances de saque e valores dos traços com jogo real

## Pacotes 14–22
| Pacote | Viável só com código | Depende de arte |
|---|---|---|
| 14 Cenários | rolagem em 6 camadas (motor) | 16 cenas × 6 camadas |
| 15 Clima/VFX | **feito na v5.5**: 24 climas, dia e noite, 16 efeitos de combate | texturas opcionais (gotas, flocos, chamas em quadros) para substituir o desenho por código |
| 16 Interface | **feito na v5.3**: 3 slots, exportar/importar, controle, ajustes | molduras premium de painel e botão (prompt em docs/PROMPTS_ARTE.md) |
| 17 História | sistema de diálogos e cinemáticas com imagens existentes | 160 retratos emocionais, quadros de cinemática |
| 18 Abismo | fase, padrões do chefe em 4 formas | sprites do Primeiro Hospedeiro |
| Etapa 5 | consciência, afinidade 0–100, corrupção 0–100 | retratos por estado |
| Etapa 6 | 20 fusões de almas | sprites das formas fundidas |
| Etapa 7 | ajustes de combate | animações novas |
| Etapa 8 | bestiário, 100 conquistas, arena, boss rush, NG+ | ícones de conquista |

## Celular
- [ ] Testar em aparelhos reais (iPhone e Android): desempenho, som, sensação do toque.
- [x] Tamanho e opacidade dos botões de toque; vibração (v5.3)
- [ ] Posição livre dos botões de toque (arrastar para reposicionar)
- [ ] Vibração no iPhone: o Safari não oferece `navigator.vibrate`; lá só vibra o controle, se houver
- [ ] Telas muito largas (20:9) ficam com faixas pretas; aproveitar a largura exigiria refazer o layout em 896×504.

## Pacote 16 — não testado de verdade
- [ ] Controle físico (Xbox, PlayStation, genérico): o mapeamento segue o padrão "standard" do navegador; testado só com controle simulado.
- [ ] Exportar no celular real (folha de compartilhar) e importar arquivo no iPhone.
- [ ] Controles sem o mapeamento padrão podem ter botões trocados; uma tela de remapear resolveria.

## Pacote 15 — ajustes futuros
- [ ] Desempenho real em celular com clima "Completo" (medido só no navegador do computador: até 1,9 ms por quadro com todas as camadas juntas).
- [ ] Clima ainda é só visual (exceto o veneno do Laboratório). Efeitos de jogo (vento empurrando, chuva apagando fogo) ficaram de fora.
- [ ] Som ambiente de chuva e vento; hoje só o trovão tem som.

## Achados da auditoria ainda abertos
- Folhas H do Pacote 11 não são usadas (o jogo usa o atlas A).
- Ataques de chefe usam padrões genéricos (investida, faixas, pulsos), não específicos de cada chefe.
- Vida dos JSON é escalada no código (inimigos ×0,5, chefes ×0,34); documentar ou ajustar nos dados.
