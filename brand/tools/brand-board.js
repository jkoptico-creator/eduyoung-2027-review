const cap = require('C:/Users/joyjo/Documents/Business/EduYoung 2.0/11_review-2027/tools/cap.js');
const B='C:/Users/joyjo/Documents/Business/EduYoung 2.0/11_review-2027/brand/';
(async()=>{const b=await cap.browser();
 await cap.renderHtml(b,B+'brand-board.html',B+'brand-board.png',{viewport:{width:1440,height:900},fullPage:true,wait:3500});
 // study-kit smoke test: confirm the fonts and tokens resolve
 const {ctx,page}=await cap.page(b); await page.goto('file:///'+B+'brand-board.html'); await page.waitForTimeout(3000);
 const r=await page.evaluate(()=>({fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight),teal:getComputedStyle(document.documentElement).getPropertyValue('--ey-teal'),btn:(()=>{const e=document.querySelector('.ey-btn');const s=getComputedStyle(e);return [s.backgroundColor,s.color,s.fontFamily,s.height]})(),broken:[...document.images].filter(i=>!i.complete||i.naturalWidth===0).map(i=>i.src),h:document.documentElement.scrollHeight}));
 console.log(JSON.stringify(r,null,1)); await b.close();})();
