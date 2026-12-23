# Operação Escudo Verde na intranet

Publique todos os HTML, CSS, JS e SVG da raiz e a pasta `assets/` completa, preservando os caminhos relativos. A campanha em primeira pessoa está em `index.html`. O plantão tático fica em `index.html?tatico` e usa `turno.html?plantao` para exibir a maquete do próprio site. Permita o carregamento de quadros da mesma origem. A maquete clássica fica em `turno.html`. Consulte o [guia de publicação](README.md). A aplicação pode ficar em um subdiretório, por exemplo `/treinamentos/escudo-verde/`. O servidor entrega arquivos estáticos. O motor Three.js r128, as fontes, imagens, vídeos e vozes acompanham o jogo. Os endereços suspeitos nas telas de investigação fazem parte da simulação.

## O que conferir no servidor

| Recurso | Condição de operação |
| --- | --- |
| Modo 3D | Navegador com WebGL habilitado. A montagem e a renderização da mina usam os recursos gráficos do aparelho. |
| Câmera | Use HTTPS com certificado confiável pelos aparelhos da empresa. O navegador solicita permissão. Sem câmera, o jogo oferece a exploração 3D. |
| Realidade aumentada | A ancoragem nativa requer suporte simultâneo a sessão imersiva, detecção de superfícies e interface HTML sobre a cena. A alternativa com vídeo e orientação do aparelho oferece uma aproximação visual. |
| Portal corporativo | Prefira abrir o jogo diretamente. Se o portal incorporar um iframe, confira as permissões de câmera, sensores e XR no portal e no navegador. |
| Distribuição | Habilite compressão no HTML, JS e CSS. Preserve os tipos MIME dos arquivos, inclusive WebP, WOFF2, MP3 e MP4. Verifique a reprodução de vídeo e áudio na rede corporativa. O HTML usa scripts e estilos embutidos e imagens de dados, o que exige compatibilidade com a política de conteúdo do portal. |
| Sessão | A campanha em primeira pessoa conserva as decisões somente durante a partida. O plantão tático salva o recorde local e recomeça ao recarregar. A investigação opcional salva capítulos concluídos no navegador. Na maquete, pontuação e certificado são locais e recarregar a página inicia outro turno. Não há autenticação, histórico por empregado, sincronização entre aparelhos ou registro de conclusão no servidor. |
| Aceite em campo | Em aparelhos corporativos, confira a leitura das pistas, a resposta ao toque, o tempo até habilitar a entrada, a permissão de câmera, a ancoragem, o áudio e o retorno à partida depois de trocar de aplicativo. |

## Verificação da campanha em primeira pessoa

1. Abra o rádio, confira a fala de Sérgio e entre na caixa de Júlia. Confira que o anexo ainda está intacto.
2. Compare o caminho de denúncia da cobrança com o de abertura do anexo em outra partida. No segundo, observe o contador crescer, pause e confira se ele para. Retome e comunique a TI.
3. Conclua as cinco cenas. Confira se o relatório guarda o impacto e as consultas da partida. Repita em uma tela pequena.

## Verificação do modo clássico

1. Abra a página na intranet com acesso à internet externa bloqueado. Selecione **Modo clássico**. Entre sem câmera, ouça o briefing e inicie o turno.
2. Abra um pino ou use **Fichas**. Inspecione uma pista e escolha uma resposta. Conclua a segunda decisão daquele caso.
3. Após a primeira investigação, atenda à chamada da balança. Compare o pedido de mudança de destino com o tíquete e confirme por um canal independente.
4. Em outro caso, escolha uma resposta insegura. Confira o impacto, acione a TI e complete as três etapas de resposta.
5. Feche os nove casos, confira o certificado e reinicie a partida. Repita a entrada pelo botão de câmera com a permissão concedida e recusada.

As imagens da cava e da balança são ilustrações geradas para o jogo. Representam ambientes de mineração e não constituem registro fotográfico da Mina Serrote.

[Requisitos de câmera](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia) · [Compatibilidade e recursos de sessões XR](https://developer.mozilla.org/en-US/docs/Web/API/XRSystem/requestSession)

## Diagnóstico de vídeo

Os MP4 não são embutidos. Confira na aba Rede se cada pedido aponta para a pasta de mídia e retorna o vídeo, sem página de login nem redirecionamento ao HTML. O servidor deve responder com o tipo video/mp4. O exemplo abaixo pede os primeiros cem bytes. O Nginx deve responder com HTTP 206, Content-Range e o tipo do vídeo.

```sh
curl -sS -r 0-99 -D - http://127.0.0.1:8080/assets/media/0096395bb45fe708.mp4 -o /dev/null
```

Repita pela URL do proxy. Se apenas o proxy falhar, confira se encaminha Range e preserva os cabeçalhos de resposta. Ao substituir uma edição anterior, atualize o conjunto completo e invalide o cache dos arquivos antigos no proxy.
