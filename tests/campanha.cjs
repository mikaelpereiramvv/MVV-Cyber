// Teste sem dependências para as transições do jogo. O teste de navegador valida o DOM real.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const source = ['casos.js','arquivo.js'].map(p=>fs.readFileSync(p,'utf8')).join('\n');
for (const path of [0,1,2]) {
  const nodes=new Map();
  function querySelector(key){
    if(!nodes.has(key)) nodes.set(key, {focus(){}, setAttribute(){},scrollIntoView(){},getBoundingClientRect(){return {top:0}}});
    return nodes.get(key);
  }
  let click,stored;
  const scope=vm.createContext({document:{querySelector,body:{},addEventListener(k,f){click=f}},
    window:{scrollTo(){}},localStorage:{getItem(){return stored},setItem(k,v){stored=v}},innerWidth:390});
  const run=code=>vm.runInContext(code,scope);
  run(source);
  const send=(a,i,text)=>click({target:{closest:()=>({dataset:{a,i},textContent:text})}});
  send('start');send('begin');
  for (let j=0;j<6;j++) {
    assert.equal(run('phase'),'inspect');
    const keys=run('casos[log.length].chaves');
    if(j===0){send('clue',0);send('clue',1);send('decide');assert.equal(run('phase'),'inspect');}
    for(const i of keys)send('clue',i);
    send('decide');assert.equal(run('phase'),'decide');
    send('inspect');send('decide');send('choose',path);
    if(path) {
      assert.equal(run('phase'),'recover');send('choose',1);
      assert.equal(run('phase'),'recover');send('choose',0);
    } else if(j===4) {
      for(const d of String(run('branch+1')))send('digit',0,d);
      send('call');assert.equal(run('phase'),'dial');
      for(const d of String(run('branch')))send('digit',0,d);
      send('call');
    }
    assert.equal(run('phase'),'feedback');send('next');
    assert.equal(JSON.parse(stored).length,j+1);
  }
  assert.equal(run('current'),'finish');
  assert.equal(run('log.filter(i=>i===0).length'),path?0:6);
  assert.equal(run('load().length'),6);
}
console.log('18 decisões, 12 recuperações, validação de pistas, ramal, persistência e finais OK');
