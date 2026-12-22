const {Plantao}=require('../plantao.js');
const assert=require('node:assert/strict');
const step=(g,n)=>{for(let i=0;i<n*10;i++)g.tick(.1)};
const t=new Plantao(()=>{},()=>.5);
step(t,42);assert.equal(t.exposed.size,1);step(t,12);
assert(t.exposed.size>=2 && t.integrity<100 && t.count>0);
t.call();step(t,11);
for(const site of [...t.exposed])t.act(site);
assert.equal(t.phase,'review');
const u=new Plantao();
step(u,250);assert.equal(u.phase,'lost');u.begin(true);assert.equal(u.index,0);
for(let pass=0;pass<64;pass++){
 const s=new Plantao(),places=[['blocoH','usina'],['recepcao','lab'],['portaria','recepcao'],['portaria','lab']];
 const choose=i=>places[i][(pass>>i)&1];
 const review=()=>{
  assert.equal(s.phase,'review');
  const time=s.time;step(s,180);assert.equal(s.time,time);
  s.submit();assert(!s.reviewed);
  if(s.index===0)s.mark('cobranca');
  if(s.index===1)s.mark('tablet');
  if(s.index===2)for(const k of ['dados','hora','medidas'])s.mark(k);
  if(s.index===3)s.dial=String(s.ramal);
  if(s.index===4)s.copy=s.bestCopy;
  s.submit();
 };
 const advance=()=>{
  assert.equal(s.phase,'rest');step(s,120);assert.equal(s.phase,'rest');
  if(s.index<4){
   const old=s.index;s.begin();assert.equal(s.index,old);
   s.act(choose(old));
  }
  s.begin();
 };
 s.act('blocoH');assert.equal(s.exposed.size,1);s.call();
 for(const a of [...s.routes])s.act(a.dest);
 assert.equal(s.blocked,2);
 if(pass%3===0){s.mark('cobranca');s.submit();assert.equal(s.phase,'live');}
 step(s,11);s.act('blocoH');if(!s.reviewed)review();advance();
 assert.equal(s.maxPush,choose(0)==='blocoH'?2:3);
 s.call();s.deny();step(s,9);s.deny();step(s,9);s.deny();review();advance();
 assert.equal(s.round.taxa,choose(1)==='recepcao'?2.3:4.6);
 s.call();s.revoke('rh');assert.equal(s.mistakes,1);s.revoke('publico');s.revoke('externo');step(s,11);review();advance();
 assert.equal(s.round.tempo,choose(2)==='portaria'?73:48);
 assert.equal(s.dial,choose(2)==='recepcao'?String(s.ramal):'');
 s.call();s.closeGate();step(s,6);s.dial=String(s.ramal+1);review();advance();
 assert.equal(s.exposed.size,2);assert.equal(s.routes.length,1);
 assert.notEqual(s.routes[0].src,choose(3));
 assert.equal(s.copies[s.bestCopy][0],choose(1)==='lab'?'05:30':'05:05');
 s.copy=s.bestCopy;s.submit();assert(!s.reviewed);
 s.call();step(s,11);s.act('portaria');s.act('lab');s.copy=0;review();advance();
 assert.equal(s.phase,'end');assert.equal(s.results.length,5);
}
for(const num of [1,2,3]){
 const s=new Plantao();s.index=num-1;s.phase='lost';s.index=num;s.begin(true);step(s,58);assert(s.breach);
 s.call();step(s,11);s.deny();s.deny();s.deny();s.revoke('externo');s.revoke('publico');s.closeGate();
 for(const site of [...s.exposed])s.act(site);
 assert.equal(s.phase,'review');
}
console.log('64 plantões, 16 combinações de despacho, leitura livre, retomada e agravamentos OK');
