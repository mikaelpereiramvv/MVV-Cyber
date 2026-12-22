// Roteiro de ficção. Horários, ramais, pessoas, arquivos e endereços são elementos da simulação.
const ROTEIRO=[
{
 hora:'05:12',titulo:'A segunda via', documento:'Caixa de entrada', icone:'mail',
 abertura:'A troca de turno é às seis. A ordem 318 autorizava a manutenção da balança, mas ninguém pediu uma segunda via. Agora o comprovante de Júlia está em mais duas caixas de entrada.',
 falas:[
  ['Júlia • Bloco H','Eu reconheci a assinatura do Paulo. A gente tinha acabado de falar sobre a balança. Quando vi a cobrança, achei que ele tinha esquecido de me avisar da multa.'],
  ['Paulo • Compras','Multa? A ordem 318 é uma visita técnica, sem cobrança. Enviei só a agenda das seis pelo endereço que termina em serrote.example.'],
  ['Ana • Segurança da informação','Tenho os dois originais. Marque a mensagem que devo colocar em quarentena nas outras caixas. Você consegue conferir o nome completo do anexo sem abri-lo.']
 ],
 tarefa:'Selecione o e-mail suspeito e envie o original à TI.',
 falha:'Paulo confirmou o agendamento pelo ramal de Compras. A equipe devolveu essa mensagem à caixa. Confira o domínio inteiro e a última extensão do outro anexo.',
 acerto:'A TI recolheu as cópias antes que os outros destinatários abrissem o programa. Há um segundo detalhe. O remetente pediu que as respostas fossem para uma conta chamada plantao318.',
 ponte:'Sérgio chama no rádio. O celular dele está vibrando e alguém se apresenta como suporte da ordem 318. Só uma equipe móvel está livre.',
 destinos:{
  blocoH:['Apoiar Sérgio','A equipe cancela um dos três pedidos de acesso.','Sérgio encontrou o técnico na porta do Bloco H. Um dos três pedidos já foi bloqueado.'],
  usina:['Proteger a usina','Uma barreira impede que o próximo incidente alcance a usina.','A usina confirmou a barreira. Uma tentativa de acesso tardia não abrirá outro foco lá.']
 }
},
{
 hora:'05:21',titulo:'A chamada que não fiz',documento:'Sessões da conta',icone:'phone',
 abertura:'A conta que administra as escalas também aprova visitas técnicas. Antes do primeiro pedido de login, uma sessão já estava aberta. Sérgio não sabe de onde ela veio.',
 falas:[
  ['Sérgio • Supervisão','Estão dizendo que preciso aprovar uma vez para cancelar as outras. A pessoa sabe meu nome, a hora da troca e até o número da ordem.'],
  ['Júlia • Bloco H','Ela usou o nome do Paulo comigo também. Quando liguei pelo ramal de sempre, ele estava em reunião.'],
  ['Sérgio • Supervisão','Meu único acesso de hoje foi no terminal H-04, às 04:50. O tablet está no armário desde ontem. Estou com a TI na linha.']
 ],
 tarefa:'Compare os acessos com o relato de Sérgio. Encerre a sessão que ele não reconhece.',
 falha:'O acesso legítimo foi interrompido. Sérgio refez a identificação com a TI. A sessão desconhecida continua aberta. Compare o equipamento e o horário.',
 acerto:'A TI encerrou a sessão indevida e iniciou a recuperação da conta. No histórico há um pedido anterior para compartilhar a escala dos prestadores. O destinatário é plantao318.',
 ponte:'Sabrina recebeu uma solicitação para liberar a lista de entrada. No laboratório, o responsável pelos registros quer antecipar uma cópia de segurança.',
 destinos:{
  recepcao:['Conter o envio','A equipe reduz pela metade a velocidade da saída de dados.','Sabrina já tem apoio na recepção. O envio externo caiu para metade da velocidade.'],
  lab:['Preservar registros','Uma cópia extra poderá salvar 25 minutos de registros no fim do turno.','O laboratório reservou uma cópia das 05:30. A recepção ainda precisa de você.']
 }
},
{
 hora:'05:32',titulo:'Quem recebeu a escala',documento:'Relato restrito',icone:'paper',
 abertura:'O link da escala circula fora da mina. A lista inclui os horários de chegada e a empresa de cada visitante. A equipe de ônibus precisa saber se a recepção já pode liberar o pessoal.',
 falas:[
  ['Sabrina • Recepção','O recado veio da conta do Sérgio. Eu achei que era ele. Está na minha frente o botão que usei para compartilhar. Eu devia ter conferido.'],
  ['Ana • Segurança da informação','Obrigada por avisar, Sabrina. Não apague nada. Precisamos do horário, dos tipos de dados envolvidos e das medidas que já tomamos.'],
  ['Lucas • Portaria','Tem um homem na fila com o nome de uma das empresas da escala. Ele quer saber qual catraca dá acesso à balança.']
 ],
 tarefa:'Monte o chamado com os três registros solicitados. Preserve os originais e limite os dados enviados.',
 falha:'A revisão segurou o envio. O chamado precisa da linha do tempo, das categorias de dados e das medidas adotadas. Não anexe a lista nominal nem segredos de acesso.',
 acerto:'Chamado recebido sem expor a lista de novo. A triagem encontrou um acesso de plantao318 antes do bloqueio. A portaria recebeu um alerta sobre a falsa equipe de manutenção.',
 ponte:'Um visitante se aproxima com uma caixa nas mãos. O responsável pela visita está do outro lado da mina. A equipe móvel pode ajudar por uma das duas pontas.',
 destinos:{
  portaria:['Reforçar a catraca','Lucas ganha mais 25 segundos para impedir a entrada.','Um segundo vigilante assumiu a fila. Lucas ganhou 25 segundos para cuidar da catraca.'],
  recepcao:['Validar o contato','A recepção confere o ramal e prepara a ligação para o responsável.','Sabrina consultou o diretório e deixou o número de Paulo pronto para discar.']
 }
},
{
 hora:'05:41',titulo:'O visitante das seis',documento:'Ramal da portaria',icone:'badge',
 abertura:'O visitante mostra no celular uma imagem da ordem 318. A foto do documento parece legítima. Ele pede para passar junto com Lucas e oferece o telefone do suposto supervisor.',
 falas:[
  ['Visitante • Interfone','A balança vai parar se eu não chegar agora. Está aqui o número do Paulo na minha mensagem. Liga que ele resolve.'],
  ['Lucas • Portaria','O crachá dele venceu ontem. Na agenda aparece a empresa, mas não o nome dele. A caixa tem a mesma identificação da ordem de serviço.'],
  ['Sabrina • Recepção','Na fila estão ouvindo a conversa. Faça a confirmação em particular. Deixei o diretório da empresa e a mensagem em campos separados.']
 ],
 tarefa:'Confirme a visita com Paulo por um contato independente. Use o telefone simulado.',
 falha:'A pessoa no número indicado pelo visitante confirmou tudo sem consultar a agenda. Você ainda está falando com quem fez o pedido. Use o diretório da empresa.',
 acerto:'Paulo atende pelo diretório. “Minha equipe ainda está no ônibus. Não mandei ninguém com uma caixa.” Lucas chama a segurança e informa que João encontrou um pendrive no pátio antes da chegada do visitante.',
 ponte:'João interrompe a chamada. “Já conectaram o pendrive. O histórico da portaria está desaparecendo.” O laboratório usa uma cópia sincronizada desse registro.',
 destinos:{
  portaria:['Priorizar os acessos','Contém a saída da portaria para outros setores. A cópia do laboratório ainda está em risco.','A equipe travou a propagação a partir da portaria. O laboratório continua expondo a rede.'],
  lab:['Proteger a cópia','Contém a saída do laboratório para outros setores. A portaria ainda pode propagar o ataque.','A equipe bloqueou as conexões externas do laboratório. A portaria ainda pode espalhar a perda.']
 }
},
{
 hora:'05:48',titulo:'Doze minutos para a troca',documento:'Histórico de cópias',icone:'lock',
 abertura:'A equipe das seis já está na entrada. O livro de acessos ficou em branco e o laboratório começou a repetir as exclusões. Até a conferência terminar, Lucas registra as entradas em papel.',
 falas:[
  ['João • Portaria','No pendrive estava escrito “OS 318 • leitores”. Quando me chamaram, o computador já tinha parado de responder. Eu devia ter avisado assim que achei a mídia.'],
  ['Carla • Laboratório','O primeiro apagamento confirmado aconteceu às 05:43. A cópia automática seguinte já estava incompleta. Separei os horários e os resultados da verificação.'],
  ['Ana • Segurança da informação','Isole os dois focos com a equipe antes de recuperar os registros. Precisamos da cópia verificada mais recente anterior ao apagamento. Vamos testá-la em ambiente separado.']
 ],
 tarefa:'Deslize pela linha do tempo e peça à TI que teste a última cópia íntegra anterior às 05:43.',
 falha:'Essa cópia ainda tem uma lacuna, não foi validada ou é antiga demais. Confira a hora do primeiro apagamento e o selo de verificação. Nenhum registro foi substituído.',
 acerto:'A TI recuperou a cópia em ambiente separado e conferiu as diferenças com o livro em papel. Paulo chega com a equipe verdadeira. No rádio, Júlia reconhece a voz dele pela primeira vez nesta manhã.',
 ponte:'Às seis, a supervisão recebe o turno e os registros preservados. O número 318 ligava os incidentes. Quem o citava conhecia a rotina, mas isso nunca comprovou a identidade de ninguém.',
 destinos:{}
}
];
if(typeof module!=='undefined')module.exports=ROTEIRO;
