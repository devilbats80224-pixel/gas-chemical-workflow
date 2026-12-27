const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
async function captureRedBox({page,locator,dir,step,device}){
 assert.ok(dir&&/^\d{2}$/u.test(step)&&['desktop','mobile'].includes(device));
 await locator.waitFor({state:'visible',timeout:10000});await locator.scrollIntoViewIfNeeded();
 const helper=await locator.evaluate(e=>{
  let r=e.getBoundingClientRect();
  const vw=innerWidth,vh=innerHeight;
  // For wide controls highlight their exact printable label, not a long empty toolbar.
  if(r.width>400||r.height>120){
   if(e.tagName==='BUTTON'||e.tagName==='A'||e.tagName==='LABEL'){
    const range=document.createRange();range.selectNodeContents(e);const text=range.getBoundingClientRect();
    if(text.width>0&&text.width<400&&text.height>0)r=text;
   }else if(e.labels?.length===1){
    const label=e.labels[0],node=[...label.childNodes].find(n=>n.nodeType===Node.TEXT_NODE&&n.textContent.trim().length>0);
    if(node){
     const raw=node.textContent,start=raw.search(/\S/u),end=raw.indexOf('（',start),last=end>start?end:raw.trimEnd().length;
     const range=document.createRange();range.setStart(node,start);range.setEnd(node,last);
     const text=range.getBoundingClientRect();
     if(text.width>0&&text.width<400&&text.height>0)r=text;
    }
   }
  }
  const left=Math.max(3,r.left-3),top=Math.max(3,r.top-3),right=Math.min(vw-3,r.right+3),bottom=Math.min(vh-3,r.bottom+3);
  if(right-left<8||bottom-top<8)return null;
  const marker=document.createElement('div');marker.id='synthetic-sop-redbox';marker.setAttribute('aria-hidden','true');Object.assign(marker.style,{position:'fixed',left:left+'px',top:top+'px',width:(right-left)+'px',height:(bottom-top)+'px',boxSizing:'border-box',border:'3px solid rgb(220, 0, 0)',borderRadius:'5px',pointerEvents:'none',zIndex:'2147483647'});document.body.appendChild(marker);
  const rr=marker.getBoundingClientRect();const width=Math.min(vw,Math.max(360,Math.ceil(rr.width+48))),height=Math.min(vh,Math.max(220,Math.ceil(rr.height+150)));
  const x=Math.max(0,Math.min(vw-width,Math.floor(rr.left+rr.width/2-width/2))),y=Math.max(0,Math.min(vh-height,Math.floor(rr.top+rr.height/2-height/2)));
  if(rr.left<x||rr.right>x+width||rr.top<y||rr.bottom>y+height)return null;
  return {width:rr.width,height:rr.height,color:getComputedStyle(marker).borderTopColor,clip:{x,y,width,height}};
 });
 assert.ok(helper&&helper.width>0&&helper.height>0);assert.equal(helper.color,'rgb(220, 0, 0)');fs.mkdirSync(dir,{recursive:true});
 try{await page.screenshot({path:path.join(dir,'step-'+step+'-'+device+'.png'),animations:'disabled',scale:'css',clip:helper.clip});}finally{await page.locator('#synthetic-sop-redbox').evaluate(e=>e.remove());}
 assert.equal(await page.locator('#synthetic-sop-redbox').count(),0);
}
module.exports={captureRedBox};
// Entire actual viewport; show meaningful context with numbered markers on
// currently visible controls. Auxiliary controls outside this viewport never
// acquire a marker; each primary control must be fully visible.
async function captureFullContext({page,dir,step,device,locator,extras=[],numbers=null,requireAll=false,center=false}){
 assert.ok(dir&&/^\d{2}$/u.test(step)&&['desktop','mobile'].includes(device));
 await locator.waitFor({state:'visible'});await page.waitForFunction(()=>document.querySelectorAll('#toast-wrap .toast').length===0,{},{timeout:15000});await locator.scrollIntoViewIfNeeded();
 const targetList=[locator,...extras],elements=await Promise.all(targetList.map(async(l,i)=>i===0||await l.count()===1?await l.elementHandle():null));
 assert.ok(elements[0],'missing primary control');
 if(center||requireAll){
  await page.evaluate(({els,all})=>{
   const selected=all?els:[els[0]];if(selected.some(e=>!e||!e.isConnected))throw Error('required contextual control missing');
   const rects=selected.map(e=>e.getBoundingClientRect());const top=Math.min(...rects.map(r=>r.top)),bottom=Math.max(...rects.map(r=>r.bottom));
   if(bottom-top>innerHeight-24)throw Error('required controls cannot fit one actual contextual viewport');
   window.scrollBy(0,(top+bottom-innerHeight)/2);
  },{els:elements,all:requireAll});
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
 }
 const labels=numbers||elements.map((_,i)=>i+1);assert.equal(labels.length,elements.length);assert.ok(labels.every(n=>Number.isInteger(n)&&n>=1&&n<=9));const markers=await page.evaluate(({els,labels,numbered,centered})=>{
  const result=[],occupied=[];
  const overlaps=(a,b)=>a.left<b.right&&a.right>b.left&&a.top<b.bottom&&a.bottom>b.top;
  const tree=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(tree.nextNode()){const n=tree.currentNode;if(!n.textContent.trim()||!n.parentElement||!n.parentElement.getClientRects().length)continue;const range=document.createRange();range.selectNodeContents(n);for(const r of range.getClientRects())if(r.width&&r.height&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)occupied.push(r);}
  for(const e of document.querySelectorAll('input,button,select,textarea,a,[role=button]')){const r=e.getBoundingClientRect();if(r.width&&r.height&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth)occupied.push(r);}
  const badgeRects=[];for(let i=0;i<els.length;i++){const e=els[i];if(!e||!e.isConnected)continue;const r=e.getBoundingClientRect(),style=getComputedStyle(e);
   const visible=r.width>0&&r.height>0&&(!centered||(r.top>=12&&r.bottom<=innerHeight-12))&&style.visibility!=='hidden'&&style.display!=='none'&&r.left>=0&&r.top>=0&&r.right<=innerWidth+1&&r.bottom<=innerHeight+1;
   if(!visible)continue;
   const marker=document.createElement('div');marker.className='synthetic-guide-context-marker';Object.assign(marker.style,{position:'fixed',left:Math.max(0,r.left-2)+'px',top:Math.max(0,r.top-2)+'px',width:Math.min(innerWidth-r.left+2,r.width+4)+'px',height:Math.min(innerHeight-r.top+2,r.height+4)+'px',boxSizing:'border-box',border:'3px solid #dc0000',borderRadius:'5px',zIndex:'2147483647',pointerEvents:'none'});
   document.body.appendChild(marker);
   if(numbered){
    const bw=18,bh=18,candidates=[];
    const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
    for(const gap of [3,5,8])for(const x of [r.left,r.left+r.width/2-bw/2,r.right-bw]){
     candidates.push([clamp(x,2,innerWidth-bw-2),r.top-bh-gap],[clamp(x,2,innerWidth-bw-2),r.bottom+gap]);
    }
    for(const gap of [3,5,8])for(const y of [r.top,r.top+r.height/2-bh/2,r.bottom-bh])candidates.push([r.left-bw-gap,y],[r.right+gap,y]);
    const at=candidates.map(([left,top])=>({left,top,right:left+bw,bottom:top+bh})).find(q=>q.left>=2&&q.top>=2&&q.right<=innerWidth-2&&q.bottom<=innerHeight-2&&![...occupied,...badgeRects].some(o=>overlaps(q,o)));
    if(!at)throw Error('no unobscured numbered annotation position for '+labels[i]);badgeRects.push(at);
    const badge=document.createElement('span');badge.className='synthetic-guide-context-marker';badge.textContent=String(labels[i]);Object.assign(badge.style,{position:'fixed',left:at.left+'px',top:at.top+'px',width:bw+'px',height:bh+'px',textAlign:'center',background:'#dc0000',color:'#fff',font:'bold 13px system-ui',borderRadius:'50%',lineHeight:bh+'px',zIndex:'2147483647',pointerEvents:'none'});document.body.appendChild(badge);
   }
   result.push({number:labels[i],width:r.width,height:r.height});
  }return result;
 },{els:elements,labels,numbered:elements.length>1||numbers!==null,centered:center||requireAll});assert.ok(markers.some(m=>m.number===labels[0]),'primary not completely visible');if(requireAll)assert.deepEqual(markers.map(m=>m.number),labels,'all required group controls must be fully visible');
 fs.mkdirSync(dir,{recursive:true});try{await page.screenshot({path:path.join(dir,'context-'+step+'-'+device+'.png'),animations:'disabled',scale:'css'});}finally{await page.locator('.synthetic-guide-context-marker').evaluateAll(es=>es.forEach(e=>e.remove()));}
 assert.equal(await page.locator('.synthetic-guide-context-marker').count(),0);return markers;
}
module.exports.captureFullContext=captureFullContext;
