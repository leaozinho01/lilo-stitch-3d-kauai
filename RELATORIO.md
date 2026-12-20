# Lilo & Stitch 3D — Kauai — v4.0.0 (20/12/2026)

Correção pedida pelo Lucas: analógico estava muito abaixo na tela.
- Causa: a base do analógico era posicionada dentro da zona de toque (que começa abaixo do topo), então o toque embaixo jogava o analógico para fora/para a borda inferior.
- Agora a base é fixa na tela, visível durante o gameplay no lugar certinho: centro a 88px da esquerda e 104px acima da parte de baixo (margem confortável para o polegar, sem cortar).
- Toque bem embaixo não desce mais: a origem é limitada (centro no máximo 96px acima da parte de baixo) e, ao soltar, o analógico volta sozinho ao lugar certo. Redimensionar a tela também reposiciona.
- Teste automatizado completo: **81 verificações aprovadas, zero erros** (inclui analógico visível no lugar certo, toque embaixo limitado, volta ao lugar e analógico movendo; captura `testes/capturas/05b-analogico.png`).
- APK `LiloStitch3D-Kauai-4.0.0.apk`, versionCode 4, mesma assinatura da v1–v3 (instala por cima, progresso mantido), SHA-256 `32342f602eef522ce8b684c17c6f4796a9e11589f484a0960733f79362c165a2`.
- Limite honesto: confirmação final no Redmi Note 13 do Lucas.

---

# Lilo & Stitch 3D — Kauai — v3.0.0 (20/12/2026)

Reestruturação pedida pelo Lucas depois de terminar a v2 em 2min02s sem pegar todos os experimentos e sem ver o Gantu. Pesquisa da série: em *Lilo & Stitch: The Series* (65 episódios), Lilo e Stitch coletam os experimentos do Jumba um por um, reformam cada um do mal para o bem e encontram o "lugar certo" dele, enquanto Gantu e o Experimento 625/Reuben tentam capturá-los para o Hämsterviel.

## Capítulos como episódios (sem vitória precoce)
- **7 capítulos longos**, cada um em 5 partes: 1) seguir **3 pistas do pod** (luz/anel dourado); 2) enfraquecer o experimento com o Stitch; 3) acalmar/resgatar com a Lilo (Leroy: "Aloha ʻOe"); 4) **o Gantu desce, rouba o experimento e precisa ser derrotado em todo episódio** (persegue, atira plasma, joga rede de captura, experimento preso visível ao lado dele); 5) escoltar o primo até o **lugar certo** e apertar Ação lá. Só então aparece "Capítulo concluído" e o próximo libera.
- Capítulos: 1 Richter (513, episódio "Richter", barraca de aluguel da praia sacudindo milk-shakes) · 2 Clip (177, "Clip", salão de beleza da vila cortando cabelo) · 3 Cannonball (520, "Cannonball", praia dos surfistas fazendo ondas do tamanho certo) · 4 Yin (501) com Yang (502) ("Yin-Yang", ilha nova criada pelos dois) · 5 Sparky (221, filme piloto *Stitch! The Movie*, farol de Kīlauea) · 6 Angel (624, "Angel", com a ohana) · 7 Leroy (629, filme *Leroy & Stitch*, contenção da Federação Galáctica após "Aloha ʻOe").
- Tela de capítulos com cadeados; capítulo só libera depois de entregar o primo anterior no lugar certo e derrotar o Gantu. Vitória impossível antes dos 7 capítulos completos. Vida do experimento e do Gantu sobe a cada capítulo; dano do Stitch reduzido e limiar de acalmar ~22% da vida, lutas mais longas.
- Modelos novos: Clip, Cannonball e Gantu grande (uniforme, cabeça de tubarão com barbatana, dentes, blaster de plasma, tanque de captura). Marcador/seta/distância/HUD acompanham a fase (pista → experimento → Gantu → lugar certo).
- Salvamento migrado para `version: 3`: progresso da v1/v2 é reiniciado de propósito (estrutura mudou); apresentação, som e vitórias são mantidos. Rejogar capítulo antigo não apaga o progresso mais avançado ("Continuar" aponta para o primeiro capítulo não concluído) e primo de apoio só vem de capítulo anterior ao atual.

## FPS, corrida, sombras e gráficos (pedido do Lucas)
- **Travamento ao correr**: HUD não é mais reescrito a cada frame (texto ~0,18s, distância/seta ~0,12s) — provável causa dos engasgos; corrida agora acelera/desacelera suave em vez de pular de velocidade, com leve aumento de FOV.
- **FPS**: vetores temporários reutilizados no loop (menos alocação por frame), geometrias compartilhadas em cache, menos segmentos, flores/anel decorativo em `InstancedMesh`, nuvens simplificadas, chão/oceano/decoração sem sombra desnecessária, oceano menor e ondas a cada 3 frames, teto de efeitos simultâneos, **resolução dinâmica** (começa até 1,8×, baixa se o FPS cair, sobe se sobrar).
- Cena inicial medida: de ~485–505 draw calls / 132–138 mil triângulos para ~399–423 calls / 74–78 mil triângulos.
- **Sombras mais bonitas**: mapa 2048 mantido, câmera de sombra mais apertada seguindo o jogador, bias/normalBias/radius ajustados (sombra mais macia e limpa).
- **Gráficos**: luz hemisférica mais forte, luz de preenchimento azul, luz quente pontual, exposição um pouco maior.

## Auditoria e testes
- Erros achados e corrigidos na auditoria: entrega no lugar certo bloqueada pelo cooldown de ataque; contagem de primos podia mostrar 8 de 7 (Yang); rejogar capítulo podia regredir o "Continuar"; primo de apoio de capítulo futuro ao rejogar; pista 1 da Clip coletada sozinha ao nascer; resize resetava a resolução dinâmica; rolagem do menu escondia o título da vitória.
- Playthrough automatizado completo (Playwright/Chromium): **78 verificações aprovadas, zero erros de console/página** (`testes/ultimo-teste.txt`) — apresentação, menu, controle nativo + Gamepad API (menu e gameplay, toque some com controle), botões sem sobreposição, teclado, pulo, troca, chuva, pausa, analógico flutuante, os 7 capítulos inteiros (3 pistas → enfraquecer → Gantu rouba → derrotar Gantu → lugar certo → próximo libera), clones do Leroy, vitória só no fim, jogar novamente, corrida acelerando suave e tela de capítulos após recarregar. Capturas em `testes/capturas/` inspecionadas (menu, rastreamento, Gantu, Angel, Leroy, capítulos, vitória).
- FPS do teste headless (SwiftShader, renderização por software) ficou ~3–6 e **não** representa a GPU do Redmi; nenhum número de FPS do celular é afirmado.

## APK
- `LiloStitch3D-Kauai-3.0.0.apk`, pacote `br.com.leaozinho01.lilostitch3d`, versionCode 3 / versionName 3.0.0, Android 5.0+ (API 21), alvo API 34, 279.216 bytes.
- **Mesma assinatura da v1/v2** (certificado SHA-256 `44f16c89e4a529c96a0964c39d487e3aa681266ff9b5ede2951464d800173a5e`): instala por cima da v2. Assinatura v1+v2+v3 verificada, zipalign OK, `game.js` dentro do APK idêntico ao testado.
- SHA-256 do APK: `5736cef4e0668b4eb3a14789291e6c8b8e759cb76b192125e8dead666d937a98`.
- Limite honesto: sem emulador/controle físico aqui; confirmação final no Redmi Note 13 do Lucas (instalação por cima, controle menu+gameplay, FPS, corrida sem travamento, sombras e duração dos capítulos).

---

# Lilo & Stitch 3D — Kauai — v2.0.0 (20/12/2026)

Correções do print do Lucas (Ato 3, Angel a 34,8 m):
- **Ação não atacava de perto**: alcance era 4,8 m e o experimento fugia rápido, então a mensagem "chegue mais perto" aparecia mesmo colado. Agora alcance 9,5 m, o personagem avança até o experimento ao apertar Ação, o experimento foge bem mais devagar e para de fugir quando você chega perto, botão Ação fica **verde** quando está no alcance e a mensagem diz quantos metros faltam. Apoio do primo: 15→18 m.
- **Botões sobrepostos**: pause saiu de cima do "Primo apoio"; agora grade 3×2 sem sobreposição (Trocar/Primo/Pausa em cima, Correr/Pular/Ação embaixo), conferido por teste automático de caixas.
- **Mais nítido/bonito**: antialias sempre ligado, resolução até 2× a densidade da tela (antes 1,35×), sombras 2048, céu em degradê, nuvens, textura procedural de grama/areia, flores, modelos com mais segmentos.
- **Personagens pesquisados** (sprites/descrições da série): Angel menor que o Stitch, marca de coração invertido lavanda nas costas, V branco no peito, antenas longas; Leroy nariz mogno, orelhas franzidas, dentes amarelos; Lilo sandálias azuis e muʻumuʻu vermelho de folhas brancas; Sparky/Richter/Yin/Yang conforme a série.
- **Notificações**: permissão POST_NOTIFICATIONS pedida ao abrir (Android 13+).
- Auditoria: código inteiro relido; teste completo **54 verificações, zero erros** (inclui botões sem sobreposição e ação acertando com avanço), playthrough dos 5 encontros, controle menu+gameplay, salvamento.
- APK `LiloStitch3D-Kauai-2.0.0.apk`, versionCode 2, mesma assinatura da v1 (instala por cima, progresso mantido), 265 KB, SHA-256 `aa2a30683d9cc8b95f3fc484d67e1ffea340ede7a52c6b8e3ccba761608f964a`.
- Limite honesto: sem emulador/controle físico aqui; confirmação final no Redmi Note 13 do Lucas.

---

# Lilo & Stitch 3D — Protocolo Ohana de Kauai

## Entrega

- APK Android: `LiloStitch3D-Kauai-1.0.0.apk`
- Pacote: `br.com.leaozinho01.lilostitch3d`
- Versão: 1.0.0 (versionCode 1)
- Android mínimo: 5.0 (API 21); alvo API 34
- Orientação: paisagem
- Permissão: somente vibração
- Internet: não precisa; Three.js, código, estilo e sons sintetizados vão dentro do APK
- Tamanho: 265 KB
- SHA-256: `8426f897911501a67380c916683f3b31e24a026ecc786211a69901ffa1999a29`

## O que foi corrigido do HTML original

O código enviado dependia de CDN, só tinha teclado, não tinha menu, pausa, salvamento, colisões, animações de membros, IA/poderes dos experimentos, clones do Leroy nem controles móveis/gamepad. Também anunciava escalada/bola sem implementar, usava modelos genéricos em forma de esfera/dodecaedro, repetia ações ao segurar tecla, deixava teclas presas ao perder foco, tinha HUD grande demais para celular e informava lugares/poderes de forma imprecisa.

A versão Android foi reconstruída mantendo a ideia dos quatro atos e corrigindo esses pontos:

- apresentação em 4 telas, menu, pausa, vitória, guia de personagens e tela de teste de controles;
- analógico virtual flutuante na metade esquerda e botões transparentes de pular, ação, trocar, primo, correr e pausa;
- gamepad reconhecido no menu e no gameplay por ponte nativa Android e Gamepad API: D-pad/analógico navega, A confirma/pula, B volta/chama primo, X ação, Y troca, RT/RB corre, Select chuva e Start pausa;
- botões de toque somem quando um controle conecta e voltam ao desconectar;
- teclado completo para teste/PC;
- progresso salvo no aparelho, continuar aventura e reiniciar encontro;
- colisões, limites da ilha, seguidor, câmera responsiva, seta de objetivo e distância;
- poderes próprios: choque do Sparky, terremoto do Richter, água da Yin, canto da Angel e clones/golpes do Leroy;
- apoio dos primos resgatados, pânico com consequência, chuva tropical e final com “Aloha ʻOe”;
- musiquinha instrumental original sintetizada no menu, sem voz e sem arquivo da série; efeitos sintetizados de menu, pulo, ataque, choque, terremoto, água, canto, resgate e vitória durante a jogatina.

## Personagens pesquisados e modelados

- Stitch: azul, orelhas grandes com interior rosa, olhos pretos, nariz azul-marinho, barriga azul-clara, garras, rabo, antenas, espinhos e braços extras retráteis ao atacar.
- Lilo: cabelo preto comprido, olhos castanhos, muʻumuʻu vermelho com desenhos claros, sandálias e flor no cabelo.
- Sparky (221): amarelo-claro, antenas bifurcadas, olhos azul-escuros, nariz marrom e rabo em Z; lugar certo no farol de Kīlauea.
- Richter (513): roxo, quadrúpede tipo anquilossauro, barriga lavanda, chifre, espinhos e rabo enorme triangular; sacode milk-shakes na barraca de aluguel.
- Yin (501): azul-esverdeada tipo polvo/lula, três tendrils e oito tentáculos-mangueira; cria ilha nova com Yang (502), que aparece depois do resgate.
- Angel (624): rosa, antenas longas com pontas violeta, orelhas arredondadas, cílios, nariz roxo e marca clara no peito; canto de reversão e reverso.
- Leroy (629): clone vermelho do Stitch, barriga bege, dentes amarelos, orelhas franzidas, garras pretas, antenas/espinhos/braços extras e clones; não é reabilitado e é contido após “Aloha ʻOe”.

O guia dentro do jogo também inclui Yang, Jumba, Pleakley, Nani, David, Gantu e Reuben.

## Testes

- Sintaxe JavaScript com `node --check`.
- Compilação Java/Android, `aapt2`, D8, zipalign e assinatura verificados pelo `build-apk.sh`.
- Playwright/Chromium em viewport de celular paisagem, com capturas em `testes/capturas/`.
- Roteiro automatizado em `testes/teste-jogo.py`: apresentação, menu, ponte nativa de gamepad, Gamepad API, toque, teclado, pausa, chuva, troca de personagem, apoio do primo, cinco encontros, clones do Leroy, vitória, jogar novamente, salvamento e continuar após recarregar.
- Resultado final em 2026-12-20: **52 verificações aprovadas, zero erros de console/página** (`testes/ultimo-teste.txt`). Capturas inspecionadas visualmente: menu, gameplay, Angel, Leroy e vitória.
- Otimização: geometria reduzida de cerca de 280 mil para cerca de 77 mil triângulos na cena inicial. O FPS do Chromium headless com SwiftShader (renderização por software) não representa o desempenho da GPU do Redmi.

Limite honesto: não há emulador Android nem o controle físico do Lucas neste ambiente. O APK foi compilado/assinado e o jogo foi jogado até o fim no Chromium com gamepad simulado nas duas rotas; a confirmação final de instalação, desempenho e nome/botões do controle físico precisa ser no Redmi Note 13 dele.
