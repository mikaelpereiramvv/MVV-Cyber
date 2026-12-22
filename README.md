# MVV Cyber • Operação Escudo Verde

A campanha **Carga 047** começa antes da saída do primeiro caminhão. Uma falsa entrega, um e-mail, um aplicativo, pedidos de login e um áudio contradizem os registros do turno. Examine os dados e decida como responder. No fim, monte o relato de incidente.

## Para jogar

Abra a página inicial. A investigação funciona sem câmera, aplicativo instalado ou conta. Cada decisão insegura abre uma etapa de recuperação. O diário distingue decisões seguras de primeira das corrigidas. Ao avançar, o navegador salva apenas os índices das escolhas já concluídas. Para outra pessoa usar o mesmo dispositivo, escolha **Recomeçar** na capa e confirme. O resultado é educativo e local.

O modo **Maquete 3D** conserva a experiência anterior, com nove casos independentes, vozes, cartilha, pinos de investigação, resposta a incidentes e realidade aumentada opcional. A sessão da maquete recomeça ao recarregar. **Vídeos** permite conferir os cinco clipes silenciosos sem precisar errar de propósito.

## Publicação no GitHub Pages

1. Use a branch `jogo/carga-047` com os arquivos na raiz. Em outro repositório, extraia o ZIP e suba o conteúdo completo, incluindo a pasta de recursos.
2. Abra **Settings → Pages → Build and deployment**. Selecione **Deploy from a branch**, a branch do jogo e **/ (root)**. Salve.
3. Acesse o endereço indicado pelo GitHub ao terminar a publicação. Confira a galeria e entre na investigação.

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

- Execute `node tests/campanha.cjs` para validar os percursos da campanha sem instalar dependências.
- Em uma máquina com Chrome, instale o Playwright com `npm install --no-save playwright@1.56.1`. Com o servidor rodando, execute `node tests/browser.cjs`. O teste usa 390 e 1366 pixels, reprodução de vídeo, persistência e WebGL. Para mudar o endereço, defina `BASE_URL` com a barra final.
- Verifique os cinco vídeos na rede e no aparelho de destino. A galeria e a maquete usam os mesmos MP4 em H.264 Main, 4:2:0, com metadados no início. O navegador pode exigir um toque para reproduzir, especialmente com movimento reduzido. Em falha de decodificação há uma imagem de reserva. Na maquete, use **Fichas → Portaria · Cancela** para conferir a cena de acesso.
- Para o servidor, consulte [IMPLANTACAO.md](IMPLANTACAO.md). A câmera da maquete depende de HTTPS ou localhost e do suporte do dispositivo. A simulação não envia dados à TI.

## Referências de aprendizagem

As cenas e os ramais são fictícios. As imagens da campanha são ilustrações geradas para o jogo. Em incidentes reais, siga os procedimentos e canais oficiais da empresa.

- [GSI — Fadiga de autenticação](https://www.gov.br/gsi/pt-br/seguranca-da-informacao-e-cibernetica/osic/osic-11-2023)
- [Microsoft — Investigação de consentimento de aplicativo](https://learn.microsoft.com/pt-br/security/operations/incident-response-playbook-app-consent)
- [Ministério das Comunicações — Identificação de phishing](https://www.gov.br/mcom/pt-br/noticias/2026/copy_of_julho/ataque-phishing-como-identificar-tentativas-de-fraude-na-internet)
