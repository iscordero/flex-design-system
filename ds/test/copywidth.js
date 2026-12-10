// Copy-width check: lists text inside components whose rendered lines are wider than copy-max (two thirds of the screen,
// 960px at most, 640px at least). Usage: node copywidth.js [width=1440] [Component,Component]. Build the test pages first.
// FONTS_CSS=<file.css> adds local fonts where Google Fonts can't load.
// Tables are left out: their columns are sized by their content (see StandardTable, Column sizing).
// So are accordion rows and content inside cards (drawer cards, testimonial cards in a carousel or a row of two).
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const T=__dirname+'/';
const pages=(process.argv[3]?process.argv[3].split(','):fs.readdirSync(T).filter(f=>f.endsWith('.html')).map(f=>f.slice(0,-5)));
const W=+(process.argv[2]||1440);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:1000}});let total=0;
for(const name of pages){
 await p.goto('file://'+T+name+'.html');if(process.env.FONTS_CSS)await p.addStyleTag({url:'file://'+require('path').resolve(process.env.FONTS_CSS)});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(150);
 const res=await p.evaluate((W)=>{
  const out=[];const margin=W>=1024?56:(W>=768?36:20);const well=Math.min(1440,W-2*margin);const limit=Math.min(960,Math.max(640,W*2/3))+1;
  const seen=new Set();
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
  while(n=walker.nextNode()){
   if(!n.nodeValue.trim())continue;const el=n.parentElement;if(!el||el.closest(".cap,.phone,.phones,.rule,.q-table,.q-drawer,.q-dcard,.q-carousel .q-tcard,.q-tcarousel__row > .q-tcard:not(:only-child),script,style,[hidden]"))continue;
   const cs=getComputedStyle(el);if(cs.visibility==='hidden'||cs.display==='none')continue;
   // block ancestor that lays out the line
   let blk=el;while(blk&&getComputedStyle(blk).display.startsWith('inline'))blk=blk.parentElement;if(!blk||seen.has(blk)||!blk.closest('[class^="q-"], [class*=" q-"]'))continue;
   const r=document.createRange();r.selectNodeContents(blk);const lines={};
   for(const q of r.getClientRects()){if(q.width<1)continue;const k=Math.round(q.top/4);lines[k]=lines[k]||[1e9,-1e9];lines[k][0]=Math.min(lines[k][0],q.left);lines[k][1]=Math.max(lines[k][1],q.right);}
   const keys=Object.keys(lines);if(keys.length<1)continue;
   const mx=Math.max(...keys.map(k=>lines[k][1]-lines[k][0]));
   const br=blk.getBoundingClientRect();
   if(br.width>limit&&keys.length>=1&&mx>limit){seen.add(blk);out.push({cls:(blk.className&&blk.className.toString().slice(0,60))||blk.tagName,tag:blk.tagName,lineW:Math.round(mx),boxW:Math.round(br.width),lines:keys.length,fs:getComputedStyle(blk).fontSize,txt:blk.textContent.trim().slice(0,50)});}
  }
  return {limit:Math.round(limit),out};
 },W);
 if(res.out.length){total+=res.out.length;console.log('== '+name+' (limit '+res.limit+')');const agg={};res.out.forEach(o=>{const k=o.tag+'.'+o.cls;(agg[k]=agg[k]||[]).push(o);});
  Object.entries(agg).forEach(([k,v])=>console.log('  '+v.length+'x '+k+'  line '+Math.max(...v.map(o=>o.lineW))+'px box '+v[0].boxW+' '+v[0].fs+' "'+v[0].txt+'"'));}
}
console.log('TOTAL offenders',total,'at',W);await b.close()})();
