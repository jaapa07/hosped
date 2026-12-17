# TESTES

Todos os testes são automatizados com Playwright (Chromium sem interface) contra `python3 -m http.server 8765`.
**Nenhum teste foi feito em celular, tablet ou outro dispositivo físico.**

## Como rodar
```
python3 -m http.server 8765 &
SHOTS=/tmp/ node tests/t7-equipamentos.js
```

## v5 (17/12/2026)
| Teste | O que cobre | Resultado |
|---|---|---|
| t7-equipamentos | 80 peças e 80 ícones carregados, 16 materiais, migração de save v4 sem perda, presente inicial, equipar, bloqueio por nível, aprimorar +3, venda com confirmação, desmontar, forja (e bloqueio do S10), voltar ao mapa, XP em combate, drops e coleta, inventário pela pausa, persistência após recarregar | 21/21 OK, sem erros de página |
| t5 (v4) | chefes, talentos, missões | sem erros |
| t6 (v4) | criaturas das 8 regiões, clipes de combo | sem erros |
| t2, t3 (antigos) | fluxo de fases, chefe, missões, defesa | sem erros |

## Verificação visual
Capturas do inventário (mochila, detalhe com comparação, forja, materiais), drops em fase e HUD revisadas a olho.
Corrigido: rótulo da aba Mochila ficava sob a seta.

## Não testado
- Dispositivos físicos e toque.
- Desempenho em máquinas fracas.
- Navegadores além do Chromium.
