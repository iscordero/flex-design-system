// StandardTable column sizing check. Renders tables with short, long and very uneven content at several widths and checks the
// rule in bundle.src.js (TABLE_FIT): shares follow content length (8 to 48 characters), short content stays on one line, nothing
// spills out of its cell, and a table of short values hugs its content. Usage: node tablefit.js   (build the test pages first)
// FONTS_CSS=<file.css> adds local fonts where Google Fonts can't load. SHOTS=<dir> saves a picture of each case.
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const src=fs.readFileSync(path.join(__dirname,'StandardTable.html'),'utf8');
const head=src.slice(0,src.indexOf('<script>\nvar Q = window.Qualys'));
const LONG='Continuous discovery and assessment of every asset across on-premises, cloud, container and remote environments, with findings normalized, deduplicated and ranked by the chance of exploitation and the value of the asset, so remediation starts where it lowers risk the most.';
const CASES={
 mixed:{label:'Short and long columns',columns:['#','Control','What It Checks','Status'],rows:[['1','Asset inventory',LONG.slice(0,140),'Passed'],['2','Patch compliance','Finds missing patches and deploys them from the same console.','Failed'],['12','Configuration','Checks configurations against CIS benchmarks.','Passed']]},
 extreme:{label:'Large differences',columns:['ID','Finding','Fixed'],rows:[['A1',LONG+' '+LONG,'Yes'],['B2','Short note.','No'],['C3',LONG,'Yes']]},
 short:{label:'Short values only',columns:['Plan','Seats','Price'],rows:[['Starter','25','$1,200'],['Team','100','$4,000'],['Enterprise','Unlimited','Custom']]},
 two:{label:'Label and value',columns:['Specification','Value'],rows:[['Data retention','13 months'],['Deployment','Cloud Agent or scanner'],['Support','Standard and Premium']]},
 words:{label:'Long words',columns:['Module','Abbreviation','Internationalization'],rows:[['Vulnerability Management','VMDR','Yes'],['Extended Detection and Response','XDR','Partial']]},
 six:{label:'Six columns',columns:['Module','What It Covers','Deployment','Data Retention','Support','Included In'],rows:[['Vulnerability Management','Continuous discovery and assessment of every asset across on-premises, cloud and endpoints.','Cloud Agent or scanner','13 months','Standard and Premium','VMDR'],['Web Application Scanning','Finds and tests web apps and APIs, with authenticated scanning.','Cloud scanner','13 months','Standard and Premium','WAS']]},
 equal:{label:'Equal shares (columnSizing="equal")',columnSizing:'equal',columns:['#','Control','What It Checks','Status'],rows:[['1','Asset inventory',LONG.slice(0,140),'Passed'],['2','Patch compliance','Finds missing patches.','Failed']]}
};
const js=`var Q=window.Qualys,h=React.createElement;var C=${JSON.stringify(CASES)};
ReactDOM.createRoot(document.getElementById('root')).render(h('div',null,Object.keys(C).map(function(k){return h('div',{key:k,'data-case':k},h(Q.StandardTable,Object.assign({id:'t-'+k},C[k])));})));`;
const file=path.join(__dirname,'_tablefit.html');fs.writeFileSync(file,head+'<script>\n'+js+'\n</script>\n</body>\n</html>\n');
const FIT={min:8,max:48,word:20,keep:16};
function expected(c){return c.columns.map((t,k)=>{let len=t.length<=FIT.keep?t.length:Math.max(FIT.keep,Math.ceil(t.length/2)),word=Math.max(...t.split(/\s+/).map(w=>w.length));c.rows.forEach(r=>{len=Math.max(len,r[k].length);word=Math.max(word,...r[k].split(/\s+/).map(w=>w.length));});return Math.min(FIT.max,Math.max(FIT.min,Math.min(FIT.word,word),len));});}
(async()=>{const b=await chromium.launch();let fails=0;const say=(ok,msg)=>{if(!ok){fails++;console.log('  FAIL '+msg);}};
for(const W of [1920,1440,1024,768]){
 const p=await b.newPage({viewport:{width:W,height:900}});await p.goto('file://'+file);
 if(process.env.FONTS_CSS)await p.addStyleTag({url:'file://'+path.resolve(process.env.FONTS_CSS)});
 await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(200);
 console.log('== '+W+'px');
 for(const k of Object.keys(CASES)){
  const m=await p.evaluate((k)=>{const sec=document.getElementById('t-'+k),card=sec.querySelector('.q-table__card'),inner=sec.querySelector('.q-section__inner');
   const cs=getComputedStyle(inner),avail=inner.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
   const stacked=sec.classList.contains('q-table--stacked');
   const rows=[...sec.querySelectorAll('.q-table__body .q-table__row')];const n=rows[0].children.length;const cols=[];
   for(let i=0;i<n;i++){let w=rows[0].children[i].getBoundingClientRect().width,text=0,lines=1,spill=false,aligned=true;
    rows.forEach(r=>{const c=r.children[i],v=c.querySelector('.q-table__value')||c;const rr=document.createRange();rr.selectNodeContents(v);const rects=[...rr.getClientRects()].filter(q=>q.width>0);
     const tops=new Set(rects.map(q=>Math.round(q.top)));lines=Math.max(lines,tops.size);text=Math.max(text,...rects.map(q=>q.width));
     if(c.scrollWidth>c.clientWidth+1)spill=true;if(Math.abs(c.getBoundingClientRect().width-w)>0.6)aligned=false;});
    cols.push({w:Math.round(w*10)/10,text:Math.round(text),lines,spill,aligned});}
   return {stacked,card:Math.round(card.getBoundingClientRect().width),avail:Math.round(avail),cols};},k);
  const c=CASES[k],L=expected(c),sum=L.reduce((a,x)=>a+x,0);const ws=m.cols.map(x=>x.w),tot=ws.reduce((a,x)=>a+x,0);
  if(m.stacked){console.log(' '+CASES[k].label.padEnd(36)+' stacked (one block per row)');m.cols.forEach((x,i)=>say(!x.spill,k+' column '+(i+1)+' spills out of its cell'));continue;}
  const gap=Math.max(...m.cols.map(x=>Math.round(x.w-x.text)));
  console.log(' '+c.label.padEnd(36)+' card '+String(m.card).padStart(4)+'/'+m.avail+'  lengths '+(c.columnSizing?'-':L.join(':')).padEnd(20)+' widths '+ws.map(Math.round).join(':').padEnd(28)+' lines '+m.cols.map(x=>x.lines).join(':')+'  most spare room '+gap+'px');
  m.cols.forEach((x,i)=>{say(!x.spill,k+' column '+(i+1)+' spills out of its cell');say(x.aligned,k+' column '+(i+1)+' is not the same width on every row');});
  if(!c.columnSizing){
   say(Math.max(...ws)/Math.min(...ws)<=FIT.max/FIT.min+0.05,k+' widest column is more than 6 times the narrowest');
   // short content (up to 16 characters) stays on one line from 1024px up
   if(W>=1024)L.forEach((l,i)=>{if(l<=FIT.keep&&c.rows.every(r=>r[i].length<=FIT.keep))say(m.cols[i].lines===1,k+' column '+(i+1)+' wraps short content');});
   // where no floor applies, widths follow the lengths
   const share=ws.map(w=>w/tot),want=L.map(l=>l/sum);const floored=L.some((l,i)=>share[i]-want[i]>0.01);
   if(!floored)share.forEach((s,i)=>say(Math.abs(s-want[i])<0.01,k+' column '+(i+1)+' share '+s.toFixed(3)+' is not '+want[i].toFixed(3)));
   // the card hugs when twice its content needs less than three quarters of the column, and fills it otherwise
   const hug=sum*2*0.55*16+(L.length+1)*24;
   if(hug<m.avail*0.75)say(Math.abs(m.card-hug)<2,k+' should hug its content at '+Math.round(hug)+'px, card is '+m.card);else say(m.card>=m.avail-1,k+' should fill the column, card is '+m.card+' of '+m.avail);
  } else say(Math.max(...ws)-Math.min(...ws)<1,k+' equal columns differ');
 }
 if(process.env.SHOTS&&W===1440){for(const k of Object.keys(CASES)){await (await p.$('#t-'+k)).screenshot({path:path.join(process.env.SHOTS,'table-'+k+'.png')});}}
 await p.close();
}
console.log(fails?fails+' FAILED':'All table sizing checks passed');await b.close();fs.unlinkSync(file);process.exit(fails?1:0)})();
