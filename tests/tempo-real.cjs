const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.BASE_URL || 'http://127.0.0.1:8080/';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME,channel:process.env.CHROME?undefined:'chrome',args:['--enable-unsafe-swiftshader']});
 try {
  for(const [width,height] of [[390,844],[1366,768]]){
   const mobile=width<500;
   const p=await browser.newPage({viewport:{width,height},hasTouch:mobile});
   const errors=[];
   p.on('pageerror',e=>{console.error('erro',e.message);errors.push(String(e))});
   p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
   const shot=name=>p.screenshot({path:'capturas/'+name+'-'+width+'.jpg',quality:87,fullPage:true});
   const click=sel=>p.locator(sel).first().click({timeout:26000});
   const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'largura excedida');
   const call=()=>click('#call[data-a=call]');
   const next=()=>click('#call[data-a=advance]');
   const submit=()=>click('[data-a=submit]');
   const mark=k=>click('[data-a=mark][data-k='+k+']');
   const read=async()=>{await p.waitForSelector('.monitor.summaryMode');await click('#call[data-a=read]');await fit();};
   const move=async k=>{await click(mobile?'#node-'+k:'.routeOption[data-k='+k+']');await next();};
   const connected=()=>p.waitForFunction(()=>document.querySelector('#role').textContent.includes('Equipe de resposta'),null,{timeout:28000});
   try{
    await p.goto(base+'?tatico');await p.evaluate(()=>document.fonts.ready);await fit();await shot('inicio');
    await click('[data-a=start]');
    await p.waitForFunction(()=>document.querySelector('#briefAudio')?.currentTime>.1);
    assert.equal(await p.locator('#sender').innerText(),'Sérgio');
    assert.match(await p.locator('blockquote').innerText(),/campanha de golpes/);
    assert.match(await p.locator('#briefAudio').getAttribute('src'),/b5007230054a0fc8/);
    await click('[data-a=listen]');
    assert(await p.evaluate(()=>document.querySelector('#briefAudio').paused));
    await fit();await shot('sergio');
    await click('[data-a=listen]');
    await p.waitForFunction(()=>!document.querySelector('#briefAudio').paused);
    await p.evaluate(()=>{const a=document.querySelector('#briefAudio');a.currentTime=a.duration-.25;});
    await p.waitForFunction(()=>document.querySelector('#briefAudio')?.ended);
    assert.equal(await p.locator('#clock').count(),0);
    await click('[data-a=listen]');
    await p.waitForFunction(()=>document.querySelector('#briefAudio')?.currentTime>.05&&!document.querySelector('#briefAudio').ended);
    await click('[data-a=begin]');
    assert(await p.evaluate(()=>!voice && game.phase==='live'));
    console.log(width,'Sérgio antes do relógio, pausa, repetição e início sem Carlos OK');
    await p.waitForSelector('#field.model',{timeout:60000});
    await p.waitForFunction(()=>Number(document.querySelector('#loss').textContent)>7);
    await fit();await shot('ataque');
    await click('[data-a=pause]');
    const time=await p.locator('#clock').innerText();
    await p.locator('#slow').check();await p.locator('#slow').uncheck();
    assert.equal(time,await p.locator('#clock').innerText());await click('[data-a=resume]');
    await call();await click('#call[data-a=read]');await shot('radio');
    await click('.casebar button');
    if(await p.locator('#sites .risk').count())await click('#sites .risk');
    await connected();await click('#node-blocoH');
    while(await p.locator('#sites .hot').count())await click('#sites .hot');
    await p.waitForFunction(()=>game.phase==='review'&&voice?.currentTime>0.1);
    assert.match(await p.locator('#source').innerText(),/Carlos/);
    assert(await p.evaluate(()=>voice.src.endsWith('13b2b28db2bdbaf2.mp3')));
    await read();await mark('agenda');await submit();
    assert(await p.locator('#choiceNote').isVisible());
    await mark('cobranca');await shot('email');await submit();await fit();await shot('despacho');
    await move(mobile?'blocoH':'usina');console.log(width,'rádio, contenção e denúncia OK');
    await call();
    for(let i=0;i<(mobile?2:3);i++)await click('[data-a=deny]');
    await read();await mark('tablet');await submit();await move(mobile?'lab':'recepcao');
    await call();await shot('vazamento');await click('[data-k=publico]');await click('[data-k=externo]');
    await read();for(const k of ['hora','dados','medidas'])await mark(k);
    await submit();await move(mobile?'recepcao':'portaria');
    await call();await p.locator('#bolt').press('End');
    await read();
    const ramal=await p.locator('.directory b').last().innerText();
    if(!mobile)for(const n of ramal)await p.getByRole('button',{name:n,exact:true}).click();
    assert.equal(await p.locator('#digits').innerText(),ramal);await submit();
    await move(mobile?'lab':'portaria');await call();await connected();await shot('duplo');
    await click('#node-lab');await click('#node-portaria');
    while(await p.locator('#sites .hot').count())await click('#sites .hot');
    await read();await click('[data-a=copy][data-k="'+(mobile?2:1)+'"]');
    assert((await p.locator('#checkpoint').innerText()).includes(mobile?'05:30':'05:05'));
    await submit();await next();assert.equal(await p.locator('dialog details').count(),5);await shot('fim');
    await click('[data-a=restart]');
    await p.waitForSelector('#sender');
    await click('[data-a=audio]');assert(await p.evaluate(()=>document.querySelector('#briefAudio').paused));
    await click('[data-a=begin]');await click('[data-a=pause]');await click('[data-a=exit]');
    assert.deepEqual(errors,[]);console.log(width,'cinco ocorrências e ramificações OK');
   }catch(e){await shot('falha');console.error(await p.locator('main').innerText());throw e;}
   finally{await p.close();}
  }
 } finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
