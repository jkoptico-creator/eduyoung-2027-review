// Brand owner: LIVE captures of eduyoung.com (read-only, no forms touched)
const cap = require('C:/Users/joyjo/Documents/Business/EduYoung 2.0/11_review-2027/tools/cap.js');
const OUT='C:/Users/joyjo/Documents/Business/EduYoung 2.0/11_review-2027/brand/captures/';
const pages=[['home','https://eduyoung.com/'],['study-migration','https://eduyoung.com/study-migration/']];
(async()=>{
 const b=await cap.browser();
 const probe={};
 for (const mobile of [false,true]){
  const tag=mobile?'390':'1440';
  for (const [slug,url] of pages){
   const {ctx,page}=await cap.page(b,{mobile});
   try{
    await page.goto(url,{waitUntil:'networkidle',timeout:60000}).catch(()=>page.goto(url,{waitUntil:'load',timeout:60000}));
    await page.waitForTimeout(3500);
    await cap.shot(page,OUT+`live-${slug}-${tag}-top.png`,{url,action:'first stable viewport after load + 3.5 s',source:'LIVE: headless Chromium via Playwright'+(mobile?'; Chromium device emulation (390x844, touch)':''),note:'brand owner baseline'});
    // scroll gradually to trigger lazy content, then footer
    const H=await page.evaluate(()=>document.documentElement.scrollHeight);
    for(let y=0;y<H;y+=600){await page.evaluate(v=>window.scrollTo(0,v),y);await page.waitForTimeout(120);}
    await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
    await page.waitForTimeout(1500);
    if(slug==='home') await cap.shot(page,OUT+`live-footer-${tag}.png`,{url,action:'scrolled to page end (footer)',source:'LIVE: headless Chromium via Playwright'+(mobile?'; Chromium device emulation (390x844, touch)':'')});
    await page.evaluate(()=>window.scrollTo(0,0)); await page.waitForTimeout(800);
    await cap.shot(page,OUT+`live-${slug}-${tag}-full.png`,{url,action:'full page after slow scroll-through',fullPage:true,source:'LIVE: headless Chromium via Playwright'+(mobile?'; Chromium device emulation (390x844, touch)':'')});
    if(!mobile){
     probe[slug]=await page.evaluate(()=>{
      const pick=(sel)=>{const e=document.querySelector(sel); if(!e) return null; const s=getComputedStyle(e); return {sel,text:(e.innerText||'').trim().slice(0,60),font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,lh:s.lineHeight,color:s.color,bg:s.backgroundColor};};
      const btns=[...document.querySelectorAll('a.et_pb_button, .et_pb_button')].slice(0,4).map(e=>{const s=getComputedStyle(e);return {text:e.innerText.trim().slice(0,30),bg:s.backgroundColor,color:s.color,radius:s.borderRadius,font:s.fontFamily,size:s.fontSize,weight:s.fontWeight,pad:s.padding}});
      const imgs=[...document.querySelectorAll('img')].map(i=>i.currentSrc||i.src).filter(s=>/logo|Dark|Light|wordmark/i.test(s)).slice(0,6);
      const fonts=[...new Set([...document.querySelectorAll('h1,h2,h3,h4,h5,p,a,li,span')].slice(0,800).map(e=>getComputedStyle(e).fontFamily.split(',')[0]))];
      return {title:document.title,h1:pick('h1'),h2:pick('h2'),h3:pick('h3'),p:pick('p'),nav:pick('#top-menu a, nav a'),footer:pick('footer, #main-footer'),header:pick('#main-header, header'),btns,logos:imgs,fonts,loadedFonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight).slice(0,30)};
     });
    }
   }catch(e){console.error(slug,tag,e.message);}
   await ctx.close();
  }
 }
 require('fs').writeFileSync(OUT+'live-computed-styles.json',JSON.stringify({captured:new Date().toISOString(),label:'LIVE',probe},null,2));
 console.log(JSON.stringify(probe,null,1));
 await b.close();
})();
