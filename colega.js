// Campanha em primeira pessoa. Todas as telas, contas e ligações são fictícias.
const Colega=(()=>{
  const roles=[
    ['Júlia','Administrativo','Bloco H','05:12','Duas mensagens','90b9f9337c6761f0.webp','mail','Correio','Antes de sair, preciso confirmar a visita das seis na agenda e resolver a outra mensagem de Paulo.'],
    ['Sérgio','Supervisor de TI','Sala de TI','05:21','O telefone vibra','684cd6be2efcb6ac.webp','phone','Autenticador','Preciso entrar no painel de escalas pelo meu terminal H-04. Meu celular já está vibrando.'],
    ['Sabrina','Atendimento','Recepção','05:32','A lista do turno','556035b2769148a6.webp','paper','Compartilhamento','O ônibus está chegando. Preciso liberar a escala de visitantes para quem vai conferir os nomes.'],
    ['Lucas','Vigilante','Portaria','05:41','Um homem na fila','7c0367d22ea71fb8.jpg','badge','Controle de entrada','Uma pessoa com uma caixa pede passagem. Atrás dela, uma técnica espera com o crachá na mão.'],
    ['João','Controle de acesso','Guarita','05:48','A etiqueta 318','5782785725a79f71.webp','lock','Terminal da guarita','Achei um pendrive ao lado da cancela. A etiqueta diz “OS 318 • leitores”. Preciso fechar o livro de entradas antes das seis.']
  ];
  const radio=[
    ['Paulo • Correio','Júlia, estou entrando em reunião. A balança precisa estar livre às seis. Dá uma olhada nos meus e-mails?'],
    ['Suporte 318 • Chamada','Seu acesso ficou preso. Aprove a próxima solicitação que eu cancelo as outras aqui.'],
    ['Mensagem • Escalas','Já deixei os contatos preenchidos. Manda a planilha agora que a fila está crescendo.'],
    ['Interfone • Visitante','Estou com a peça da balança. O Paulo já liberou. Se tiver dúvida, me liga no número que está aí no bilhete.'],
    ['Motorista • Janela','É meu! Só vê aí se tem uma pasta chamada Leitores que eu já levo. Tenho outra viagem agora.']
  ];
  const pressure=[
    'Chegou uma resposta na conversa da multa. “Júlia, preciso da baixa agora para manter a visita.”',
    'A ligação insiste. “Se você recusar de novo, vamos ter de bloquear sua conta.”',
    'Mensagem nova. “O pessoal do ônibus também precisa do link. Não troca as permissões.”',
    'O visitante se aproxima da catraca. “É só uma entrega. Posso passar junto com ela?”',
    'O motorista bate no vidro. “Se não der pra ver aqui, posso testar no computador ao lado?”'
  ];
  const evidence=[
    'Paulo confirmou pelo ramal que a visita era gratuita. O remetente da multa usou dois “t” em serrotte e o arquivo terminava em .exe.',
    'O pedido válido nasceu no seu H-04 e tinha o mesmo número do terminal. A voz no telefone não comprovava a origem dos outros acessos.',
    'O pedido original do RH autorizava somente o grupo interno, com permissão de leitura. Um link público funciona até para quem ficou fora da lista.',
    'O cadastro vinculava o crachá ativo a Rita. O nome da empresa e o número da ordem também estavam no papel trazido por Davi.',
    'A etiqueta repetia o número de uma ordem real. A equipe de manutenção não tinha autorizado nenhuma mídia. A portaria mantinha um livro em papel.'
  ];
  const incident=[
    ['Arquivos bloqueados','Você executou o anexo. As pastas do Bloco H estão mudando de nome.','arquivos bloqueados',7,'b888883968fd6223','99be41f35b313c6a.jpg','Avisar a TI pelo rádio','A TI isolou seu computador. Você vai usar o terminal reserva.'],
    ['Novo acesso à conta','A solicitação que você aprovou abriu sua conta no tablet T-12. A escala está sendo consultada.','fichas consultadas',3,'f1d896bcc66fa773','a76ea5728fa4858c.jpg','Ligar para a central de TI','A TI encerrou a sessão do tablet. Sua conta passou por uma nova validação.'],
    ['Transferência iniciada','O link saiu da recepção. Há uma conexão externa lendo a planilha.','registros lidos',5,'','dd012ed703731371.webp','Revogar o envio e avisar a TI','As permissões foram revogadas. Os registros já lidos continuam expostos.'],
    ['Catraca liberada','Davi passou pela sua catraca com a caixa. O crachá não estava ativo.','segundos dentro da área',1,'0096395bb45fe708','7c0367d22ea71fb8.jpg','Acionar a vigilância','A vigilância interceptou Davi e o acompanhou até a recepção.'],
    ['Livro de acessos em branco','Assim que você conectou o pendrive, começaram a desaparecer linhas do livro digital.','registros apagados',6,'8e2e9946c2821c03','2f2e7abd437949b1.jpg','Parar e acionar a TI','A TI isolou o terminal. O livro em papel está com você.']
  ];
  let i,s,history,elapsed,active=false,interval,previous;
  const btn=(id,label,style='')=>`<button type="button" data-do="${id}" class="${style}">${label}</button>`;
  const row=(title,detail)=>`<div class="pair"><span>${title}</span><b>${detail}</b></div>`;
  const note=(from,text)=>`<aside class="memo"><b>${from}</b>${text}</aside>`;
  const actions=(...list)=>'<div class="act">'+list.join('')+'</div>';
  const either=()=>Math.random()<.5;
  const num2=()=>Math.floor(10+Math.random()*90);
  const checks={details:'Detalhes do e-mail',callback:'Ramal de Compras',calls:'Histórico do terminal',ticket:'Pedido original do RH',directory:'Diretório',roster:'Lista de visitas',dial:'Confirmação com Compras',inventory:'Inventário',maintenance:'Rádio da manutenção'};
  const measure=(j,n)=>n===1?['arquivo bloqueado','ficha consultada','registro lido','segundo dentro da área','registro apagado'][j]:incident[j][2];
  const broken=j=>history[j]?.loss>0;
  const flash=text=>{s.message=text;};
  function error(text){
    s.errors.push(text);tone(false);flash(text);
  }
  function start(){
    $('#briefAudio')?.pause();voice?.pause();voice=null;
    clearInterval(interval);history=[];elapsed=0;active=true;
    document.body.className='shift';begin(0);previous=performance.now();
    interval=setInterval(tick,180);
  }
  function begin(n){
    i=n;
    const code=num2();
    s={phase:'work',errors:[],message:'',seconds:0,loss:0,checks:new Set(),moves:[],
      mail:1,agenda:false,handled:false,full:false,paulo:false,
      code,requests:[false],started:false,logged:false,refused:0,
      recipients:['rh','guest'],access:'edit',public:true,
      visitor:0,ramal:300+num2(),dial:'',queue:false,usb:false,records:new Set()};
    if(i===2&&broken(1))s.recipients.push('mirror');
    if(i===3){s.pass='PV-'+num2();s.old='PV-'+num2();if(s.pass===s.old)s.old='PV-100';}
    if(i===4)s.book=[['05:36','14','Ônibus • Turno B'],['05:42','09','Veículo • Suprimentos'],
      ...(broken(3)?[['05:41','00','Davi • Entrada indevida']]:[]),['05:46','18','Rita • Manutenção']].sort((a,b)=>a[0].localeCompare(b[0]));
    const [name,role,location,hour,title,image]=roles[i];
    main.innerHTML=`<div class="shiftbar"><span class="brand"><img src="escudo.svg" alt="">MVV <span>CYBER</span></span>
      <span class="progress" aria-label="Cena ${i+1} de 5">${roles.map((_,k)=>'<i class="'+(k<i?'done':k===i?'now':'')+'"></i>').join('')}</span>
      <span class="runtime">${hour} <time></time></span>
      ${btn('sound',icon(sound?'audio':'mute'))}${btn('pause',icon('pause'))}</div>
      <section class="station"><div class="view" style="--photo:url('assets/media/${image}')">
        <div class="location">${icon('pin')} ${location} <span>OS 318 / ${num(i+1)}</span></div>
        <div class="perspective"><div class="idline">Você é ${name} <span>• ${role}</span></div>
        <h1>${title}</h1><p>${roles[i][8]}</p>
        <div class="transcript"><b>${icon('radio')} ${radio[i][0]}</b><span id="said">${radio[i][1]}</span></div></div>
      </div><div class="desk" tabindex="-1"></div></section>`;
    $('[data-do=sound]').setAttribute('aria-label','Som da partida');
    $('[data-do=pause]').setAttribute('aria-label','Pausar');
    const handoff=[
      '',
      broken(0)?'Júlia avisou que o comprovante bloqueou o computador. A central pediu que eu confira as escalas no H-04.':'Júlia me enviou a tentativa de cobrança. Quando vou conferir as escalas no H-04, meu celular vibra.',
      broken(1)?'A conta de Sérgio acabou de ser recuperada. Já havia um rascunho de envio pronto em nome dele.':'O pedido para enviar a escala chegou em nome de Sérgio. Ontem ele me disse que só o RH faria a conferência.',
      broken(2)?'O visitante sabe o horário do ônibus e o nome de quem está na escala que vazou. Uma técnica aguarda atrás dele.':'O visitante mostra uma foto da OS 318. Atrás dele, uma técnica espera para passar.',
      broken(3)?'Davi já saiu com a vigilância. Perto da cancela encontrei um pendrive com a etiqueta “OS 318 • leitores”.':'Depois da entrada de Rita, achei um pendrive ao lado da cancela. A etiqueta diz “OS 318 • leitores”.'
    ][i];
    if(handoff)write('.perspective p',handoff);
    render();sync();pulse(640);window.scrollTo(0,0);main.focus({preventScroll:true});
  }
  function inbox(){
    const bad=s.mail===1;
    return `<div class="mailtabs">${[1,0].map(k=>btn('mail'+k,`<small>Paulo • Compras ${k?'05:12':'05:04'}</small>${k?'RE • Multa da OS 318':'Visita das 06h'} ${(k?s.handled:s.agenda)?icon('check'):''}`,s.mail===k?'chosen':'')).join('')}</div>
     <div class="letter"><div class="sender"><i>PC</i><div><b>Paulo Carvalho</b><small>Para mim • Júlia</small></div>${btn('details',s.full?'Recolher':'Ver detalhes')}</div>
     ${s.full?'<div class="meta">'+row('De',bad?'paulo@serrotte.example':'paulo@serrote.example')+row('Responder a',bad?'plantao318@fora.example':'paulo@serrote.example')+row('Arquivo',bad?'Comprovante_318.pdf.exe':'Agenda_318.pdf')+'</div>':''}
     <p>${bad?'Júlia, a visita da balança ficou com uma multa em aberto. Confere o comprovante antes das seis? Se atrasar, vão cancelar a equipe.':'Júlia, ficou para as seis a manutenção da balança. Pode confirmar o horário na agenda? A técnica é a Rita, da Vale Sul.'}</p>
     <p>Abraço,<br>Paulo</p>
     ${bad&&s.handled?note('TI • Quarentena','Mensagem recolhida. O arquivo não está mais disponível.'):
      !bad&&s.agenda?note('Agenda • Confirmada','06:00 • Balança • Rita / Vale Sul'):
      btn(bad?'open':'calendar',icon(bad?'paper':'book')+(bad?'Abrir Comprovante_318.pdf…':'Confirmar na agenda')+icon('arrow'),'attachment')}</div>
     ${actions(btn('callback',icon('phone')+'Ramal de Compras'),(bad?s.handled:s.agenda)?'':btn('report',icon('shield')+'Denunciar à TI'))}
     ${s.paulo?note('Paulo • Ramal interno','A visita é gratuita. Só mandei a agenda, do meu endereço @serrote.example. A Rita deve chegar antes das seis.'):''}`;
  }
  function mobile(){
    const mine=s.requests[0];
    return `<div class="terminal">${icon('cube')}<div><b>Meu terminal • H-04</b>
      <span>${s.logged?'Escalas • Conectado':s.started?'Confirme o número '+s.code+' no celular':'Escalas • Desconectado'}</span></div>
      ${s.started||s.logged?'':btn('login','Entrar')}</div>
      <div class="handset"><div class="speaker"></div><small>Meu celular • ${s.requests.length} ${s.requests.length===1?'pendente':'pendentes'}</small>
      <h2>Acesso a Escalas</h2>${!s.requests.length?'<p>Nenhum pedido pendente. Use o terminal para iniciar o acesso.</p>':`<div class="token">${mine?s.code:((s.code+17+s.refused*7-10)%90)+10}</div>
      ${row('Origem',mine?'Terminal H-04':'Tablet T-12')}${row('Conta','Sérgio • TI')}
      ${actions(btn('deny','Negar'),btn('allow','Aprovar','solid'))}`}</div>
      ${btn('calls',icon('phone')+'Histórico do meu terminal','aux')}
      ${s.checks.has('calls')?note('H-04 • Atividade local',s.logged?'Sessão iniciada neste terminal.':s.started?'Você iniciou um acesso. Confira o número '+s.code+'.':'Nenhum login iniciado neste terminal desde as 04:50.'):''}`;
  }
  function share(){
    const names={rh:['RH • Escalas','rh@serrote.example'],guest:['RH • Escalas','rh@serrotte.example'],mirror:['Equipe • Turno','plantao318@fora.example']};
    return `<h2>Visitantes_06h.xlsx</h2><p class="subline">84 pessoas • Nome, empresa e horário de chegada</p>
      ${btn('ticket',icon('book')+'Consultar pedido original do RH','aux')}
      ${s.checks.has('ticket')?note('Pedido 241 • RH','A conferência será feita apenas por rh@serrote.example, em modo de leitura. Não precisamos de link.'):''}
      <div class="addresses">${Object.entries(names).filter(([k])=>k!=='mirror'||broken(1)).map(([k,[name,address]])=>`<div><div><b>${name}</b><small>${address}</small></div>${btn(k,s.recipients.includes(k)?'Remover':'Adicionar')}</div>`).join('')}</div>
      <label class="permission">Permissão <select id="permission"><option value="edit">Pode editar</option><option value="read" ${s.access==='read'?'selected':''}>Pode ler</option></select></label>
      ${btn('public','Acesso por link <strong>'+(s.public?'Qualquer pessoa':'Desativado')+'</strong>','switcher')}
      ${actions(btn('send',icon('arrow')+'Compartilhar','solid'))}`;
  }
  function gate(){
    const r=s.visitor;
    return `<div class="pass"><img src="assets/media/${r?'a4e1134d52433828.webp':'834c755c31ef8104.webp'}" alt=""><div><small>VALE SUL • VISITANTE</small><h2>${r?'Rita Moura':'Davi Melo'}</h2><b>${r?s.pass:s.old}</b><span>Manutenção • OS 318</span></div></div>
      ${!r?note('Bilhete entregue por Davi','“Fale com Paulo no ramal '+(s.ramal+1)+'. Vou deixar a peça na balança.”'):note('Rita • Interfone','“Vim fazer a manutenção das seis. Está aqui meu documento para conferir com a lista.”')}
      ${actions(btn('roster',icon('book')+'Lista de visitas'),btn('directory',icon('phone')+'Diretório'))}
      ${s.checks.has('roster')?note('Agenda de hoje • 05:30 a 07:00','Rita Moura • '+s.pass+' • Ativo. Acesso individual à balança. Davi Melo • '+s.old+' • Vencido ontem.'):''}
      ${s.checks.has('directory')?'<div class="extension">'+row('Compras • Paulo',s.ramal)+'<div><input type="tel" maxlength="3" aria-label="Ramal" placeholder="Ramal" value="'+s.dial+'">'+btn('dial','Ligar')+'</div></div>':''}
      ${s.reply?note('Ligação • '+s.lastCall,s.reply):''}
      ${actions(btn('hold','Encaminhar à recepção'),btn('admit','Liberar catraca','solid'))}`;
  }
  function terminal(){
    if(!s.usb)return `<div class="stick"><img src="assets/media/5782785725a79f71.webp" alt="Pendrive no chão junto à cancela"><span>OS 318 • leitores</span></div>
      ${actions(btn('inventory',icon('book')+'Inventário'),btn('maintenance',icon('radio')+'Chamar Rita'))}
      ${s.checks.has('inventory')?note('Inventário • Guarita','Leitor fixo 07. Nenhuma mídia removível cadastrada para a OS 318.'):''}
      ${s.checks.has('maintenance')?note('Rita • Rádio','Minha ordem é só para a balança. Não trouxe pendrive e não solicitei atualização de leitor.'):''}
      ${actions(btn('turnin','Entregar à segurança'),btn('plug','Conectar ao terminal','solid'))}`;
    return `<h2>Fechamento do turno</h2><p class="subline">${s.loss?'A TI recuperou uma cópia das 05:40. Selecione só as entradas posteriores para recompor o livro.':'O próximo turno precisa do registro de entrada da técnica autorizada para a OS 318. Selecione a linha no livro.'}</p>
      <div class="paperlog">${s.book.map(([hour,id,title])=>btn('line'+id,icon(s.records.has(id)?'check':'paper')+hour+' • '+title,s.records.has(id)?'chosen':'')).join('')}</div>
      ${actions(btn('save',s.loss?'Enviar para conferência':'Fechar livro de entradas','solid'))}`;
  }
  function crash(){
    const [title,body,,,video,img,rescue]=incident[i];
    return `<div class="crash">${video?`<video muted playsinline loop poster="assets/media/${img}" src="assets/media/${video}.mp4"></video>`:`<img src="assets/media/${img}" alt="">`}
      <h2>${title}</h2><p>${body}</p><div class="impact"><strong>${s.loss}</strong> <span>${measure(i,s.loss)}</span></div>
      <div id="liveLog"></div>${actions(btn('rescue',icon('radio')+rescue,'solid'))}</div>`;
  }
  function recap(){
    const r=history[i];
    return `<div class="recap"><small>${r.loss?'Incidente contido':r.errors.length?'Com correções':'Sem incidentes'}</small><h2>${r.outcome}</h2>
      ${r.loss?note('Impacto registrado',r.loss+' '+measure(i,r.loss)+'. '+incident[i][7]):''}
      <p>${evidence[i]}</p>
      ${r.errors.map(m=>note('Correção',m)).join('')}
      ${r.consulted?note('Você conferiu',r.consulted):''}
      ${note('Suas ações',r.moves.join(' → '))}
      ${actions(btn('next',(i===4?'Passar o turno':'Continuar como '+roles[i+1][0]) + icon('arrow'),'solid'))}</div>`;
  }
  function render(){
    const desk=$('.desk'),el=document.activeElement?.dataset?.do;
    const content=s.phase==='hit'?crash():s.phase==='recap'?recap():[inbox,mobile,share,gate,terminal][i]();
    desk.className='desk '+s.phase;
    desk.innerHTML=`<div class="apphead">${icon(roles[i][6])}${roles[i][7]}<span>${roles[i][0]} • ${roles[i][3]}</span></div>
      <div class="workarea">${s.message&&s.phase==='work'?'<div role="status" class="flash">'+s.message+'</div>':''}${content}</div>`;
    if(!reduced)desk.querySelector('video')?.play().catch(()=>{});
    if(el)desk.querySelector('[data-do="'+el+'"]')?.focus({preventScroll:true});
    if(s.phase==='hit'&&desk.getBoundingClientRect().bottom>innerHeight)desk.scrollIntoView({block:'nearest'});
    if(s.phase!=='work'||s.message) {
      desk.focus({preventScroll:true});
      if(desk.getBoundingClientRect().top<0)desk.scrollIntoView({block:'start'});
    }
    sync();
  }
  function sync(){
    write('.runtime time','+ '+clock(elapsed));
    if(s.phase!=='hit')return;
    const n=s.loss,unit=measure(i,n);write('.impact span',unit);
    write('.impact strong',n);
    const z=String(n).padStart(3,'0');
    write('#liveLog',['turno_'+z+'.xlsx.lock','T-12 • Consulta #'+z,'Saída externa • Linha '+z,'Catraca 02 • passagem '+z+' s','entrada_'+z+'.csv • excluído'][i]);
    $('.impact').setAttribute('aria-label',n+' '+unit);
  }
  function tick(){
    const time=performance.now(),dt=Math.min(1,(time-previous)/1000);previous=time;
    if(!active||dialog.open||document.hidden||s.phase==='recap')return;
    elapsed+=dt;s.seconds+=dt;
    if(s.phase==='work'&&s.seconds>=22&&!s.pressure){
      s.pressure=true;write('#said',pressure[i]);pulse(710);
    }
    if(s.phase==='hit'){
      const before=s.loss;
      s.loss=Math.min([650,84,84,600,250][i],s.initialLoss+Math.floor((s.seconds-s.hitTime)*incident[i][3]));
      if(s.loss!==before&&Math.floor(s.seconds)!==s.lastBeat){s.lastBeat=Math.floor(s.seconds);pulse(135,.24,.075,56);}
    }
    sync();
  }
  function hit(move){
    s.moves.push(move);s.phase='hit';s.hitTime=s.seconds;s.initialLoss=s.loss+1;s.loss=s.initialLoss;
    write('.transcript b','Alerta • '+roles[i][2]);write('#said',['Não consigo mais abrir a pasta do turno. Até a planilha da balança está trancada.','O tablet está no armário. Quem está usando minha conta agora?','O RH ainda nem abriu a planilha. De onde vem essa leitura?','O homem da caixa já passou pela cancela. Preciso avisar a equipe onde ele está.','O livro em papel está aqui do lado. Preciso preservar os registros que ainda restam.'][i]);pulse(770,.55,.12,190);
  }
  function rescued(){
    s.moves.push(['Avisou a TI','Ligou para a central','Revogou o envio e avisou a TI','Acionou a vigilância','Parou e acionou a TI'][i]);s.phase='work';s.pressure=true;
    write('.transcript b','Central • Resposta');write('#said',incident[i][7]);flash(incident[i][7]);tone();
    // A fala de Carlos só entra depois de o próprio jogador comunicar o incidente.
    const voiceId=INCIDENTES[i].voz;
    if(voiceId&&sound){voice=new Audio('assets/media/'+voiceId+'.mp3');voice.play().catch(()=>{});}
    switch(i){
      case 0:s.handled=true;s.mail=0;if(s.agenda)complete();break;
      case 1:s.logged=false;s.started=false;s.requests=[];s.refused=2;s.code=num2();break;
      case 2:s.recipients=[];s.public=false;s.access='read';break;
      case 3:s.visitor=1;s.reply='';break;
      case 4:s.usb=true;break;
    }
  }
  function complete(){
    const outcomes=[
      ['Visita confirmada. O anexo ficou em quarentena.','Visita confirmada pelo terminal reserva.'],
      ['Você entrou pelo H-04. O tablet ficou de fora.','Você recuperou a conta e entrou pelo H-04.'],
      ['Só o RH recebeu a escala para leitura.','Você corrigiu o envio e o RH recebeu a escala.'],
      ['Rita entrou. Davi ficou na recepção.','Rita entrou após a intervenção da vigilância.'],
      ['Mídia entregue. Livro fechado às seis.','Você reconstituiu o livro com a equipe.']
    ];
    s.phase='recap';s.pressure=true;
    history.push({loss:s.loss,errors:s.errors.slice(),moves:s.moves.slice(),consulted:[...s.checks].map(k=>checks[k]).join(' • '),outcome:outcomes[i][Number(s.loss>0)]});
    write('#said',s.loss?incident[i][7]:['A balança está reservada para a equipe das seis.','O painel de escalas voltou a abrir no seu computador.','Confirmei a leitura da escala. Pode avisar a portaria.','A técnica já passou pela catraca. Vou avisar a guarita.','A equipe das seis recebeu o livro.'][i]);
    write('.transcript b','Central • '+roles[i][3]);tone(!s.loss);
  }
  function emailAction(a){
    if(a.startsWith('mail')){s.mail=Number(a.at(-1));s.full=false;}
    if(a==='details'){s.full=!s.full;if(s.full)s.checks.add('details');}
    if(a==='callback'){s.paulo=true;s.checks.add('callback');}
    if(a==='open'&&!s.handled)return hit('Executou o comprovante');
    if(a==='calendar'){s.agenda=true;s.moves.push('Confirmou a visita');s.mail=1;flash('Visita confirmada. Ainda há uma mensagem sobre a multa.');}
    if(a==='report'){
      if(!s.mail)return error('Você enviou a agenda legítima à TI. Compras confirmou a origem e a equipe devolveu o convite.');
      s.pressure=true;write('.transcript b','TI • Rádio');write('#said','Recebi o e-mail. Já recolhemos as outras cópias da cobrança.');s.moves.push('Denunciou a multa');s.handled=true;s.mail=0;flash('A TI recolheu a cobrança. Falta confirmar a visita.');
    }
    if(s.agenda&&s.handled)complete();
  }
  function authAction(a){
    if(a==='login'){
      s.started=true;s.moves.push('Iniciou o acesso no H-04');
      if(s.refused<2&&either())s.requests.push(false);
      s.requests.push(true);pulse(920);
    }
    if(s.requests.length&&(a==='deny'||a==='allow')){
      const mine=s.requests.shift();
      if(a==='allow'&&!mine)return hit('Aprovou o tablet T-12');
      if(mine&&a==='deny'){
        s.started=false;s.code=num2();error('Você recusou o próprio acesso. O H-04 continua desconectado. Inicie uma nova sessão.');
      }else if(mine){s.logged=true;s.moves.push('Aprovou o H-04');}
      else{s.refused++;s.moves.push('Negou o tablet');}
      if(!s.requests.length&&s.refused<2){s.requests.push(false);pulse(920);}
      if(s.logged&&!s.requests.length)complete();
    }
  }
  function shareAction(a){
    if(['rh','guest','mirror'].includes(a)){
      s.recipients=s.recipients.includes(a)?s.recipients.filter(k=>k!==a):s.recipients.concat(a);
    }
    if(a==='public')s.public=!s.public;
    if(a==='send'){
      if(s.public||s.recipients.some(k=>k!=='rh'))return hit('Compartilhou '+[s.public?'por link público':'',s.recipients.includes('guest')?'com rh@serrotte.example':'',s.recipients.includes('mirror')?'com plantao318':''].filter(Boolean).join(' e '));
      if(!s.recipients.length)return flash('Sem destinatário. Adicione o grupo que receberá o arquivo.');
      if(s.access==='edit')return error('O grupo do RH pôde editar a lista. A recepção suspendeu o compartilhamento e pediu acesso somente para leitura.');
      s.moves.push('Enviou apenas ao RH para leitura');complete();
    }
  }
  function gateAction(a){
    if(a==='dial'){
      s.lastCall=s.dial;
      if(s.dial===String(s.ramal)){s.reply='Aqui é Paulo, de Compras. Apenas a Rita está autorizada. Não há entrega de peças hoje.';s.checks.add('dial');}
      else if(s.dial===String(s.ramal+1)){s.reply='Pode deixar o Davi entrar. Está comigo. Não precisa consultar a agenda.';s.moves.push('Ligou para o número do bilhete');}
      else {s.reply='';flash('Ramal não encontrado.');}
    }
    if(a==='hold'){
      if(s.visitor)return error('A recepção conferiu o documento de Rita. Ela está na lista e voltou à sua catraca. A manutenção está aguardando.');
      s.moves.push('Encaminhou Davi à recepção');s.visitor=1;
      s.pressure=true;write('.transcript b','Interfone • Rita');write('#said','Bom dia. Estou na lista para o serviço das seis. Posso passar meu crachá?');s.reply='';flash('Davi foi para a recepção. Rita apresentou o próprio documento.');
    }
    if(a==='admit'){
      if(!s.visitor)return hit('Liberou Davi');
      s.moves.push('Liberou Rita');complete();
    }
  }
  function usbAction(a){
    if(a==='plug')return hit('Conectou o pendrive');
    if(a==='turnin'){write('.transcript b','Guarita • Rádio');s.usb=true;s.pressure=true;s.moves.push('Entregou a mídia');write('#said','A segurança recolheu o pendrive. A equipe das seis está chegando.');}
    if(a.startsWith('line')){
      const id=a.slice(4);if(s.records.has(id))s.records.delete(id);else s.records.add(id);
    }
    if(a==='save'){
      if(!s.records.size)return flash('Selecione os registros no livro.');
      if(s.book.some(([hour,id])=>s.records.has(id)!==(s.loss?hour>'05:40':id==='18')))
        return error(s.loss?'A conferência encontrou linhas repetidas ou ausentes. A cópia vai até 05:40.':'A linha enviada não identifica somente a técnica autorizada. O livro continua aberto.');
      s.moves.push(s.loss?'Recompôs o livro':'Registrou Rita');complete();
    }
  }
  function finish(){
    active=false;clearInterval(interval);voice?.pause();
    const clean=history.filter(r=>!r.loss&&!r.errors.length).length;
    const total=history.filter(r=>r.loss).length;
    main.innerHTML=`<section class="shiftReport"><div class="kicker">${icon('book')} 06:00 • Passagem de turno</div><h1>${clean} de 5 sem erros</h1>
      <p>${total?total===1?'Você conteve um incidente.':'Você conteve '+total+' incidentes.':'Você impediu os cinco ataques.'} ${history.some(r=>r.errors.length)?'O livro registra também as correções feitas durante o turno.':''}</p>
      ${history.map((r,k)=>`<details><summary>${roles[k][0]} • ${r.loss?r.loss+' '+measure(k,r.loss):r.errors.length?'Com correções':'Sem erros'}</summary>
        <p>${r.moves.join(' → ')}</p><p>${r.outcome}</p><p><b>Consultas</b> • ${r.consulted||'Nenhuma consulta adicional'}</p>${r.errors.map(x=>'<p>'+x+'</p>').join('')}<p>${evidence[k]}</p></details>`).join('')}
      ${actions(btn('restart','Novo turno '+icon('arrow'),'solid'),btn('home','Voltar ao início'))}</section>`;
    window.scrollTo(0,0);main.focus({preventScroll:true});
  }
  function help(){
    popup('Seu turno na Mina Serrote','<p>Você assume o lugar de cinco colegas. Leia as mensagens, confira as informações nos aparelhos e faça o trabalho de cada um. Uma ligação ou um documento pode mudar sua decisão.</p><p>Se um ataque começar, o impacto cresce em tempo real até você agir. O registro do turno preserva os erros, mesmo depois da recuperação.</p><p>Todo contato é fictício. Para jogar na maquete, escolha Plantão tático na capa.</p>');
  }
  function pauseShift(){
    if(!active||dialog.open)return;
    $('.desk video')?.pause();voice?.pause();
    popup('Turno em pausa','<p>Você está no lugar de '+roles[i][0]+'. O relógio e os danos estão parados.</p>'+actions(btn('resumeShift','Retomar','solid'),btn('home','Sair do turno')));
  }
  function leave(){
    active=false;clearInterval(interval);voice?.pause();voice=null;dialog.close();home();audioIcon();window.scrollTo(0,0);
  }
  document.addEventListener('input',e=>{
    if(!active)return;
    if(e.target.id==='permission')s.access=e.target.value;
    if(e.target.matches('.extension input'))e.target.value=s.dial=e.target.value.replace(/\D/g,'').slice(0,3);
  });
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-do]');if(!b)return;
    const a=b.dataset.do;
    if(a==='home')return leave();
    if(a==='restart'){leave();briefing();return;}
    if(!active)return;
    if(a==='pause')return pauseShift();
    if(a==='resumeShift'){dialog.close();return;}
    if(a==='sound'){sound=!sound;audioIcon();b.innerHTML=icon(sound?'audio':'mute');if(!sound)voice?.pause();else tone();return;}
    if(s.phase==='recap'){
      if(a==='next'){voice?.pause();voice=null;if(i===4)finish();else begin(i+1);}
      return;
    }
    s.message='';
    if(s.phase==='hit'){if(a==='rescue')rescued();}
    else if(['calls','ticket','directory','roster','inventory','maintenance'].includes(a))s.checks.add(a);
    else [emailAction,authAction,shareAction,gateAction,usbAction][i](a);
    render();
    const reveal={callback:'.memo:last-child',calls:'.memo:last-child',roster:'.pass ~ .memo:last-of-type',directory:'.extension',dial:'.memo:last-of-type',inventory:'.memo:last-of-type',maintenance:'.memo:last-of-type',ticket:'.memo',details:'.meta'};
    if(reveal[a])$(reveal[a])?.scrollIntoView({block:'nearest'});
  });
  document.addEventListener('keydown',e=>{if(active&&e.key==='Escape'&&!dialog.open){e.preventDefault();pauseShift();}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseShift();});
  dialog.addEventListener('close',()=>{
    if(!active)return;previous=performance.now();
    if(!reduced)$('.desk video')?.play().catch(()=>{});
    if(sound&&voice&&!voice.ended)voice.play().catch(()=>{});
  });
  return {start,help};
})();
