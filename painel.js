// O painel divide a tela com a maquete. Durante a leitura, o risco avança em velocidade reduzida.
let reading=false;
const sets=[
 [['agenda','Paulo • Compras','OS 318 • Visita das 06h','paulo@serrote.example','Agenda_318.pdf'],
  ['cobranca','Paulo • Compras','RE • Multa da OS 318','paulo@serrotte.example','Comprovante_318.pdf.exe']],
 [['tablet','Tablet • T-12','05:08 • Acesso remoto','Sessão ativa','Escalas e autorizações'],
  ['terminal','Terminal • H-04','04:50 • Administrativo','Sessão ativa','Escalas e autorizações']],
 [['hora','Horário e canal','05:32 • Link e conta externa'],['lista','Planilha completa','Nomes, documentos e telefones'],
  ['dados','Categorias de dados','Empresa, nome e escala'],['senha','Dados de acesso','Código temporário do e-mail'],['medidas','Histórico da resposta','Revogações e alertas à equipe']]
];
const actions=['Denunciar e colocar em quarentena','Encerrar sessão com a TI','Enviar ao canal restrito','Ligar para confirmar','Testar cópia com a TI'];
const updates=[
 'Júlia • As outras caixas ainda têm o comprovante. Preserve o e-mail para a TI localizar as cópias.',
 'Sérgio • Acabaram de me ligar oferecendo suporte. Vou procurar o ramal interno.',
 'Sabrina • Preciso relatar quem recebeu a planilha sem reenviar os dados da equipe.',
 'Lucas • O visitante mostrou a foto de uma ordem no celular. Estou conferindo a agenda.',
 'Carla • O laboratório sincronizou a perda. Segure a restauração até os dois focos serem isolados.'
];
function contact(g){
  if(g.index<3)return '<div class="items">'+sets[g.index].map(([id,label,first,second,third])=>
    `<button data-a="mark" data-k="${id}" aria-pressed="${g.marked.has(id)}">
       <i>${g.marked.has(id)?icon('check'):''}</i><span><b>${label}</b>${first}
       ${second?'<code>'+second+'</code><strong>'+third+'</strong>':''}</span></button>`).join('')+'</div>';
  if(g.index===3)return `<div class="directory"><span>Mensagem do visitante <b>${g.ramal+1}</b></span><span>Diretório • Paulo <b>${g.ramal}</b></span></div>
    <div class="dialer"><output id="digits" aria-label="Ramal digitado">${g.dial.padEnd(3,'–')}</output>
    <div>${'123456789'.split('').map(n=>button('dial',n)).join('')}${button('erase','Limpar')}${button('dial','0')}${button('delete','Apagar')}</div></div>`;
  return `<div class="copies">
    <small>Primeira exclusão • 05:43</small>
    <output id="checkpoint">${g.copies[g.copy].join(' • ')}</output>
    <input id="backup" aria-label="Cópia da linha do tempo" type="range" min="0" step="1" max="${g.copies.length-1}" value="${g.copy}">
    <div>${g.copies.map(([hour],i)=>`<button data-a="copy" data-k="${i}">${hour}</button>`).join('')}</div></div>`;
}
function refreshContact(){
  const g=game;
  const locked=g.index===4&&g.phase==='live';
  const submit=$('[data-a=submit]');
  if(!submit)return;
  submit.disabled=locked || (g.index<3&&!g.marked.size) || (g.index===3&&g.dial.length!==3);
  write('#choiceNote',g.feedback||(locked?'Primeiro, isole os focos na maquete.':''));
  $('#choiceNote').hidden=!$('#choiceNote').textContent;
  if(g.index===2)write('#selected',g.marked.size+' de 3 registros');
}
function setReading(open){
  reading=open;
  $('.monitor').classList.toggle('reading',open);
  $('.dispatch').hidden=open;
  const panel=$('#casebook');panel.hidden=!open;
  if(open){
    const g=game,s=g.story;
    panel.innerHTML=`<div class="casebar"><span>${icon(s.icone)} OS 318 • ${s.hora}</span>${button('back','Voltar '+icon('close'))}</div>
      <div class="casetext">
        <small id="caseStatus"></small><h2>${s.titulo}</h2>
        <p class="lead">${s.abertura}</p>
        ${g.supportText?'<p class="handoff">'+g.supportText+'</p>':''}
        ${s.falas.map(([person,quote])=>`<blockquote><small>${person}</small>${quote}</blockquote>`).join('')}
        <div class="record">
          <div class="recTitle">${icon(s.icone)} ${s.documento}</div>
          <p>${s.tarefa}</p>
          ${g.reviewed?'<div class="confirmed">'+s.acerto+'</div>':contact(g)+
          (g.index===2?'<div id="selected"></div>':'')+'<p id="choiceNote" role="status"></p>'+button('submit',actions[g.index])}
        </div>
      </div>`;
    panel.scrollTop=0;
    refreshContact();panel.focus({preventScroll:true});
  }else{
    panel.replaceChildren();
    $('.dispatch').scrollTop=0;
  }
  setOrders();
}
function markRecord(b){
  game.mark(b.dataset.k);
  for(const option of document.querySelectorAll('.items button')){
    const checked=game.marked.has(option.dataset.k);
    option.setAttribute('aria-pressed',String(checked));
    option.firstElementChild.innerHTML=checked?icon('check'):'';
  }
  refreshContact();
}
function dialNumber(a,n){
  if(a==='erase')game.dial='';
  else if(a==='delete')game.dial=game.dial.slice(0,-1);
  else if(game.dial.length<3 && /^[0-9]$/.test(n))game.dial+=n;
  game.feedback='';write('#digits',game.dial.padEnd(3,'–'));refreshContact();pulse(680,.08);
}
function changeCopy(v){
  game.copy=Number(v);game.feedback='';
  $('#backup').value=game.copy;
  write('#checkpoint',game.copies[game.copy].join(' • '));
  refreshContact();
}
function setOrders(){
  const g=game,r=g.round,call=$('#call');
  const rest=g.phase==='rest',review=g.phase==='review';
  let role=g.called?'Equipe de resposta':'Rádio do turno',order,action,label;
  call.disabled=false;
  if(reading){
    action='back';label=icon('back')+(review?'Voltar ao resumo':'Ver operação');
    role=review?'Ameaça contida • leitura livre':slow?'Rádio • ritmo 10%':'Rádio • ritmo 20%';
    order=review?'Leia a conversa e conclua o registro no fim do painel.':'A maquete continua ativa. Você pode voltar à operação a qualquer momento.';
  }else if(rest){
    role='Lição do turno';order=r.licao;
    action='advance';call.disabled=g.index<4&&!g.assignment;
    label=g.index===4?'Receber balanço':g.assignment?'Enviar equipe • '+SETORES[g.assignment][0]:'Escolha um setor';
  }else if(review){
    role='Incidente contido • sem cronômetro';order=g.story.tarefa;action='read';label=icon('book')+g.story.documento;
  }else{
    action=g.called?'read':'call';label=g.called?icon('book')+(g.reviewed?'Registro concluído':'Rádio e registros'):icon('radio')+(g.physical?'Chamar segurança':'Chamar TI');
    if(!g.called)order=g.physical?'Trave a catraca e avise a segurança.':'Acione a TI para coordenar a resposta na maquete.';
    else if(g.task)order={mfa:'Recuse os pedidos que Sérgio não iniciou. Deslize para a esquerda ou toque em Negar.',leak:'Confira os destinos da planilha e corte os acessos indevidos.',intrusao:'Arraste a trava até o fim para bloquear a passagem.'}[r.tipo];
    else if(!g.ready)order=g.routes.length?'Toque nos alvos amarelos para protegê-los enquanto a equipe se desloca.':'A equipe está a caminho. Consulte a conversa no rádio.';
    else order=g.routes.length?'Isole os focos vermelhos na maquete. Proteja os destinos amarelos antes que o ataque chegue.':'Toque nos focos vermelhos para isolar os terminais atingidos.';
  }
  call.dataset.a=action;call.innerHTML=label;
  write('#role',role);write('#order',order);
}
function resultPanel(){
  const g=game,s=g.story,rest=g.phase==='rest';
  $('#feed video')?.pause();
  $('#feed').innerHTML='<img src="assets/operacao/'+['cena-0','cena-2','local-1','cena-3','local-2'][g.index]+'.webp" alt=""><span>'+s.hora+' • OS 318</span>';
  write('#title',s.titulo);write('#status',rest?'Concluído':'Contido');
  const carlos={
    ransomware:'A rede já está contida. Agora me diz, como a gente volta a operar?',
    leak:'O vazamento foi contido. E agora, qual o próximo passo?',
    wiper:'O terminal da portaria está isolado. Como a gente consegue restaurar ele com segurança?'
  }[g.round.tipo];
  $('#source').innerHTML=rest?'<b>Central • TI</b> '+s.acerto:
    carlos?'<b>Carlos • Sistemas e Backup</b> “'+carlos+'”':'<b>Rádio • Nova mensagem</b> '+s.abertura;
  $('#activity').innerHTML=rest?
    '<p class="bridge">'+s.ponte+'</p>'+
    Object.entries(s.destinos).map(([key,[title,impact]])=>`<button class="routeOption" data-a="site" data-k="${key}" aria-pressed="${g.assignment===key}"><b>${SETORES[key][0]} • ${title}</b><span>${impact}</span></button>`).join('')
    :'<div class="reviewIntro">'+icon(s.icone)+'<span>'+s.documento+'<small>Conversa e registros disponíveis no rádio</small></span></div>';
}
function showAssignment(){
  for(const el of document.querySelectorAll('.routeOption'))el.setAttribute('aria-pressed',String(el.dataset.k===game.assignment));
  if(game.assignment)write('#role','Reforço • '+SETORES[game.assignment][0]);
}
function playDecision(a,b){
  switch(a){
    case 'read':setReading(true);break;
    case 'back':setReading(false);break;
    case 'mark':markRecord(b);break;
    case 'copy':changeCopy(b.dataset.k);break;
    case 'dial':case 'erase':case 'delete':dialNumber(a,b.textContent);break;
    case 'submit':game.submit();break;
  }
}
