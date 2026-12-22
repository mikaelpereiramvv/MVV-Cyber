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
const key = 'mvv.serrote.carga047.v1';
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(data) && data.length<=casos.length &&
      data.every(i => Number.isInteger(i) && i>=0 && i<3)) return data;
  } catch {}
  return [];
}
let dial='', branch=0;
let log = load(), saved = true, sound = false, ctx, current='home', phase, selected, choice, order, recovery, last;
function save() {
  try { localStorage.setItem(key,JSON.stringify(log)); saved=true; }
  catch { saved=false; }
}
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
function shuffled(length) {
  const arr=Array.from({length},(_,i)=>i);
  for(let i=length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1)); [arr[i],arr[j]]=[arr[j],arr[i]];
  }
  return arr;
}
function page(name,content) {
  current=name;
  document.body.className=name;
  $('#journal').hidden=name==='home';
  main.innerHTML=content;
  main.focus({preventScroll:true}); window.scrollTo(0,0);
}
function home() {
  page('home',`<div class="cover">
    <div class="overline"><i></i>Operação<i></i></div>
    <h1>Escudo<br><em>Verde</em></h1>
    <p>Alguém quer desviar a carga 047. Investigue as pistas e proteja a equipe da Mina Serrote.</p>
    ${next('start',log.length===6?'Ver resultado':log.length?'Continuar investigação':'Iniciar investigação')}
    <div class="links"><a href="./turno.html">${icon('cube')}Maquete 3D</a>
    ${button('gallery',icon('film')+'Vídeos')}</div>
  </div>
  <footer><span>${icon('pin')}Mina Serrote <b>/</b> AL</span>
  <span>${log.length?num(log.length)+' de 06 concluídos':'06 capítulos'} <b>/</b> ${log.length?button('reset','Recomeçar'):'Segurança cibernética'}</span></footer>`);
}
function intro() {
  page('intro',`<div class="introcopy"><div class="kicker">${icon('radio')} 05:40 &nbsp; / &nbsp; Canal da operação</div>
  <h1>Carga 047</h1>
  <p>O primeiro caminhão ainda está na balança quando Lia, a supervisora do turno, chama pelo rádio.</p>
  <blockquote>“Tem duas rotas pra mesma carga. Só assinei uma. Descubra de onde saiu a outra antes de abrir a cancela.”</blockquote>
  <p>Você está de plantão. Confira as pistas em cada setor e escolha como agir. O rádio acaba de tocar na portaria.</p>
  ${next('begin','Atender chamado')}</div>`);
}
function begin() {
  if(log.length===casos.length) return finish();
  if(log.length===4) {
    branch=210+Math.floor(Math.random()*80);
    casos[4].pistas[2][2]='Ramal '+branch+' • Supervisão. A equipe de plantão também atende por ele.';
    casos[4].pistas[0][2]='A mensagem pede retorno pelo ramal '+(branch+1)+'. A gravação pode ser imitada.';
  }
  selected=new Set(); last=null; phase='inspect'; choice=null;
  order=shuffled(3); recovery=shuffled(2);
  scene();
}
function echo() {
  switch(log.length) {
    case 1: return log[0]===0?'O visitante ficou do lado de fora. Mesmo assim, alguém conhece o endereço da expedição.':'A segurança está revisando a entrada que você relatou.';
    case 2: return log[1]===2?'Com o computador reserva bloqueado, a equipe depende do tablet de Beto.':'';
    case 3: return log[2]===0?'O acesso do aplicativo foi recusado. As notificações, porém, continuam.':'A TI está verificando a permissão que Beto concedeu.';
    case 4: return log[3]===1?'A TI investiga a sessão que foi aprovada. Até lá, verifique quem está falando.':'';
    case 5: return log[4]===2?'Inclua a ordem incorreta que chegou ao motorista.':'';
    default: return '';
  }
}
function scene() {
  const c=casos[log.length];
  page('field',`<section class="chapter">
    <div class="track"><span>Carga 047</span><div>${casos.map((_,i)=>'<i class="'+(i<log.length?'done':i===log.length?'here':'')+'"></i>').join('')}</div> ${num(log.length+1)} / 06</div>
    <article class="story">
      <div class="shot"><img src="assets/operacao/${c.foto}.webp" alt=""><span>${icon('pin')} ${c.lugar} &nbsp; / &nbsp; ${c.hora}</span></div>
      <h1>${c.titulo}</h1>
      <blockquote>${c.fala}</blockquote><p>${c.relato}</p>
      ${echo()?'<small>'+echo()+'</small>':''}
    </article>
    <section class="file" tabindex="-1"></section>
    </section>`);
  renderFile(false);
}
function renderFile(focus=true) {
  const c=casos[log.length], f=$('.file');
  let html=`<div class="filetag"><span>${icon(c.icone)}${c.fonte}</span>EV–${num(log.length+1)}</div>`;
  if(phase==='inspect') {
    html+=`<h2>${c.marcar?'Faça sua seleção':'Examine as pistas'}</h2><p>${c.pedido}</p><div class="rows">`;
    html+=c.pistas.map(([l,t],i)=>`<button data-a="clue" data-i="${i}" aria-pressed="${selected.has(i)}"><span><small>${l}</small>${t}</span>${icon(selected.has(i)?'check':c.marcar?'paper':'search')}</button>`).join('');
    html+=`</div><div role="status" id="hint">${last===null?(c.marcar?'Escolha dois itens.':'Toque em cada registro para ler os detalhes.'):c.pistas[last][2]}</div>
      <button class="cta" data-a="decide" ${selected.size<2?'disabled':''}>${c.marcar?'Conferir seleção':'Tomar decisão'} ${icon('arrow')}</button>`;
  } else if(phase==='decide') {
    html+=`<h2>${c.pergunta}</h2>${actions(order,c.acoes.map(x=>x[0]))}${button('inspect',icon('back')+'Rever pistas','text')}`;
  } else if(phase==='dial') {
    html+='<h2>Ligue para a supervisão</h2><p>A carga está em espera. Digite o ramal da lista interna no telefone simulado.</p>';
    html+='<div class="phone"><output aria-live="polite" id="digits">_ _ _</output><div>';
    for(const d of '123456789') html+=button('digit',d);
    html+=button('erase','Limpar')+button('digit','0')+button('call','Ligar')+'</div></div>';
    html+='<div id="hint" role="status">Consulte os registros se precisar.</div>'+button('inspect',icon('back')+'Rever pistas','text');
  } else if(phase==='recover') {
    html+=`<h2>Como reduzir o impacto?</h2><p>${c.acoes[choice][1]}</p>${actions(recovery,c.resgate)}<div id="hint" role="status">Você ainda pode agir. Escolha o próximo passo.</div>`;
  } else {
    html+=`<div class="stamp">${icon('check')}${choice?'Resposta corrigida':'Decisão segura'}</div><h2>${c.tema}</h2>
      <p>${choice?c.resgate[2]:c.acoes[0][1]}</p><div class="note">${c.licao}</div>
      <p>${c.fecho}</p>${next('next',log.length===5?'Encerrar turno':'Próximo capítulo')}`;
  }
  f.innerHTML=html;
  if (focus) {
    f.focus({preventScroll:true});
    if (f.getBoundingClientRect().top<0 || innerWidth<850) f.scrollIntoView({block:'start'});
  }
}
function actions(ids,list) {
  return '<div class="rows options">'+ids.map((i,k)=>`<button data-a="choose" data-i="${i}"><b>${'ABC'[k]}</b>${list[i]}</button>`).join('')+'</div>';
}
function clue(i) {
  const c=casos[log.length];
  if (c.marcar && selected.has(i)) {selected.delete(i); last=null;}
  else { selected.add(i); last=i; }
  renderFile(false);
  $('[data-a="clue"][data-i="'+i+'"]').focus({preventScroll:true});
  tone();
}
function decide() {
  const c=casos[log.length];
  if(!c.chaves.every(i=>selected.has(i)) || (c.marcar && selected.size!==2)) {
    tone(false);
    $('#hint').textContent=c.marcar?'Revise os itens marcados. Mantenha apenas os dois que atendem ao pedido.':'Falta conferir '+c.pistas[c.chaves.find(i=>!selected.has(i))][0].toLowerCase()+'.';
    return;
  }
  phase='decide'; renderFile();
}
function choose(i) {
  if(phase==='decide') {
    choice=i; phase=i?'recover':'feedback';
    if(log.length===4 && !i){ dial=''; phase='dial'; }
  } else if (phase==='recover') {
    if(i) { $('#hint').textContent=casos[log.length].resgate[2]+' Tente novamente.'; tone(false); return; }
    phase='feedback';
  }
  tone(!i); renderFile();
}
function notes() {
  return log.map((a,i)=>`<details><summary>${num(i+1)} &nbsp; ${casos[i].tema}<small>${a?'Corrigida':'Segura'}</small></summary>
    <p>Você escolheu “${casos[i].acoes[a][0]}”</p><p>${casos[i].acoes[a][1]}</p>
    ${a?'<p><strong>Recuperação</strong> · '+casos[i].resgate[0]+'</p>':''}
    <p>${casos[i].licao}</p></details>`).join('');
}
function finish() {
  const safe=log.filter(i=>i===0).length;
  page('finish',`<div class="report file"><div class="filetag"><span>${icon('book')}Diário de turno</span>06:25</div>
    <h1>${safe===6?'Desvio evitado':'Rota recuperada'}</h1>
    <p>${safe===6?'Você interrompeu cada tentativa antes que ela avançasse.':'Você corrigiu decisões de risco e ajudou a equipe a conter o incidente.'} A carga 047 chegou ao pátio norte.</p>
    <div class="counts"><div><b>${safe}/6</b> decisões seguras de primeira</div><div><b>${6-safe}</b> ${safe===5?'correção':'correções'} no turno</div></div>
    <h2>O que levar para o trabalho</h2>${notes()}
    <div class="links">${button('reset',icon('reset')+'Jogar de novo')}<a href="./turno.html">${icon('cube')}Maquete 3D</a></div></div>`);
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
dialog.onclose=()=>dialog.replaceChildren();
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');
  if(!b || b.disabled) return;
  const i=Number(b.dataset.i);
  switch(b.dataset.a) {
    case 'home': if(current==='field') popup('Voltar ao início?','<p>Seu progresso fica salvo até o último capítulo concluído. O capítulo atual recomeça.</p>'+next('leave','Voltar ao início')); else home(); break;
    case 'leave': dialog.close(); home(); break;
    case 'start': log.length?begin():intro(); tone(); break;
    case 'begin': begin(); tone(); break;
    case 'clue': clue(i); break;
    case 'decide': decide(); break;
    case 'digit': if(dial.length<3) dial+=b.textContent; $('#digits').textContent=dial.padEnd(3,'_').split('').join(' ');tone();break;
    case 'erase': dial=''; $('#digits').textContent='_ _ _';break;
    case 'call':
      if(dial===String(branch)) {phase='feedback';tone();renderFile();}
      else {
        $('#hint').textContent=Number(dial)===branch+1?'Esse ramal veio da mensagem suspeita. Consulte a lista interna.':'Confira os três dígitos no diretório da equipe e tente de novo.';
        dial=''; $('#digits').textContent='_ _ _'; tone(false);
      }
      break;
    case 'choose': choose(i); break;
    case 'inspect': phase='inspect'; renderFile(); break;
    case 'next': log.push(choice); save(); begin(); break;
    case 'audio': sound=!sound; audioIcon(); tone(); break;
    case 'journal': popup('Diário de turno',`<p>${log.length} de 6 capítulos concluídos. ${saved?'O progresso é salvo neste navegador ao avançar cada capítulo.':'O navegador impediu o salvamento. O progresso dura só nesta página.'}</p>`+notes()); break;
    case 'reset': popup('Recomeçar a campanha?','<p>Isso apaga as decisões da carga 047 neste navegador.</p>'+next('new','Apagar e recomeçar')); break;
    case 'new': dialog.close(); log=[]; save(); intro(); break;
    case 'help': popup('Como jogar',`<p><b>Na campanha</b>, toque nos registros para conferir detalhes. Em algumas etapas, marque dois itens. Toque de novo para desmarcar.</p><p>Escolha sua ação. Se houver risco, pratique a recuperação. Não há contagem regressiva. O diário guarda os capítulos concluídos neste navegador.</p><p><b>Na maquete 3D</b>, investigue nove casos independentes pelos pinos ou por Fichas. A câmera é opcional. O progresso desse modo vale para a sessão.</p><p>Os vídeos da maquete são silenciosos. As ilustrações e situações são fictícias. Em caso real, use os canais oficiais da empresa.</p>`); break;
    case 'gallery': popup('Cenas da maquete','<div id="film"></div><div class="filmList">'+films.map(([title],k)=>`<button data-a="film" data-i="${k}">${num(k+1)} · ${title}</button>`).join('')+'</div>'); film(0); break;
    case 'film': film(i); break;
    case 'close': dialog.close(); break;
  }
});
$('#journal').innerHTML=icon('book')+'<span>Diário</span>';
$('#journal').setAttribute('aria-label','Diário de turno');
$('[data-a="help"]').innerHTML=icon('help');
audioIcon(); home();
