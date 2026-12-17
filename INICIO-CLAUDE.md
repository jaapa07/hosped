# Notas 9.9.x (Claude)

- 9.9.1 `PLAYER_WALK` (velocidade do jogador). 9.9.2 chuva/noite mais claras em clima.js. 9.9.3: `VISUAL_EQUIP=false`;
  `hudName99`, `touchBehind99`, `drawTouchEdit` (cena `touchedit`, `prefs.touchPos`), `drawPadRemap` (cena `padremap`,
  `prefs.padMap`, `padMapNow()`), em clima.js `wxAmbientTick`, `wxWindPush99`, `wxRaining99`, `wxHint99`.
- Ainda não feito: aproveitar telas 20:9 (exige refazer o layout 896×504) e balanceamento com dados de jogadores reais.

**Versão atual 9.9. Comece por V9.9.md e QA-9.9.md. As notas seguintes são históricas.**

**Versão atual 9.3. Leia [V9.3.md](V9.3.md) antes das notas históricas.**

**Versão 8.7. Leia primeiro [V8.7.md](V8.7.md). As notas abaixo são históricas.**

# HOSPEDEIRO 8.6 · Continuidade

**8.6:** navegação padronizada. Use `backButton(dest, go)` (antes de `function button(`) em toda tela nova: desenha
"← <nome>" em `BACK_RECT` (canto superior direito) e já trata `pressed.pause` (Esc/B/Start). `BACK_NAME` mapeia cena →
rótulo; `goBack(dest)` troca de cena (usa `goMap()` para o mapa). Testes acham o voltar por rótulo começando com "← ".

**8.5:** a pedido do dono do projeto, equipamentos não são desenhados no personagem (`VISUAL_EQUIP=false` no topo de
game.js); só dão atributos. A aba Visuais do Santuário fica oculta. Não religue sem pedido.

**8.4:** `traje82` (game.js, antes de armor8) guarda os ajustes por corpo; `ajuste82` e `capacete81` são usados por
armor8 (capa, amuleto, anel), wear7 (arma) e trajes.js (peito, botas, luva e elmo). Para ajustar um corpo, edite a linha
dele em `traje82`; o elmo usa a largura e os deslocamentos dela, mas a base fica na testa.

**8.3:** as peças (elmo, armadura, luvas, botas) são pintadas no quadro do sprite por `trajes.js`, recortadas pela silhueta,
usando os mesmos encaixes de mount81. Para ajustar uma região, mexa nas medidas em `trajeFrame` (neck, waist, tw, bw, gr,
posição do elmo). Lembre que o ponto de cabeça de mount81 marca o alto da cabeça, não o centro.

**8.2:** QA de ponta a ponta sobre a 8.1 e correções de robustez, sem mudar regras de jogo. Veja Hospedeiro-8.2-QA.md e o
CHANGELOG. O laço de quadros agora tem `try/catch` (variáveis `frameErr82` e `errNote82`), e `soul7()` e `home8()` validam
os campos importados. O texto abaixo continua valendo para a 8.1.

Use este arquivo como ponto de partida. A versão 8.1 inclui o conteúdo da 8.0. V8.md explica os sistemas. V7.md descreve as regras anteriores. Em divergências, confira game.js e os testes atuais. Os registros de qa8 e o relatório da 8.0 pertencem à versão anterior.

## Instruções para o Claude

Continue a partir da 8.1 em uma cópia. Preserve IDs, o formato HOSP1, a chave do armazenamento local e os três espaços. Antes de mudar regras, reproduza os comportamentos abaixo em navegador. Priorize refinar os encaixes nas poses que precisarem de ajuste. Entregue a próxima versão com histórico, prévia real e ZIPs abaixo de 29.000.000 bytes. Não publique nem altere a versão em produção sem pedido do dono do projeto.

## Instalação

- Base 8.0 completa disponível. Extraia o Patch sobre uma cópia da pasta de index.html, substituindo os arquivos correspondentes.
- Projeto novo ou versão anterior à 8.0. Extraia Jogo e Recursos na mesma pasta, mesclando assets. O Patch já está incluído.
- Exporte o progresso pelo menu de espaços. Inicie com python3 -m http.server 8765 e abra http://localhost:8765. Para reutilizar o armazenamento do usuário mantenha o endereço, porta e navegador anteriores ou importe o código exportado. Recarregue sem cache.

## Mudanças

- Santuário → Visuais permite testar parado, corrida e soco. A seleção de corpo fica em save.sanctuary.favorite. Ao retornar do Ferreiro, Mercado, Museu ou Mochila, o jogador volta à aba de origem do Santuário.
- As oito viagens mostram bônus de vitória e progresso. A alquimia exibe estoque, custo e quantidade de poções.
- A gravação local sinaliza falha em tela e apaga o aviso na próxima gravação bem-sucedida. Não feche o jogo enquanto o aviso estiver ativo. Libere espaço e faça outra alteração, por exemplo mudar o visual. Se o armazenamento falhar, o progresso novo fica apenas na memória.
- A migração de talentos pode chamar persist antes do primeiro quadro. Mantenha as flags de persistência inicializadas no topo de game.js.

## Arte e encaixes

mount81 em game.js contém 680 registros em 100 folhas de 20 personagens. São 8 quadros de herói, 4 de ataque, 14 de combo, 4 de movimento especial e 4 de golpe por corpo. O gerador usa as silhuetas e não precisa rodar durante o jogo. Os pontos são estimativas. Ele não fornece novos desenhos de roupas. Luvas e botas usam partes dos ícones originais. A armadura fica oculta em queda, esquiva e morte.

Cada registro guarda x e y de cabeça, tronco, mão, pé esquerdo, pé direito e a altura da silhueta, em pixels lógicos na escala 0,6 com origem nos pés. rigTransform81 aplica orientação, rotação, achatamento e escala. wings81, armor8, wear7 e mannequin81 compartilham o desenho. A prévia usa seu próprio relógio para não depender de uma partida ativa.

Se um atlas mudar, execute node tools/anchors81.cjs na raiz com Node e ImageMagick convert disponíveis. Compare anchors81.json com mount81 antes de substituir o literal. O comando gera apenas um JSON externo. Ajustes manuais futuros devem ser guardados em tabela separada, por chave de folha e índice de quadro.

## Próxima revisão recomendada

1. Rever por captura a altura do elmo em personagens com orelhas, a mão em ataques com arma longa e as botas na corrida. Criar exceções pequenas por quadro. Priorizar o recorte de luvas e depois desenhar peças exclusivas por classe.
2. Rodar Safari em iPhone físico e Chrome Android com sessão de 20 minutos, controles simultâneos, som, retomada e persistência. Testar a exportação em aparelho diferente.
3. Registrar tempo para fechar uma ilha, custo por aprimoramento e frequência de derrota para o Nêmesis antes de alterar a economia.
4. Para reproduzir o QA use os scripts em tests, Node e Python com Playwright e Chromium instalados. Com o servidor na porta 8765, rode os JS individualmente e os arquivos qa81.py, qa8.py, stress8.py e perf8.py 8765 extras. Os scripts usam /tmp para capturas. Os registros desta entrega ficam em qa81.

## Resultados de validação 8.1

As nove suítes JS herdadas somaram 143 linhas OK, algumas agrupadas, com código de saída zero. O ajuste na ordem de inicialização do aviso de gravação resolveu a falha encontrada no teste de migração de talentos. O teste de prévia também detectou uma referência à partida ausente, corrigida no relógio da aura. Passaram os testes de navegação, falha de armazenamento simulada e recuperação, 680 registros de encaixe nas duas direções, 200 combinações por perfil e 40 ciclos com 36.000 atualizações aceleradas. A validação de encaixe confere execução e coordenadas finitas. Não há inspeção humana de cada pose.

Amostra Chromium headless, 120 intervalos por cenário após aquecimento, campanha e Floresta. Na execução isolada foram 60,0 FPS nas quatro amostras com p95 de 16,7 a 16,8 ms e zero intervalos acima de 50,1 ms. Na primeira rodada, com outras tarefas concorrentes, foram 55,8 a 57,1 FPS com um ou dois intervalos acima de 50,1 ms por amostra. Em qa81 os campos por linha de cenário são FPS, p95 em ms e quantidade de intervalos acima de 50,1 ms. As linhas pc e touch indicam tempo de carga em ms e tamanho do canvas. Esses testes são curtos e não validam hardware físico.
