const cap = require('C:/Users/joyjo/Documents/Business/EduYoung 2.0/11_review-2027/tools/cap.js');
const fs=require('fs');
const dir='C:/Users/joyjo/Documents/Business/EduYoung 2.0/07_brand-current-eduyoung-com/logos/master-2019/svg/';
(async()=>{
 const b=await cap.browser(); const {ctx,page}=await cap.page(b);
 const out={};
 for (const f of ['eduyoung-stacked-core-color.svg','eduyoung-inline-color.svg','eduyoung-symbol-u-color.svg','eduyoung-stacked-brisbane-color.svg']){
  const svg=fs.readFileSync(dir+f,'utf8');
  await page.setContent(svg);
  out[f]=await page.evaluate(()=>{const s=document.querySelector('svg');const vb=s.getAttribute('viewBox');
   const all=[...s.querySelectorAll('path,circle,ellipse,rect,polygon')].map((p,i)=>{const bb=p.getBBox();return {i,fill:p.getAttribute('fill'),x:+bb.x.toFixed(2),y:+bb.y.toFixed(2),w:+bb.width.toFixed(2),h:+bb.height.toFixed(2)}});
   const g=s.getBBox(); return {vb, n:all.length, union:{x:+g.x.toFixed(2),y:+g.y.toFixed(2),w:+g.width.toFixed(2),h:+g.height.toFixed(2)}, paths:all};});
 }
 console.log(JSON.stringify(out,null,1)); await b.close();
})();
