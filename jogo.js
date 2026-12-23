'use strict';
const $ = s => document.querySelector(s);
const main = $('main'), dialog = $('dialog');
const paths = {
 audio:'M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3z M16 9l6 6m0-6-6 6',
 help:'M22 12a10 10 0 1 0-20 0 10 10 0 1 0 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3h.01',
 arrow:'M3 12h17m-6-6 6 6-6 6', back:'M20 12H4m6-6-6 6 6 6',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 cube:'M12 2 2 7v10l10 5 10-5V7L12 2Zm0 20V12l10-5M12 12 2 7M7 4.5l10 5',
 film:'M2 5h20v14H2zM10 9l5 3-5 3z',
 pin:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 radio:'M7 8a7 7 0 0 0 0 8m10-8a7 7 0 0 1 0 8M4 5a10 10 0 0 0 0 14M20 5a10 10 0 0 1 0 14M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 badge:'M9 6H3v15h18V6h-6M10 3h4v5h-4zM7 12h10M7 16h6',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6',
 paper:'M5 2h10l4 4v16H5zM9 10h6m-6 4h6m-6 4h4',
 phone:'M6 2h12v20H6zM11 18h2', lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
 check:'M4 12l5 5L20 6',close:'M5 5l14 14M5 19 19 5',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7'
};
const icon = name => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[name]+'"/></svg>';
const num = n => String(n).padStart(2,'0');
const button = (a,label,style='') => '<button class="'+style+'" data-a="'+a+'">'+label+'</button>';
const next = (action,label) => button(action,label+icon('arrow'),'cta');
function tone(ok=true) {
  if (!sound) return;
  try {
    ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    ctx.resume().catch(()=>{});
    const t=ctx.currentTime;
    (ok?[620,930]:[295,196]).forEach((f,i)=>{
      const o=ctx.createOscillator(), v=ctx.createGain(), start=t+i*.085;
      o.frequency.value=f; o.type='sine';
      v.gain.setValueAtTime(.001,start);
      v.gain.exponentialRampToValueAtTime(.055,start+.008);
      v.gain.exponentialRampToValueAtTime(.001,start+.16);
      o.connect(v).connect(ctx.destination); o.start(start); o.stop(start+.18);
    });
  } catch { sound=false; audioIcon(); }
}
function audioIcon() {
  const b=$('[data-a="audio"]');
  b.innerHTML=icon(sound?'audio':'mute');
  b.setAttribute('aria-pressed',String(sound));
  b.title=sound?'Desativar efeitos sonoros':'Ativar efeitos sonoros';
}
const films=[
  ['Na catraca','0096395bb45fe708','7c0367d22ea71fb8','Um visitante tenta entrar com uma caixa. Confira a autorização individual.'],
  ['Pressão na portaria','0893978ba19e9418','16707bc08fa98ccd','Um motorista insiste em recuperar um pendrive. Encaminhe o caso à segurança.'],
  ['Acesso inesperado','f1d896bcc66fa773','a76ea5728fa4858c','O celular recebe pedidos de login de madrugada. Negue acessos que você não iniciou.'],
  ['Arquivos bloqueados','b888883968fd6223','99be41f35b313c6a','Uma equipe vê alertas de bloqueio nas telas. Interrompa a interação e comunique a TI imediatamente.'],
  ['Dados apagados','8e2e9946c2821c03','2f2e7abd437949b1','Um terminal da portaria perde registros. Não conecte um dispositivo desconhecido.']
];
function film(i) {
  const [title,src,poster,lesson]=films[i];
  $('#film').innerHTML=`<video muted playsinline controls preload="metadata" aria-label="${title}" poster="assets/media/${poster}.jpg" src="assets/media/${src}.mp4"></video><p>${lesson}</p>`;
  const v=$('#film video');
  v.onerror=()=>{
    const still=new Image(); still.src=v.poster; still.alt=title;
    v.replaceWith(still); $('#film p').prepend('Vídeo indisponível. Exibindo a foto da cena. ');
  };
  dialog.querySelectorAll('[data-a="film"]').forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(()=>{});
}
function popup(title,html) {
  dialog.innerHTML=`<div class="filetag"><span>MVV Cyber</span><button aria-label="Fechar" data-a="close">${icon('close')}</button></div><h2 id="dialogTitle">${title}</h2>${html}`;
  dialog.showModal(); dialog.scrollTop=0;
}

Object.assign(paths,{
 pause:'M8 5v14M16 5v14',play:'M6 4l13 8-13 8z',shield:'M12 2 3 5v6q0 7 9 11 9-4 9-11V5zM8 11l3 3 5-5',
 target:'M19 12a7 7 0 1 0-14 0 7 7 0 1 0 14 0M12 2v5m0 10v5M2 12h5m10 0h5',
 broken:'M4 4l16 16M4 14l-1 1a4 4 0 0 0 6 6l3-3M20 10l1-1a4 4 0 0 0-6-6l-3 3'
});
let sound=true,ctx,voice,game,paused=false,slow=false,angle=0,frame,prev=0,heartbeat=0;
let coords={}, ready3D=false, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let lastEvent='',eventUntil=0,displayed='',shakeTimer,dragStart,watch=0;
const clock=t=>num(Math.floor(t/60))+':'+num(Math.floor(t%60));
const write=(sel,str)=>{const el=$(sel);if(el&&el.textContent!==String(str))el.textContent=str;};
const tactical=new URLSearchParams(location.search).has('tatico');
function home(){
  $('#briefAudio')?.pause();
  document.body.className='home';
  main.innerHTML=`<div class="cover">
    <div class="overline"><i></i>Operação<i></i></div>
    <h1>Escudo<br><em>Verde</em></h1>
    <p>${tactical?'Coordene a equipe de resposta na maquete da Mina Serrote.':'São 05:10 na Mina Serrote. Você está fechando a agenda da manhã quando Sérgio chama pelo rádio.'}</p>
    ${next('start','Atender o rádio')}
    <div class="links"><a href="${tactical?'./index.html':'?tatico'}">${icon(tactical?'badge':'target')}${tactical?'Jogar em primeira pessoa':'Plantão tático'}</a><a href="./turno.html">${icon('cube')}Modo clássico</a>
    ${button('gallery',icon('film')+'Vídeos')}</div>
  </div><footer><span>${icon('pin')}Mina Serrote <b>/</b> AL</span><span>${tactical?'05 ataques':'05 colegas'} <b>/</b> Tempo real</span></footer>`;
}
function briefing(){
  cancelAnimationFrame(frame);game=null;paused=false;
  voice?.pause();voice=null;
  document.body.className='briefing';
  main.innerHTML=`<section class="transmission" aria-labelledby="sender">
    <div class="studio">
      <img src="assets/media/acb79230425d1806.webp" alt="Sérgio chama a equipe pelo rádio na sala de TI">
      <span>${icon('pin')} Bloco H • Sala de TI</span>
    </div>
    <div class="signal">
      <div class="kicker">${icon('radio')} Canal do turno • 05:10</div>
      <h1 id="sender">Sérgio</h1>
      <p class="position">Supervisor de TI</p>
      <blockquote>“Olá, pessoal! Hoje a <strong>Mina Serrote</strong> está na mira de uma campanha de golpes. Cada pino da maquete é um colega nosso sendo atacado. Inspecione as telas e aja pelos botões. Se algo der errado, acione o Wagner, o Carlos e o Thiago, da resposta a incidentes.”</blockquote>
      <audio id="briefAudio" preload="metadata" src="assets/media/b5007230054a0fc8.mp3"></audio>
      <div class="player">${button('listen',icon('play')+'Ouvir Sérgio')}<div aria-hidden="true"><i></i></div><time>00:00</time></div>
      ${tactical?'':'<p class="turnIntro">Você começa como <b>Júlia, do Bloco H</b>. Duas mensagens de Paulo acabam de chegar à sua caixa de entrada.</p>'}
      ${next('begin',tactical?'Assumir o plantão':'Abrir meu e-mail')}
    </div>
  </section>`;
  window.scrollTo(0,0);main.focus({preventScroll:true});
  const a=$('#briefAudio'),b=$('[data-a=listen]');
  const sync=()=>{
    b.innerHTML=a.ended?icon('reset')+'Ouvir de novo':a.paused?icon('play')+'Ouvir Sérgio':icon('pause')+'Pausar áudio';
    $('.player i').style.width=(a.duration?100*a.currentTime/a.duration:0)+'%';
    write('.player time',clock(a.currentTime));
  };
  const update=()=>{if(a.isConnected&&!a.error)sync();};
  for(const event of ['play','pause','ended','timeupdate'])a.addEventListener(event,update);
  a.onerror=()=>{
    if(a.isConnected)$('.player').textContent='Áudio indisponível. Leia a mensagem acima.';
  };
  if(sound)a.play().catch(update);
}
function listen(){
  const a=$('#briefAudio');
  if(!a||a.error)return;
  if(!a.paused){a.pause();return;}
  if(!sound){sound=true;audioIcon();}
  if(a.ended)a.currentTime=0;
  a.play().catch(()=>{});
}
function pulse(freq,length=.12,vol=.05,end=freq){
  if(!sound||paused)return;
  try{
    ctx ||= new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
    const t=ctx.currentTime,o=ctx.createOscillator(),v=ctx.createGain();
    o.type='triangle';o.frequency.value=freq;o.frequency.exponentialRampToValueAtTime(end,t+length);
    v.gain.value=.001;v.gain.linearRampToValueAtTime(vol,t+.015);
    v.gain.exponentialRampToValueAtTime(.001,t+length);o.connect(v).connect(ctx.destination);
    o.start();o.stop(t+length+.01);
  }catch{}
}
function respostaCarlos(){
  voice?.pause();voice=null;
  if(game.phase!=='review'||!game.round.voz||!sound||paused)return;
  voice=new Audio('assets/media/'+game.round.voz+'.mp3');
  voice.volume=.74;voice.play().catch(()=>{});
}
function sendMap(){
  if(!game||!ready3D)return;
  $('#world').contentWindow.postMessage({channel:'cerco',spots:SETORES,paused:paused||['lost','end'].includes(game.phase),
    kind:game.round.tipo,hot:[...game.exposed],safe:[...game.closed,...game.shields],dark:game.index>=2,angle},'*');
}
window.addEventListener('message',e=>{
  if(!game||e.source!==$('#world')?.contentWindow||e.origin!==location.origin)return;
  if(e.data?.channel==='maquete-pronta'){ready3D=true;sendMap();}
  if(e.data?.channel==='maquete-pontos'){
    coords=e.data.points;$('#field').classList.add('model');write('#viewmode','Maquete 3D');
    position();
  }
});
function position(){
  for(const [k,s] of Object.entries(SETORES)){
    const [x,y]=coords[k]||s.slice(3);
    const b=$('#node-'+k);
    b.style.left=Math.max(12,Math.min(88,x))+'%';
    b.style.top=Math.max(16,Math.min(84,y))+'%';
  }
}
function start(){
  $('#briefAudio')?.pause();window.scrollTo(0,0);
  document.body.className='control';
  main.innerHTML=`<section class="monitor">
    <div class="hud">
      <span class="brand"><img src="escudo.svg" alt="">MVV <span>CYBER</span></span>
      <div class="integrity"><small>Integridade <strong id="health">100%</strong></small><div><i></i></div></div>
      <span class="time">T + <b id="clock">00:00</b></span>
      ${button('audio',icon(sound?'audio':'mute'))}${button('pause',icon('pause'))}
    </div>
    <div id="field">
      <iframe id="world" title="Maquete da Mina Serrote" aria-hidden="true" tabindex="-1"></iframe>
      <canvas id="flow" aria-hidden="true"></canvas>
      <div class="maphead"><span><i></i> Mina Serrote</span><span id="viewmode">Mapa tático</span></div>
      <div id="sites">${Object.entries(SETORES).map(([k,[label]])=>`<button data-a="site" data-k="${k}" id="node-${k}"><i></i><span>${label}</span></button>`).join('')}</div>
      <div class="rotate">${button('left','↶')}${button('right','↷')}</div>
      <div id="mapmsg" role="status"></div>
    </div>
    <aside class="dispatch">
      <div class="headcase"><span id="wave"></span><span class="red" id="status"></span></div>
      <h1 id="title"></h1>
      <div id="feed"></div>
      <div id="source"></div>
      <div class="meter"><div><strong id="loss">0</strong> <span id="counter"></span></div><span id="sectors"></span></div>
      <div id="activity"></div>
    </aside>
    <aside id="casebook" tabindex="-1" aria-label="Rádio e registros" hidden></aside>
    <div class="commands">
      <div><small id="role">Rádio do turno</small><div id="order" aria-live="polite"></div></div>
      <button id="call" data-a="call"></button>
    </div>
  </section>`;
  for(const [action,name] of Object.entries({audio:'Som do plantão',pause:'Pausar',left:'Girar à esquerda',right:'Girar à direita'}))
    $('main [data-a="'+action+'"]').setAttribute('aria-label',name);
  main.focus({preventScroll:true});
  coords={};ready3D=false;angle=0;paused=false;
  $('#world').src='turno.html?plantao';
  position();newRound();
  cancelAnimationFrame(frame);prev=performance.now();frame=requestAnimationFrame(loop);
}
function newRound(){
  game=new Plantao();game.notify=onEvent;
  onEvent('start');
}
function log(msg,n=3){
  lastEvent=msg;eventUntil=performance.now()+n*1000;
  write('#mapmsg',msg);$('#mapmsg').hidden=false;
}
function cinematic(){
  const r=game.round;
  $('#feed').innerHTML=(r.video?`<video playsinline loop muted preload="auto" poster="assets/media/${r.foto}" src="assets/media/${r.video}.mp4"></video>`:`<img alt="" src="assets/media/${r.foto}">`)+
    `<span>CAM ${num(game.index+1)} • ${SETORES[r.setor][0]}</span>`;
  const v=$('#feed video');
  if(v){
    v.muted=true;v.onerror=()=>{const still=new Image();still.src=v.poster;still.alt='';v.replaceWith(still);$('#feed button')?.remove();};
    const toggle=document.createElement('button');toggle.dataset.a='video';
    const update=()=>{toggle.innerHTML=icon(v.paused?'play':'pause');toggle.setAttribute('aria-label',v.paused?'Reproduzir cena':'Pausar cena');};
    toggle.onclick=()=>v.paused?v.play().catch(()=>{}):v.pause();
    v.onplay=v.onpause=update;update();$('#feed').append(toggle);
    if(!reduced)v.play().catch(()=>{});
  }
  $('#source').innerHTML='<b>'+r.autor+'</b> “'+r.frase+'”'+
    '<div class="context">'+(game.supportText||game.story.abertura)+'</div>';
}
function onEvent(type,k){
  const name=SETORES[k]?.[0],g=game,r=g.round;
  const alarms=['start','breach','spread'];
  if(alarms.includes(type)){
    pulse(740,.52,.12,310);heartbeat=0;
    $('#field').classList.add('hit');clearTimeout(shakeTimer);
    shakeTimer=setTimeout(()=>$('#field')?.classList.remove('hit'),530);
  }
  if(type==='start'){
    displayed='';watch=-1;reading=false;
    $('.monitor').classList.remove('reading','summaryMode');
    $('#casebook').hidden=true;$('.dispatch').hidden=false;$('.dispatch').scrollTop=0;
    $('.monitor').classList.remove('clear');
    write('#wave',g.story.hora+' • OS 318 / '+num(g.index+1));write('#status','Ao vivo');
    write('#title',r.titulo);write('#counter',r.contador);voice?.pause();voice=null;cinematic();
    log(r.tipo==='wiper'?'Dois focos simultâneos':r.titulo+' • '+SETORES[r.setor][0],3.2);
  }else if(type==='review'||type==='clear'){
    voice?.pause();tone();
    $('.monitor').classList.add('clear','summaryMode');
    if(type==='clear'||!reading)setReading(false);
    if(reading)refreshContact();
    resultPanel();
    if(type==='review')respostaCarlos();
    log(type==='clear'?'Registro concluído':'Focos contidos • Consulte o rádio',2.4);
  }else if(type==='dispatch'){
    tone();log('Destino • '+name,2);
  }else if(type==='update'){
    write('#source .context',updates[g.index]);pulse(670,.12);
  }else if(type==='correction'){
    tone(false);refreshContact();
    if(g.index===3)write('#digits',g.dial.padEnd(3,'–'));
    $('#choiceNote')?.scrollIntoView({block:'nearest'});
    return;
  }else if(type==='record'){
    tone();setReading(false);
    write('#source .context',g.story.acerto);log('Registro recebido • Central',2);
  }else if(type==='lost'||type==='end'){finish(type==='lost');return;}
  else if(type==='push'){pulse(930,.17,.08);log('Novo pedido no celular',1.7);}
  else if(type==='breach'||type==='spread')log(g.physical?'Acesso indevido • Segurança a caminho':g.shields.has(k)?'Barreira da usina interceptou o ataque':'Ataque avançou • '+name);
  else if(type==='radio'){tone();log(g.physical?'Segurança acionada':'TI acionada • Canal aberto',2);}
  else if(type==='arrived'){tone();log(g.physical?'Segurança em posição':'Equipe de resposta conectada',2);}
  else if(type==='secured')log('Resta um foco na rede. Isole os terminais vermelhos.');
  else if(type==='shield'||type==='isolate'){tone();log(name+(type==='shield'?' • Barreira ativa':' • Terminal isolado'),2);}
  else if(type==='internal'){tone(false);log('Canal autorizado do RH • Mantenha ativo');}
  else if(type==='clean'){log('Setor sem ameaça • Continue monitorando');}
  else if(type==='needCall'){tone(false);log('Acione a TI pelo rádio primeiro');}
  else if(type==='wait'){log('TI a caminho • Proteja os destinos amarelos');}
  else if(type==='device'){log('Interrompa a atividade no painel primeiro');}
  else if(type==='gate'||type==='deny'||type==='revoke'){tone();log({gate:'Catraca travada',deny:'Acesso negado',revoke:'Compartilhamento removido'}[type],1.3);}
  updatePanel();sendMap();
}
function updatePanel(){
  const g=game,r=g.round;
  for(const [k,[label]] of Object.entries(SETORES)){
    const el=$('#node-'+k);
    const selectable=g.phase==='rest'&&Object.hasOwn(g.story.destinos,k);
    const state=selectable?(g.assignment===k?'chosen':'available'):g.closed.has(k)?'closed':g.shields.has(k)?'safe':g.exposed.has(k)?'hot':g.routes.some(a=>a.dest===k)?'risk':'idle';
    if(el.className===state)continue;
    el.className=state;
    el.firstChild.innerHTML=state==='hot'?'!':icon({available:'radio',chosen:'check',risk:'target',safe:'shield',closed:'check',idle:'cube'}[state]);
    el.setAttribute('aria-label',label+' • '+({available:'receber reforço',chosen:'reforço selecionado',hot:'sob ataque',closed:'contido',safe:'protegido',idle:'normal',risk:'em risco'}[state]));
  }
  setOrders();
  if(g.phase==='rest'){showAssignment();return;}
  if(g.phase==='review')return;
  const panel=$('#activity');
  const fingerprint=[g.index,g.phase,g.pending.join(),g.sent,[...g.danger].join(),g.gate].join('|');
  if(displayed===fingerprint)return;
  if(r.tipo==='mfa' && g.pending.length && $('#push')){
    write('#pushCount','Login VPN • '+g.pending[0]+' de '+g.maxPush);
    displayed=fingerprint;
    return;
  }
  displayed=fingerprint;
  if(r.tipo==='mfa'){
    panel.innerHTML=g.pending.length?`<div id="push"><span>${icon('phone')} <span id="pushCount">Login VPN • ${g.pending[0]} de ${g.maxPush}</span> <small>Novo aparelho</small></span>${button('deny','Negar')}</div>`:'<div class="summary">'+(g.sent===g.maxPush?'Pedidos negados':'Monitorando novas solicitações…')+'</div>';
  }else if(r.tipo==='leak'){
    const destinations={rh:'RH • interno',externo:'Conta pessoal',publico:'Link público'};
    panel.innerHTML='<div class="shares">'+g.links.map(key=>`<button data-a="revoke" data-k="${key}" ${key!=='rh'&&!g.danger.has(key)?'disabled':''}>${destinations[key]}<b>${key!=='rh'&&!g.danger.has(key)?'Revogado':'Revogar'}</b></button>`).join('')+'</div>';
  }else if(g.physical){
    panel.innerHTML=g.gate?'<div class="summary">Catraca travada</div>':'<label class="gate">Arraste para travar <input aria-label="Trava da catraca" type="range" value="0" min="0" max="100" step="5" id="bolt"></label>';
  }else panel.innerHTML='<div id="filelog"></div><small id="routes"></small>';
}
function liveText(){
  const g=game,secs=g.time,r=g.round;
  write('#clock',clock(g.elapsed));write('#health',Math.ceil(g.integrity)+'%');
  $('.integrity i').style.width=g.integrity+'%';$('.integrity').classList.toggle('low',g.integrity<38);
  write('#loss',Math.floor(g.count).toLocaleString('pt-BR'));
  write('#counter',Math.floor(g.count)===1?r.unidade:r.contador);
  write('#sectors',g.phase!=='live'?'Estável':g.exposed.size+(g.exposed.size===1?' foco':' focos'));
  if(lastEvent&&performance.now()>=eventUntil){$('#mapmsg').hidden=true;lastEvent='';}
  if(g.phase!=='live')return;
  if(g.called&&!g.ready&&!reading)write('#role','Equipe a caminho • '+Math.ceil(g.arrival-secs)+'s');
  if(reading)write('#caseStatus',Math.floor(g.count)+' '+(Math.floor(g.count)===1?r.unidade:r.contador));
  if(g.task&&!g.breach)write('#status','Risco em '+Math.ceil(r.tempo-secs)+'s');
  else write('#status',g.breach?'Crítico':'Ao vivo');
  if($('#filelog')){
    const n=Math.floor(g.count), wiping=r.tipo==='wiper';
    if(Math.floor(secs*2)!==watch){
      watch=Math.floor(secs*2);
      const files=wiping?['entrada','visitantes','controle','acessos']:['contrato','romaneio','pesagem','turno','estoque'];
      $('#filelog').innerHTML=[0,1,2].map((off)=>Math.max(0,n-off)).map(i=>'<div><b>'+(wiping?'APAGADO':'BLOQUEADO')+'</b> '+files[i%files.length]+'_'+String(i+1).padStart(3,'0')+(wiping?'.csv':'.xlsx.lock')+'</div>').join('');
    }
    const next=g.routes.reduce((t,a)=>Math.min(t,a.duration+a.start-secs),Infinity);
    write('#routes',Number.isFinite(next)?'Propagação em '+Math.ceil(next)+'s':'Sem conexões expostas');
  }
}
function draw(){
  const c=$('#flow'),w=c.clientWidth,h=c.clientHeight, d=Math.min(2,devicePixelRatio);
  if(!w||!h)return;
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){
    c.width=Math.round(w*d);c.height=Math.round(h*d);
  }
  const pen=c.getContext('2d');pen.setTransform(d,0,0,d,0,0);pen.clearRect(0,0,w,h);
  const points={};
  for(const k in SETORES){
    const b=$('#node-'+k);points[k]=[b.offsetLeft,b.offsetTop];
  }
  const time=game.elapsed;
  pen.lineCap='round';
  const dot=(x,y,r,col)=>{pen.fillStyle=col;pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);pen.fill();};
  if(!$('#field').classList.contains('model')){
    pen.strokeStyle='#87ebcb6e';pen.lineWidth=1;
    for(const [a,b] of [['portaria','blocoH'],['portaria','usina'],['usina','lab'],['lab','recepcao'],['recepcao','blocoH']]){
      pen.beginPath();pen.moveTo(...points[a]);pen.lineTo(...points[b]);pen.stroke();
    }
  }
  for(const l of game.routes){
    const [x,y]=points[l.src],[u,v]=points[l.dest],bend=Math.min(72,Math.hypot(x-u,y-v)*.21);
    const p=Math.min(1,(game.time-l.start)/l.duration);
    const at=t=>[x+(u-x)*t,y+(v-y)*t-4*bend*t*(1-t)];
    const stroke=(stop,color,width)=>{
      pen.beginPath();pen.moveTo(x,y);
      pen.quadraticCurveTo(x+(u-x)*stop/2,y+((v-y)/2-2*bend)*stop,...at(stop));
      pen.lineWidth=width;pen.strokeStyle=color;pen.stroke();
    };
    stroke(1,'#0b1317ca',8);pen.setLineDash([4,7]);stroke(1,'#ffce72',2);pen.setLineDash([]);
    stroke(p,'#ff392e',5);stroke(p,'#ffa493',2);
    if(!reduced)for(let i=0;i<3;i++)dot(...at(((time*.54+i/3)%1)*p),3,'#fff4e4');
    pen.shadowColor='#ff2616';pen.shadowBlur=13;dot(...at(p),7,'#ff3021');dot(...at(p),3.5,'#fff6d8');pen.shadowBlur=0;
  }
  for(const k of game.exposed){
    const [x,y]=points[k],a=reduced ? .45 : time%1;
    const halo=pen.createRadialGradient(x,y,9,x,y,68);
    halo.addColorStop(0,'rgba(245,45,15,'+(.54-.22*a)+')');halo.addColorStop(1,'rgba(220,20,5,0)');
    dot(x,y,68,halo);
    pen.lineWidth=2;pen.strokeStyle='rgba(255,85,65,'+(1-a)+')';pen.beginPath();pen.arc(x,y,22+a*27,0,Math.PI*2);pen.stroke();
  }
}
function loop(now){
  const dt=Math.max(0,Math.min(1,(now-prev)/1000));prev=now;
  if(!game||paused||['lost','end'].includes(game.phase))return;
  game.tick(dt*(slow ? .5 : 1)*(reading ? .2 : 1));
  if(['lost','end'].includes(game.phase))return;
  liveText();draw();
  if(game.phase==='live'&&game.elapsed>=heartbeat){
    heartbeat=game.elapsed+(game.exposed.size>1?.67:1.32);pulse(90,.22,.075,42);
  }
  frame=requestAnimationFrame(loop);
}
let resumeVideo=false;
function pause(){
  if(paused||!game||!['live','review','rest'].includes(game.phase))return;
  paused=true;cancelAnimationFrame(frame);sendMap();
  const v=$('#feed video');resumeVideo=v&&!v.paused;v?.pause();voice?.pause();
  popup('Plantão em pausa',`<p>${game.round.frase}</p>
  <p>${$('#order').textContent}</p>
  <p>O vermelho indica um foco ativo. O amarelo marca o próximo destino do ataque. A equipe de TI pode proteger esses destinos enquanto se desloca.</p>
  <label class="slow"><input type="checkbox" id="slow" ${slow?'checked':''}> Reduzir a velocidade pela metade</label>
  ${next('resume','Retomar plantão')}${button('exit','Sair para o início','text')}`);
}
function resume(){
  if(!paused)return;
  paused=false;sendMap();
  if(resumeVideo)$('#feed video')?.play().catch(()=>{});
  if(voice&&sound&&game.phase==='review'&&!voice.ended)voice.play().catch(()=>{});
  prev=performance.now();frame=requestAnimationFrame(loop);
}
function finish(lost){
  voice?.pause();$('#feed video')?.pause();sendMap();
  tone(!lost);
  const report=game.results.map(a=>`<details><summary>${INCIDENTES[a.round].titulo} • ${a.seconds}s</summary>
   <p>${a.count} ${a.count===1?INCIDENTES[a.round].unidade:INCIDENTES[a.round].contador}. ${a.spread?'Houve agravamento do incidente.':'O ataque ficou restrito ao foco inicial.'}</p>
   <p>${INCIDENTES[a.round].licao}</p>
   <p>${a.mistakes?'Correções durante a resposta • '+a.mistakes+'.':'Registro conferido sem correções.'}</p>
   ${a.assignment?'<p><b>Reforço • '+SETORES[a.assignment][0]+'</b> '+ROTEIRO[a.round].destinos[a.assignment][2]+'</p>':''}</details>`).join('');
  const best=Math.round(game.integrity*10+game.results.reduce((n,a)=>n+Math.max(0,100-15*a.mistakes-12*a.spread)+a.blocked*25,0));
  let record=best;
  if(!lost&&!slow)try{record=Math.max(best,Number(localStorage.getItem('mvv.plantao.318.recorde'))||0);localStorage.setItem('mvv.plantao.318.recorde',String(record));}catch{}
  dialog.innerHTML=`<div class="filetag"><span>MVV Cyber • ${clock(game.elapsed)}</span>Mina Serrote</div>
    <h2 id="dialogTitle">${lost?'Operação interrompida':'Mina sob controle'}</h2>
    <p>${lost?'A integridade chegou a zero. A equipe vai retomar este incidente com reforço. '+game.round.licao:'A equipe conteve os cinco incidentes. '+(slow?'Plantão em ritmo reduzido.':'Você fez '+best+' pontos. Recorde local de '+record+'.')}</p>
    ${lost?'':'<p><b>06:00 • Passagem de turno</b><br>'+ (game.results[0].assignment==='blocoH'?'A equipe reduziu a pressão sobre a conta de Sérgio. ':'A barreira protegeu a usina. ')+(game.results[1].assignment==='lab'?'O laboratório recuperou os registros até 05:30, poupando 25 minutos de conferência.':'O apoio à recepção reduziu o ritmo do vazamento. A equipe conciliou o livro em papel a partir das 05:05.')+'</p>'+report}
    ${next(lost?'retry':'restart',lost?'Repetir a ocorrência':'Novo plantão')}${button('exit','Voltar ao início','text')}`;
  dialog.showModal();dialog.scrollTop=0;
}
function exitGame(){
  cancelAnimationFrame(frame);voice?.pause();game=null;paused=false;dialog.close();home();audioIcon();
}
document.addEventListener('input',e=>{
  if(e.target.id==='slow'){slow=e.target.checked;if(game)setOrders();}
  if(e.target.id==='backup')changeCopy(e.target.value);
  if(e.target.id==='bolt'&&Number(e.target.value)===100)game.closeGate();
});
document.addEventListener('pointerdown',e=>{
  if(e.target.closest('#push')&&!e.target.closest('button'))dragStart=e.clientX;
});
document.addEventListener('pointerup',e=>{
  if(dragStart!=null&&dragStart-e.clientX>45&&!paused)game?.deny();
  dragStart=null;
});
document.addEventListener('pointercancel',()=>dragStart=null);
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||b.disabled)return;
  switch(b.dataset.a){
    case 'home':home();break;
    case 'start':briefing();break;
    case 'listen':listen();break;
    case 'begin':if(tactical)start();else Colega.start();break;
    case 'site':game.act(b.dataset.k);break;
    case 'call':game.call();break;
    case 'deny':game.deny();break;
    case 'revoke':game.revoke(b.dataset.k);break;
    case 'advance':if(game.phase==='rest')game.begin();break;
    case 'left':case 'right':angle=Math.max(-.26,Math.min(.26,angle+(b.dataset.a==='left'?-.13:.13)));sendMap();break;
    case 'pause':pause();break;
    case 'exit':exitGame();break;
    case 'retry':case 'restart':
      dialog.close();if(b.dataset.a==='restart'){briefing();break;}
      game.begin(true);
      prev=performance.now();frame=requestAnimationFrame(loop);break;
    case 'audio':sound=!sound;audioIcon();b.innerHTML=icon(sound?'audio':'mute');b.setAttribute('aria-pressed',String(sound));
      if(!sound){voice?.pause();$('#briefAudio')?.pause();}
      else if($('#briefAudio'))listen();
      else tone();break;
    default:playDecision(b.dataset.a,b);break;
    case 'help':if(!tactical){Colega.help();break;}popup('Plantão em tempo real',`<p>Durante o ataque, use o rádio e aja na maquete. Proteja os destinos amarelos e isole os terminais vermelhos quando a TI chegar.</p><p>Negue pedidos de login, corte envios indevidos e trave a catraca. Abra Rádio e registros para ouvir a equipe e examinar documentos. O relógio roda a 20% enquanto você lê. Depois da contenção, leia sem limite e escolha na maquete para onde enviar a equipe móvel.</p><p>Esta é uma simulação. Na empresa, informe o incidente pelos canais oficiais e deixe as intervenções técnicas com a equipe autorizada.</p>`);break;
    case 'gallery':popup('Cenas da mina','<div id="film"></div><div class="filmList">'+films.map(([title],k)=>`<button data-a="film" data-i="${k}">${num(k+1)} · ${title}</button>`).join('')+'</div>');film(0);break;
    case 'film':film(Number(b.dataset.i));break;
    case 'close':case 'resume':dialog.close();break;
  }
});
dialog.onclose=()=>{dialog.replaceChildren();resume();};
dialog.oncancel=e=>{if(game&&['end','lost'].includes(game.phase))e.preventDefault();};
document.addEventListener('visibilitychange',()=>{if(document.hidden){$('#briefAudio')?.pause();pause();}});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!dialog.open&&game){e.preventDefault();if(reading)setReading(false);else pause();}
});
$('[data-a="help"]').innerHTML=icon('help');
audioIcon();home();
