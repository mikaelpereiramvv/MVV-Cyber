# MVV Cyber • Operação Escudo Verde

## Campanha em primeira pessoa

Abra **index.html** e escolha **Atender o rádio**. Sérgio apresenta a campanha de golpes em áudio e texto. Ao escolher **Abrir meu e-mail**, você assume o lugar de Júlia antes de qualquer arquivo ser aberto.

| Horário | Colega | Sua tarefa |
| --- | --- | --- |
| 05:12 | Júlia | Resolver duas mensagens sobre a visita e confirmar a agenda. |
| 05:21 | Sérgio | Entrar no computador de trabalho e atender os pedidos do autenticador. |
| 05:32 | Sabrina | Conferir destinatários e permissões para compartilhar a escala. |
| 05:41 | Lucas | Conferir as visitas no diretório, no livro e na catraca. |
| 05:48 | João | Lidar com uma mídia encontrada na guarita e fechar o livro de entradas. |

A análise acontece sem limite de tempo. Durante a leitura, o rádio pode trazer uma nova mensagem. Quando uma decisão provoca um incidente, a tela muda e um contador mostra o impacto até a intervenção do jogador ou o limite simulado. A pausa interrompe a contagem. A resposta de Carlos só aparece após a contenção nos casos com gravação disponível.

As escolhas alteram as cenas seguintes. Um acesso indevido à conta de Sérgio acrescenta um destinatário ao rascunho de Sabrina. Um visitante que entrou sem autorização deixa um registro adicional para João. O balanço das seis mostra as ações, as consultas e os erros, mesmo depois da recuperação. Recarregar a página reinicia a partida.

A campanha usa contas e dados fictícios. Ela não pede credenciais, executa anexos, envia e-mails ou controla aparelhos reais.

## Plantão tático

Para jogar a campanha anterior, escolha **Plantão tático** na capa e depois **Atender o rádio** e **Assumir o plantão**.

- Acione a TI pelo rádio. Os círculos vermelhos indicam os terminais comprometidos. O ataque avança pelas linhas até os alvos amarelos. Toque nos destinos para protegê-los durante o deslocamento da equipe. Com a TI conectada, toque nos focos vermelhos para coordenar o isolamento com a equipe autorizada.
- Depois de acionar a equipe, abra **Rádio e registros**. A maquete continua visível e o tempo da simulação avança a 20% da velocidade normal durante a leitura. Feche o painel para voltar aos dispositivos. Depois de conter os focos, você tem tempo livre para concluir os registros.
- Confira a origem de um e-mail, compare sessões abertas, monte um relato restrito, confirme uma visita por ramal e teste uma cópia de segurança. As conversas no rádio são transcrições fictícias. O painel dá retorno e permite corrigir erros.
- Ao fim de cada uma das quatro primeiras ocorrências, escolha um destino na maquete ou no painel e confirme **Enviar equipe**. Seu reforço afeta o restante da história. Não há avanço automático.
- Antes da primeira propagação ou agravamento há de 41 a 55 segundos de simulação, dependendo da ocorrência. Um reforço na portaria estende o prazo dela para 73 segundos. A pausa permite reduzir novamente a velocidade pela metade. Ao trocar de aba, o jogo pausa. Se a integridade zerar, retome a ocorrência com reforço.
- O placar considera a integridade, as barreiras preventivas, os agravamentos e as correções. O tempo de leitura não gera desconto direto de pontos. O ritmo reduzido fica fora do recorde.
- A maquete carrega sobre o mapa tático. Se o dispositivo não oferecer WebGL, o mapa mantém a partida jogável. A câmera fica reservada ao **Modo clássico**.
- Em um caso real, siga as orientações locais e comunique a equipe responsável. A intervenção nos terminais é representada do ponto de vista da TI. O jogo não coleta credenciais nem aciona sistemas da empresa.

O modo clássico mantém os nove casos com realidade aumentada opcional. A investigação anterior fica disponível em [Carga 047](investigacao.html), separada do plantão. As pontuações ficam no navegador. O plantão recomeça ao recarregar a página.

## Publicação no GitHub Pages

1. Use a branch `jogo/ataques-ao-vivo` com os arquivos na raiz. Em outro repositório, extraia o ZIP e suba o conteúdo completo, incluindo a pasta de recursos.
2. Abra **Settings → Pages → Build and deployment**. Selecione **Deploy from a branch**, a branch do jogo e **/ (root)**. Salve.
3. Acesse o endereço indicado pelo GitHub ao terminar a publicação. Confira a galeria e abra o e-mail de Júlia.

O projeto usa caminhos relativos. A página inicial e os recursos devem ficar juntos. Revise a visibilidade do site antes de publicar. O Pages pode expor o conteúdo mesmo a partir de um repositório privado e sua disponibilidade depende do plano. A publicação interna também pode ser feita pelo Docker. [Documentação do GitHub Pages](https://docs.github.com/pt/pages/getting-started-with-github-pages/creating-a-github-pages-site).

## Publicação pelo Docker

Com Docker e Compose, execute na pasta extraída.

```sh
docker compose up -d --build
docker compose ps
```

Acesse http://127.0.0.1:8080/ no host. O serviço fica em loopback por padrão. Para uma porta diferente, execute `MVV_PORTA=8088 docker compose up -d --build`. Para a intranet, prefira o proxy HTTPS da empresa apontando para a porta local. A variável `MVV_IP` aceita o endereço da interface desejada. Para parar, use `docker compose down`.

Um servidor estático também funciona. Para uma prévia local sem Docker, execute `python3 -m http.server 8080 --bind 127.0.0.1` na raiz e abra o endereço acima.

## Verificação da entrega

- Execute `node tests/plantao.cjs` e `node tests/campanha.cjs` para validar os percursos da campanha sem instalar dependências.
- Em uma máquina com Chrome, instale o Playwright com `npm install --no-save playwright@1.56.1`. Com o servidor rodando, execute `node tests/colega.cjs`, `node tests/tempo-real.cjs` e `node tests/browser.cjs`. A campanha em primeira pessoa tem testes de prevenção e recuperação nas larguras de 320, 390, 960 e 1366 pixels. Os demais testes cobrem vídeos, persistência e WebGL. Para mudar o endereço, defina `BASE_URL` com a barra final.
- Verifique os cinco vídeos na rede e no aparelho de destino. A galeria e a maquete usam os mesmos MP4 em H.264 Main, 4:2:0, com metadados no início. O navegador pode exigir um toque para reproduzir, especialmente com movimento reduzido. Em falha de decodificação há uma imagem de reserva. Na maquete, use **Fichas → Portaria · Cancela** para conferir a cena de acesso.
- Para o servidor, consulte [IMPLANTACAO.md](IMPLANTACAO.md). A câmera da maquete depende de HTTPS ou localhost e do suporte do dispositivo. A simulação não envia dados à TI.

## Referências de aprendizagem

As cenas e os ramais são fictícios. As imagens da campanha são ilustrações geradas para o jogo. Em incidentes reais, siga os procedimentos e canais oficiais da empresa.

- [GSI — Fadiga de autenticação](https://www.gov.br/gsi/pt-br/seguranca-da-informacao-e-cibernetica/osic/osic-11-2023)
- [Microsoft — Investigação de consentimento de aplicativo](https://learn.microsoft.com/pt-br/security/operations/incident-response-playbook-app-consent)
- [Ministério das Comunicações — Identificação de phishing](https://www.gov.br/mcom/pt-br/noticias/2026/copy_of_julho/ataque-phishing-como-identificar-tentativas-de-fraude-na-internet)
