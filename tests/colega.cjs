const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.env.BASE_URL||'http://127.0.0.1:8080/';
(async()=>{
 const browser=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{channel:'chrome'});
 try{
 for(const [width,height,mishap] of [[1366,768,false],[390,844,true],[320,640,false],[960,640,true]]){
  const p=await browser.newPage({viewport:{width,height},hasTouch:width<600});
  p.setDefaultTimeout(4500);
  const errors=[];
  p.on('pageerror',e=>errors.push(String(e)));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const $=a=>p.locator('[data-do="'+a+'"]');
  const fit=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'largura excedida');
  const click=async a=>{await $(a).click();await fit()};
  const snap=async a=>p.screenshot({path:'capturas/'+a+'-'+width+'.jpg',quality:85,fullPage:true});
  const attacked=async a=>{
    await click(a);await p.waitForSelector('.impact');await p.waitForTimeout(1200);
    assert(Number(await p.locator('.impact strong').innerText())>1);
    await click('pause');let n=await p.locator('.impact strong').innerText();
    await p.waitForTimeout(330);assert.equal(n,await p.locator('.impact strong').innerText());
    await click('resumeShift');await snap(a);await click('rescue');
  };
  try{
    await p.goto(base);await p.evaluate(()=>document.fonts.ready);await fit();await snap('cover');
    await p.click('[data-a=start]');await fit();await snap('sergio2');
    await p.click('[data-a=begin]');await snap('inbox');await fit();
    await click('details');await click('callback');await snap('details');
    if(mishap)await attacked('open');else await click('report');
    await click('calendar');await snap('summary');await click('next');
    await click('calls');await snap('mfa');
    if(mishap)await attacked('allow');
    await click('login');
    for(let j=0;j<5&&await $('next').count()===0;j++){
      const local=(await p.locator('.handset').innerText()).includes('H-04');
      await click(local?'allow':'deny');
    }
    await click('next');await click('ticket');await snap('visits');
    assert.equal(await $('mirror').count(),mishap?1:0);
    if(mishap){await attacked('send');await click('rh');}
    else{await click('guest');await click('public');await p.selectOption('select','read');}
    await click('send');await click('next');await click('roster');await click('directory');
    const number=await p.locator('.pair b').innerText();
    await p.fill('input[type=tel]',number);await click('dial');await snap('gate');
    if(mishap)await attacked('admit');else await click('hold');
    await click('admit');await click('next');await click('maintenance');await snap('usb');
    if(mishap){await attacked('plug');await click('line00');await click('line09');}
    else await click('turnin');
    await click('line18');await click('save');await click('next');await snap('result');
    assert.equal(await p.locator('.shiftReport details').count(),5);
    assert.equal(await p.locator('h1').innerText(),(mishap?'0':'5')+' de 5 sem erros');
    await click('restart');await p.click('[data-a=begin]');await click('pause');await click('home');
    assert.deepEqual(errors,[]);console.log(width,mishap?'5 incidentes recuperados':'5 incidentes evitados','OK');
  } catch(e){console.error(errors);await snap('erro');console.error(await p.locator('main').innerText());throw e;}
  finally{await p.close()}
 }
 } finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
