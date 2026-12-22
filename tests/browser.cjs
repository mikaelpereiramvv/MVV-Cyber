const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.BASE_URL || 'http://127.0.0.1:8080/';
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});
 try {
  for(const width of [390,1366]){
   const p=await browser.newPage({viewport:{width,height:width===390?844:768},reducedMotion:'reduce'});
   const errors=[];
   const shot=name=>p.screenshot({path:'capturas/'+name+'-'+width+'.jpg',quality:87,fullPage:true});
   p.on('pageerror',e=>errors.push(String(e)));
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   const click=(a,i)=>p.locator('[data-a="'+a+'"]'+(i===undefined?'':'[data-i="'+i+'"]')).first().click({timeout:8000});
   const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'largura excedida');
   await p.goto(base+'investigacao.html');await p.evaluate(()=>document.fonts.ready);await fit();
   await shot('capa');await click('gallery');
   for(let i=0;i<5;i++){
    await click('film',i);
    await p.locator('video').evaluate(v=>v.play());
    await p.waitForFunction(()=>document.querySelector('video')?.currentTime>0.1);
   }
   console.log(width,'5 vídeos reproduzidos');
   await click('close');await click('start');await click('begin');
   const clues=[[1,2],[0,2],[1,2],[0,1],[1,2],[0,2]];
   for(let j=0;j<6;j++){
    await fit();
    if(j===0)await shot('pistas');
    for(const k of clues[j])await click('clue',k);
    const hint=await p.locator('#hint').innerText();
    await click('decide');await click('choose',width===390?1:0);
    if(width===390){await click('choose',1);await click('choose',0);}
    else if(j===4) {
     for(const n of hint.match(/\d{3}/)[0])await p.getByRole('button',{name:n,exact:true}).click();
     await click('call');
    }
    await fit();await click('next');
    if(j===2){await p.reload();await click('start');}
   }
   assert.equal(await p.locator('details').count(),6);
   await fit();await click('reset');await click('new');
   console.log(width,'campanha, retomada e reinício OK');
   if(width===1366){
    await p.goto(base+'turno.html');
    await p.locator('#btnStart3DOnly').click({timeout:60000});
    await p.locator('#btnBrief').click();await p.locator('#btnStatus').click();
    assert.equal(await p.locator('[data-case]').count(),9);
    await p.locator('[data-case=marcia]').click();
    await shot('maquete');await p.locator('.film-control').click();
    await p.waitForFunction(()=>document.querySelector('#sheet video')?.currentTime>.1);
    console.log('Maquete 3D e vídeo de acesso OK');
   }
   assert.deepEqual(errors,[]);
   await p.close();
  }
 } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});
