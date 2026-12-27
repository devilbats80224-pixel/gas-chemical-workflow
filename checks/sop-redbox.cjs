const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
async function captureRedBox({page,locator,dir,step,device}){
 assert.ok(dir&&/^\d{2}$/u.test(step)&&['desktop','mobile'].includes(device));
 await locator.waitFor({state:'visible',timeout:10000});await locator.scrollIntoViewIfNeeded();
 const helper=await locator.evaluate(e=>{
  const r=e.getBoundingClientRect(),vw=innerWidth,vh=innerHeight,left=Math.max(3,r.left-3),top=Math.max(3,r.top-3),right=Math.min(vw-3,r.right+3),bottom=Math.min(vh-3,r.bottom+3);
  if(right-left<8||bottom-top<8)return null;
  const marker=document.createElement('div');marker.id='synthetic-sop-redbox';marker.setAttribute('aria-hidden','true');Object.assign(marker.style,{position:'fixed',left:left+'px',top:top+'px',width:(right-left)+'px',height:(bottom-top)+'px',boxSizing:'border-box',border:'3px solid rgb(220, 0, 0)',borderRadius:'5px',pointerEvents:'none',zIndex:'2147483647'});document.body.appendChild(marker);
  const rr=marker.getBoundingClientRect();return {width:rr.width,height:rr.height,color:getComputedStyle(marker).borderTopColor};
 });
 assert.ok(helper&&helper.width>0&&helper.height>0);assert.equal(helper.color,'rgb(220, 0, 0)');fs.mkdirSync(dir,{recursive:true});
 try{await page.screenshot({path:path.join(dir,'step-'+step+'-'+device+'.png'),animations:'disabled',scale:'css'});}finally{await page.locator('#synthetic-sop-redbox').evaluate(e=>e.remove());}
 assert.equal(await page.locator('#synthetic-sop-redbox').count(),0);
}
module.exports={captureRedBox};
