const {Plantao}=require('../plantao.js');
const assert=require('node:assert/strict');
const t=new Plantao(()=>{},()=>.5);
const step=(g,n)=>{for(let i=0;i<n*10;i++)g.tick(.1)};
step(t,18);
assert(t.exposed.size>=2 && t.integrity<100 && t.count>0);
t.call();step(t,5);
for(const site of [...t.exposed])t.act(site);
assert.equal(t.phase,'rest');
const u=new Plantao();
step(u,90);assert.equal(u.phase,'lost');u.begin(true);assert.equal(u.index,0);
for(let pass=0;pass<50;pass++){
 const s=new Plantao();
 const advance=()=>{assert.equal(s.phase,'rest');step(s,8.1);};
 s.act('blocoH');assert.equal(s.exposed.size,1);
 s.call();
 for(const a of [...s.routes])s.act(a.dest);
 assert.equal(s.blocked,2);
 step(s,5);s.act('blocoH');advance();
 s.call();s.deny();step(s,3);s.deny();step(s,3);s.deny();advance();
 s.call();s.revoke('rh');assert.equal(s.mistakes,1);s.revoke('publico');s.revoke('externo');step(s,4.1);advance();
 s.call();s.closeGate();step(s,1.1);advance();
 assert.equal(s.exposed.size,2);s.call();step(s,5);s.act('portaria');s.act('lab');advance();
 assert.equal(s.phase,'end');assert.equal(s.results.length,5);
}
for(const num of [1,2,3]){
 const s=new Plantao();s.index=num-1;s.begin();step(s,18);assert(s.breach);
 s.call();step(s,5);s.deny();s.deny();s.deny();s.revoke('externo');s.revoke('publico');s.closeGate();
 for(const site of [...s.exposed])s.act(site);
 assert.equal(s.phase,'rest');
}
console.log('Propagação, perda, recuperação, 50 plantões completos e incidentes agravados OK');
