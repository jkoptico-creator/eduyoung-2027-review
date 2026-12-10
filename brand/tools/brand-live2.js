const cap = require('C:/Users/joyjo/Documents/Business/EduYoung 2.0/11_review-2027/tools/cap.js');
const OUT='C:/Users/joyjo/Documents/Business/EduYoung 2.0/11_review-2027/brand/captures/';
(async()=>{const b=await cap.browser();const {ctx,page}=await cap.page(b);
const url='https://eduyoung.com/study-migration/';
await page.goto(url,{waitUntil:'load',timeout:60000});await page.waitForTimeout(12000);
await cap.shot(page,OUT+'live-study-migration-1440-top-12s.png',{url,action:'first viewport after load + 12 s (re-check of black hero)',source:'LIVE: headless Chromium via Playwright'});
const info=await page.evaluate(()=>{const s=document.querySelector('.et_pb_section');const cs=getComputedStyle(s);return {bg:cs.backgroundColor,bgimg:cs.backgroundImage.slice(0,200),videos:[...document.querySelectorAll('video')].map(v=>({src:v.currentSrc,err:v.error&&v.error.code,ready:v.readyState})),logo:[...document.querySelectorAll('#logo,img[src*=Dark],img[src*=Light]')].map(i=>i.currentSrc)}});
console.log(JSON.stringify(info));await b.close();})();
