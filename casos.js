// Cada ocorrência cruza dados simulados. A primeira opção no arquivo é a segura.
// A interface embaralha as respostas e mantém a ordem se o jogador retornar.
const casos = [
{
  hora:'05:42', lugar:'Portaria', foto:'cena-3', titulo:'O homem da caixa',
  fala:'“É só deixar esse leitor na balança. A Lia pediu pra entregar antes de sair a carga 047.”',
  relato:'O visitante sabe o número da carga. Com as mãos ocupadas, pede que você passe o seu crachá por ele.',
  fonte:'Controle de acesso', icone:'badge', pedido:'Confira os dois registros que permitem validar a visita.',
  pistas:[
    ['Etiqueta da caixa','Leitor óptico • 047','O número confere com a viagem. Qualquer pessoa que viu a etiqueta pode repeti-lo.'],
    ['Credencial','Crachá de visitante','O passe venceu ontem às 18h. O leitor recusou a entrada.'],
    ['Agenda da balança','Entregas previstas','Nenhuma entrega agendada. Lia não registrou uma visita para hoje.']
  ], chaves:[1,2],
  pergunta:'O que você faz na catraca?',
  acoes:[
    ['Manter a entrada fechada e chamar a recepção para validar a visita.','A recepção contata Lia pelo ramal cadastrado. Ela não pediu leitor algum. Ao sair, o homem deixa a caixa.'],
    ['Passar meu crachá e acompanhar a entrega até a balança.','A entrada ficou no seu nome. O visitante chegou a ver os documentos da balança antes de ser abordado.'],
    ['Anotar o nome dele e abrir a passagem de serviço.','Um nome anotado não confirma identidade. O visitante entrou sem uma autorização válida.']
  ],
  resgate:['Avisar a segurança patrimonial e relatar a entrada e o horário.','Seguir o visitante sozinho e tentar recuperar a caixa.','A equipe responsável pode verificar as câmeras e localizar o visitante sem colocar você em risco.'],
  tema:'Carona de acesso', licao:'Cada pessoa entra com a própria autorização. Conhecer detalhes internos não comprova identidade.',
  fecho:'A segurança guarda a caixa. Na etiqueta há também um endereço de e-mail da expedição.'
},
{
  hora:'05:49', lugar:'Expedição', foto:'cena-0', titulo:'A segunda via',
  fala:'“A etiqueta saiu errada. O novo destino está no comprovante. Abra antes da pesagem.”',
  relato:'Chega uma mensagem à caixa da expedição. Ela cita a mesma carga e traz o logotipo da transportadora.',
  fonte:'Correio da expedição', icone:'mail', pedido:'Abra os detalhes dos campos e localize os dois sinais de fraude.',
  pistas:[
    ['De','Rota Sul • Despacho','O remetente é carga@rota-sull.example. No cadastro consta rota-sul.example, com apenas um “l” no fim.'],
    ['Assunto','Reenvio • Carga 047','O número é o mesmo da etiqueta. Ainda não sabemos como ele circulou.'],
    ['Anexo','Segunda_via.pdf…','Nome completo no painel de detalhes — Segunda_via.pdf.exe. A última extensão indica um programa.']
  ], chaves:[0,2],
  pergunta:'Como tratar a segunda via?',
  acoes:[
    ['Reportar o e-mail sem abrir o anexo e consultar a transportadora pelo cadastro.','O contato cadastrado confirma que não houve reenvio. A TI recebe o e-mail original para investigar.'],
    ['Responder ao remetente pedindo que confirme se enviou o arquivo.','Quem enviou a mensagem confirma tudo e insiste na abertura. A resposta veio do mesmo endereço suspeito.'],
    ['Abrir o comprovante no computador reserva da expedição.','O programa começa a bloquear os arquivos do computador reserva. A equipe perde acesso às cópias locais.']
  ],
  resgate:['Parar de interagir e informar à TI o horário, a mensagem e o que fiz.','Apagar a mensagem e aguardar outra cópia do documento.','A TI precisa saber o que aconteceu para avaliar a exposição e proteger outros destinatários.'],
  tema:'Phishing com anexo', licao:'Confira o endereço completo e a extensão final. Valide pedidos por um contato que você já conhece.',
  fecho:'Outra pessoa recebeu uma versão sem anexo. Desta vez, há um convite para visualizar a rota.'
},
{
  hora:'05:54', lugar:'Pátio', foto:'cena-1', titulo:'Só para visualizar',
  fala:'“Não baixei nada. Abriu a tela de sempre, pedindo autorização. Posso aceitar?”',
  relato:'Beto mostra o tablet. Um aplicativo chamado Rota Express promete mostrar o mapa da 047 dentro do navegador.',
  fonte:'Solicitação de acesso', icone:'lock', pedido:'Marque as duas permissões que expõem a caixa de correio.',
  pistas:[
    ['Identidade','Exibir nome do perfil','O nome identifica o usuário. Ainda é preciso verificar se o aplicativo é autorizado.'],
    ['Mensagens','Ler todos os e-mails','O mapa teria acesso inclusive a conversas e documentos confidenciais.'],
    ['Envio','Enviar em seu nome','O aplicativo poderia escrever para colegas se passando pelo titular.']
  ], chaves:[1,2], marcar:true,
  pergunta:'O que você orienta Beto a fazer?',
  acoes:[
    ['Recusar o acesso e consultar a TI sobre o aplicativo.','O aplicativo não faz parte do catálogo aprovado. Beto preserva a tela para a equipe de TI e fecha o convite.'],
    ['Aceitar pelo navegador, já que o tablet não instalou nada.','O serviço recebeu acesso à caixa de Beto pela internet. Nenhuma instalação foi necessária.'],
    ['Autorizar só para ver o mapa e depois trocar a senha.','A autorização concedida pode continuar válida mesmo após a troca de senha.']
  ],
  resgate:['Pedir à TI que revogue o acesso do aplicativo e verifique a atividade da conta.','Limpar o histórico do navegador para remover a autorização.','A permissão está no serviço de identidade. Limpar o tablet não revoga esse acesso.'],
  tema:'Consentimento indevido', licao:'Uma tela de login legítima pode pedir acesso para um aplicativo indevido. Confira quem pede e o que poderá fazer.',
  fecho:'A TI começa a conferir as contas da equipe. O telefone de Beto vibra de novo.'
},
{
  hora:'06:01', lugar:'Sala de apoio', foto:'cena-2', titulo:'O oitavo aviso',
  fala:'“O suporte me ligou. Disse que se eu aprovar uma vez, o telefone para de tocar.”',
  relato:'Chegam oito pedidos de entrada em menos de um minuto. A pesagem vai começar e Beto quer silenciar os avisos.',
  fonte:'Autenticador', icone:'phone', pedido:'Compare a atividade de Beto com a sessão solicitada.',
  pistas:[
    ['Sessão solicitada','Novo acesso • 06:01','Um computador desconhecido pede entrada no correio. O local exibido é apenas uma estimativa.'],
    ['Última ação de Beto','Tablet da equipe','Beto guardou o tablet e não iniciou nenhum login.'],
    ['Chamadas','Suporte • número privado','O nome de quem liga pode ser imitado. A chamada não comprova a origem do pedido.']
  ], chaves:[0,1],
  pergunta:'Que resposta protege a conta?',
  acoes:[
    ['Negar as solicitações e avisar a TI pelo canal oficial agora.','A TI examina as tentativas. Um alerta rápido permite verificar se houve outras sessões indevidas.'],
    ['Aprovar a última solicitação e encerrar a ligação.','Uma sessão desconhecida ganha acesso. Quem ligou desliga imediatamente.'],
    ['Silenciar os alertas até o fim da pesagem.','Os pedidos continuam chegando. Sem o alerta, a TI ainda não sabe que a conta está sob risco.']
  ],
  resgate:['Contatar a TI imediatamente e informar se alguma aprovação foi dada.','Responder à última ligação e pedir ao atendente que cancele o acesso.','A TI pode encerrar sessões e orientar a recuperação da conta. Use um contato independente.'],
  tema:'Fadiga de autenticação', licao:'Só aprove entradas que você iniciou e reconhece. Um pedido inesperado merece ser reportado.',
  fecho:'No meio das chamadas, chega um áudio com a voz de Lia. Ele manda mudar o destino da carga.'
},
{
  hora:'06:08', lugar:'Balança', foto:'local-1', titulo:'A voz de Lia',
  fala:'“Aqui é a Lia. Manda a 047 pro pátio leste. Meu rádio quebrou. Confirma por este número mesmo.”',
  relato:'Você reconhece a voz da supervisora. O motorista espera uma orientação e a cancela continua fechada.',
  fonte:'Transcrição do áudio', icone:'radio', pedido:'Compare a ordem recebida com a rota e o contato cadastrados.',
  pistas:[
    ['Mensagem de voz','Contato novo • 06:08','A mensagem pede que a confirmação fique na mesma conversa. A gravação pode ser imitada.'],
    ['Tíquete 047','Destino aprovado','Pátio norte. Não existe uma alteração de destino registrada no sistema.'],
    ['Lista interna','Lia • supervisão','O ramal da supervisão consta no diretório interno. A equipe de plantão também atende por ele.']
  ], chaves:[1,2],
  pergunta:'Por onde você confirma a ordem?',
  acoes:[
    ['Manter a carga em espera e ligar para o ramal do diretório.','Lia atende. “Meu rádio está aqui comigo. A rota continua norte.” A equipe registra a tentativa de desvio.'],
    ['Pedir outra gravação no mesmo número com o código da carga.','A nova gravação repete 047. O número já estava na mensagem, então a identidade continua sem confirmação.'],
    ['Avisar o motorista para seguir a voz da supervisora.','A orientação incorreta chega ao motorista. A conferência da balança interrompe a saída antes da cancela.']
  ],
  resgate:['Alertar a operação pelo canal cadastrado e pedir que suspenda a mudança de rota.','Mandar uma correção apenas ao número que enviou o áudio.','Quem recebeu a instrução precisa ser avisado pelo canal operacional reconhecido.'],
  tema:'Imitação de voz', licao:'Mesmo uma voz familiar pode ser imitada. Confirme mudanças sensíveis por outro canal oficial.',
  fecho:'Lia confere o tíquete original e a rota norte. Agora a TI solicita um relato do turno.'
},
{
  hora:'06:16', lugar:'Centro de controle', foto:'local-2', titulo:'O que fica no registro',
  fala:'“Precisamos ligar os alertas da madrugada. Conte o que aconteceu, inclusive se alguém já aceitou algum pedido.”',
  relato:'Você abriu o portal interno pelo favorito da empresa e confirmou o chamado com a equipe de TI. Monte o relato da tentativa de desvio.',
  fonte:'Chamado interno • 047', icone:'paper', pedido:'Selecione só os dois itens necessários para iniciar o relato.',
  pistas:[
    ['Linha do tempo','Horários, canais e pedido recebido','A sequência ajuda a TI a localizar os registros do incidente.'],
    ['Dados da equipe','Lista completa de CPFs e telefones','A lista inclui dados de pessoas sem relação com o caso.'],
    ['Ações tomadas','O que foi feito e em qual equipamento','Relate com precisão aprovações, aberturas ou bloqueios. Guarde os originais para a equipe responsável.'],
    ['Verificação','Senha e código temporário','Segredos de acesso nunca devem acompanhar o relato.']
  ], chaves:[0,2], marcar:true,
  pergunta:'Como entregar o registro?',
  acoes:[
    ['Enviar o resumo pelo chamado confirmado e preservar as evidências.','A equipe recebe os fatos e correlaciona o e-mail, o aplicativo e a falsa ordem de desvio.'],
    ['Postar a conversa inteira no grupo geral para acelerar o aviso.','A conversa circula fora da equipe responsável e expõe detalhes da operação.'],
    ['Omitir as ações de risco para não prejudicar os colegas.','Sem saber quem interagiu com os pedidos, a equipe pode deixar uma conta exposta.']
  ],
  resgate:['Atualizar o chamado com os fatos e sinalizar qualquer compartilhamento indevido.','Aguardar o próximo turno para reconstruir o caso de memória.','Um relato rápido e honesto permite à equipe reduzir o impacto sem procurar culpados.'],
  tema:'Relato responsável', licao:'Informe os fatos pelo canal apropriado. Preserve evidências, limite os dados e inclua os erros sem culpar colegas.',
  fecho:'A equipe confirma a rota e autoriza a saída pelo procedimento da operação. A carga 047 segue para o pátio norte.'
}
];
