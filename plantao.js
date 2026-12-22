const historias = typeof module==='undefined' ? ROTEIRO : require('./roteiro.js');
// Simulação local. O relógio e todas as conexões pertencem apenas ao jogo.
const SETORES = {
  blocoH: ['Bloco H',-2.4,1.3,21,58], portaria:['Portaria',-2.5,-2.1,18,21],
  recepcao:['Recepção',.1,2.3,51,77], lab:['Laboratório',1.9,1.5,78,60],
  usina:['Usina',1.7,-1.4,70,25]
};
const INCIDENTES=[
  {tipo:'ransomware',setor:'blocoH',titulo:'Arquivos bloqueados',autor:'Júlia • Administrativo',
   frase:'Abri um comprovante e as pastas começaram a sumir. Até a pasta do turno está trancada!',
   unidade:'arquivo bloqueado',contador:'arquivos bloqueados',taxa:7.3,tempo:52,voz:'13b2b28db2bdbaf2',video:'b888883968fd6223',foto:'99be41f35b313c6a.jpg',
   licao:'O comprovante terminava em .pdf.exe. Antes de abrir, confira a extensão final. Se já abriu, pare e avise a TI imediatamente.'},
  {tipo:'mfa',setor:'blocoH',titulo:'Invasão de conta',autor:'Sérgio • Supervisão',
   frase:'Estou longe do computador e o celular não para. Tem alguém tentando entrar com a minha conta!',
   unidade:'pedido de acesso',contador:'pedidos de acesso',taxa:0,tempo:55,video:'f1d896bcc66fa773',foto:'a76ea5728fa4858c.jpg',
   licao:'A sequência de avisos tenta vencer você pelo cansaço. Negue os acessos que não iniciou e reporte as tentativas.'},
  {tipo:'leak',setor:'recepcao',titulo:'Vazamento de dados',autor:'Sabrina • Recepção',
   frase:'A planilha do pessoal começou a sair para duas contas de fora. Só autorizei o envio interno ao RH!',
   unidade:'registro exposto',contador:'registros expostos',taxa:4.6,tempo:48,voz:'f3e558da0ce5a1c5',foto:'dd012ed703731371.webp',
   licao:'A lista de destinatários incluía contas pessoais. Confira as permissões de cada destinatário antes de compartilhar dados.'},
  {tipo:'intrusao',setor:'portaria',titulo:'Entrada sem crachá',autor:'Lucas • Portaria',
   frase:'O visitante está colado em mim na catraca. Ele quer passar na minha liberação!',
   unidade:'segundo na catraca',contador:'segundos na catraca',taxa:1,tempo:48,video:'0096395bb45fe708',foto:'7c0367d22ea71fb8.jpg',
   licao:'Uma autorização vale para uma pessoa. Encaminhe o visitante à recepção e comunique a tentativa à segurança.'},
  {tipo:'wiper',setor:'portaria',titulo:'Registros apagados',autor:'João • Portaria',
   frase:'Alguém conectou o pendrive que ficou no pátio. A lista de entrada está sendo apagada. O laboratório também caiu!',
   unidade:'registro apagado',contador:'registros apagados',taxa:9,tempo:41,voz:'557747a808110ab7',video:'8e2e9946c2821c03',foto:'2f2e7abd437949b1.jpg',
   licao:'Um pendrive encontrado pode apagar informações. Entregue a mídia à segurança sem conectar a nenhum aparelho.'}
];

class Plantao {
  constructor(notify=()=>{}, random=Math.random) {
    this.notify=notify;
    this.random=random;
    this.integrity=100; this.elapsed=0; this.results=[]; this.index=-1;
    this.begin();
  }
  begin(retry=false){
    if(!retry){
      if(this.index>=0&&this.phase!=='rest')return;
      if(this.index>=0&&this.index<INCIDENTES.length-1&&!this.assignment)return;
      if(this.index>=0)this.results.at(-1).assignment=this.assignment;
      this.support=this.assignment;
      this.index++;
    }else if(this.phase!=='lost')return;
    if(this.index>=INCIDENTES.length){ this.phase='end';this.notify('end');return; }
    if(retry) this.integrity=Math.max(60,this.initial);
    this.initial=this.integrity;
    this.round={...INCIDENTES[this.index]};this.phase='live';
    this.story=historias[this.index];this.assignment=null;
    this.supportText=this.support?historias[this.index-1].destinos[this.support][2]:'';
    this.maxPush=this.index===1&&this.support==='blocoH'?2:3;
    if(this.index===3&&this.support==='portaria')this.round.tempo+=25;
    if(this.index===2&&this.support==='recepcao')this.round.taxa/=2;
    this.reviewed=false;this.feedback='';this.rejected=false;this.marked=new Set();
    this.ramal=300+Math.floor(this.random()*80);
    this.dial=this.index===3&&this.support==='recepcao'?String(this.ramal):'';
    this.copy=0;this.copies=[['04:35','Verificada'],['05:05','Verificada']];
    if(this.results[1]?.assignment==='lab')this.copies.push(['05:30','Verificada']);
    this.bestCopy=this.copies.length-1;
    this.copies.push(['05:38','Sem verificação'],['05:45','Incompleta']);
    this.bulletin=false;

    this.time=0;this.count=0;this.called=false;this.arrival=0;
    this.blocked=0; this.spread=0;this.mistakes=0;this.breach=false;
    this.exposed=new Set([this.round.setor]);this.shields=new Set();this.closed=new Set();
    this.routes=[];this.pending=[];this.sent=0;this.gate=false;
    this.links=['externo','rh','publico'];
    const idx=Math.floor(this.random()*3); [this.links[1],this.links[idx]]=[this.links[idx],this.links[1]];
    this.danger=new Set(['externo','publico']);
    if(this.index===1&&this.support==='usina')this.shields.add('usina');
    if(this.round.tipo==='wiper')this.exposed.add('lab');
    if(this.round.tipo==='mfa'){this.pending.push(1);this.sent=1;}
    this.extend();this.notify('start');
  }
  get task(){
    switch(this.round.tipo){
      case 'mfa':return this.sent<this.maxPush || this.pending.length>0;
      case 'leak':return this.danger.size>0;
      case 'intrusao':return !this.gate;
      default:return false;
    }
  }
  get ready(){return this.called && this.time>=this.arrival}
  get physical(){return this.round.tipo==='intrusao'}
  extend(){
    if(this.physical || this.task && !this.breach)return;
    for(const src of this.exposed){
      if(this.index===4&&src===this.support)continue;
      const wanted=this.round.tipo==='ransomware'?2:1;
      for(let n=this.routes.filter(r=>r.src===src).length;n<wanted;n++){
        const free=Object.keys(SETORES).filter(k=>!this.exposed.has(k)&&!this.shields.has(k)&&!this.closed.has(k)&&!this.routes.some(r=>r.dest===k));
        if(!free.length)break;
        const dest=free[Math.floor(this.random()*free.length)];
        this.routes.push({src,dest,start:this.time,duration:this.round.tempo+n*10});
      }
    }
  }
  call(){
    if(this.phase!=='live'||this.called)return;
    this.called=true;this.arrival=this.time+(this.physical?5:10);
    this.notify('radio');this.check();
  }
  deny(){
    if(this.phase!=='live'||this.round.tipo!=='mfa'||!this.pending.length)return;
    this.pending.shift();this.notify('deny');this.check();
  }
  revoke(k){
    if(this.phase!=='live'||this.round.tipo!=='leak'||!this.task)return;
    if(k==='rh'){this.damage(4);this.mistakes++;if(this.phase==='live')this.notify('internal');return;}
    if(this.danger.delete(k)){this.notify('revoke');this.check();}
  }
  closeGate(){
    if(!this.physical||this.phase!=='live'||this.gate)return;
    this.gate=true;this.notify('gate');this.check();
  }
  act(k){
    if(this.phase==='rest'){
      if(Object.hasOwn(this.story.destinos,k)){this.assignment=k;this.notify('dispatch',k);}
      return;
    }
    if(this.phase!=='live'||!SETORES[k]||this.physical)return;
    if(!this.called){this.notify('needCall');return;}
    if(this.closed.has(k)||this.shields.has(k))return;
    if(this.exposed.has(k)){
      if(!this.ready){this.notify('wait');return;}
      if(this.task&&k===this.round.setor){this.notify('device');return;}
      this.exposed.delete(k);this.closed.add(k);
      this.routes=this.routes.filter(r=>r.src!==k);
      this.notify('isolate',k);this.check();
    }else if(this.routes.some(r=>r.dest===k)){
      this.shields.add(k);this.blocked++;
      this.routes=this.routes.filter(r=>r.dest!==k);
      this.notify('shield',k);
    }else this.notify('clean');
  }
  damage(n){
    this.integrity=Math.max(0,this.integrity-n);
    if(this.integrity<=0){this.phase='lost';this.notify('lost');}
  }
  check(){
    if(this.phase!=='live'||!this.ready||this.task)return;
    if(['mfa','leak','intrusao'].includes(this.round.tipo)) {
      const removed=this.exposed.delete(this.round.setor);this.closed.add(this.round.setor);
      if(removed&&this.exposed.size)this.notify('secured');
      this.routes=this.routes.filter(r=>r.src!==this.round.setor);
    }
    if(this.exposed.size)return;
    if(!this.reviewed){
      this.phase='review';this.notify('review');return;
    }
    this.resolve();
  }
  mark(value){
    if(!['live','review'].includes(this.phase)||this.reviewed)return;
    if(this.index===2&&this.marked.has(value))this.marked.delete(value);
    else{
      if(this.index!==2)this.marked.clear();
      this.marked.add(value);
    }
    this.feedback='';this.rejected=false;
  }
  submit(){
    if(this.reviewed||!['live','review'].includes(this.phase))return;
    if(this.index===4&&this.phase!=='review'){
      this.feedback='A recuperação só pode começar depois que a TI isolar os dois focos.';this.notify('correction');return;
    }
    const has=k=>this.marked.has(k);
    const valid=[has('cobranca'),has('tablet'),
      this.marked.size===3&&['hora','dados','medidas'].every(has),
      this.dial===String(this.ramal),this.copy===this.bestCopy][this.index];
    if(!valid){
      if(this.index===3&&this.dial!==String(this.ramal+1)) {
        this.feedback='Ramal não localizado. Confira os três dígitos no diretório.';this.dial='';this.notify('correction');return;
      }
      this.rejected=true;
      this.feedback=this.story.falha;this.mistakes++;
      if(this.index===3)this.dial='';
      this.notify('correction');return;
    }
    this.reviewed=true;this.feedback=this.story.acerto;
    if(this.phase==='review')this.resolve();
    else this.notify('record');
  }
  resolve(){
    this.results.push({round:this.index,seconds:Math.ceil(this.time),spread:this.spread,blocked:this.blocked,
      count:Math.floor(this.count),breach:this.breach,mistakes:this.mistakes});
    this.integrity=Math.min(100,this.integrity+7+this.blocked*2);
    this.phase='rest';this.notify('clear');
  }
  tick(dt){
    if(this.phase!=='live')return;
    this.elapsed+=dt;
    const ready=this.ready;this.time+=dt;

    const r=this.round;
    if(!ready&&this.ready)this.notify('arrived');
    if(!this.bulletin&&this.time>=22){this.bulletin=true;this.notify('update');}
    if(r.tipo==='mfa'&&this.sent<this.maxPush&&this.time>=this.sent*8){
      this.pending.push(++this.sent);this.notify('push');
    }
    if(this.task&&!this.breach&&this.time>=r.tempo){
      this.breach=true;this.spread++;this.damage(12);
      if(this.phase!=='live')return;
      if(!this.physical&&!this.shields.has('usina')){this.exposed.add('usina');this.extend();}
      this.notify('breach',this.physical?'portaria':'usina');
    }
    const rate=r.tipo==='leak'?this.danger.size/2:this.physical?Number(!this.gate):this.exposed.size;
    this.count=r.tipo==='mfa'?this.sent:this.count+dt*r.taxa*rate;
    this.damage(dt*(this.called ? .16 : .31)*this.exposed.size*(this.breach?1.45:1));
    if(this.phase!=='live')return;
    for(const line of [...this.routes]){
      if(this.time-line.start<line.duration)continue;
      this.exposed.add(line.dest);this.routes.splice(this.routes.indexOf(line),1);
      this.spread++;this.damage(7);if(this.phase!=='live')return;
      this.notify('spread',line.dest);this.extend();
    }
    this.check();
  }
}
if(typeof module!=='undefined')module.exports={Plantao,INCIDENTES,SETORES};
