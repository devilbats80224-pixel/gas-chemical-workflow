const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url'),{chromium,webkit,devices}=require('playwright');
(async()=>{for(const [device,engine,options] of [['desktop',chromium,{viewport:{width:1280,height:900}}],['mobile',webkit,devices['iPhone 13']]]){
 const b=await engine.launch();try{const c=await b.newContext(options);const p=await c.newPage();await p.goto(pathToFileURL(path.resolve(__dirname,'../sop/index.html')).href);
 await p.evaluate(()=>document.querySelectorAll('img').forEach(i=>i.loading='eager'));await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
 const result=await p.evaluate(()=>{const rect=e=>e.getBoundingClientRect(),inside=(a,b)=>a.left>=b.left-1&&a.top>=b.top-1&&a.right<=b.right+1&&a.bottom<=b.bottom+1,errors=[];
 const f=[...document.querySelectorAll('.shot,.native-picker-capture')];
 for(const v of f){const line=v.querySelector('.shot-instruction'),im=v.querySelector('img'),next=v.querySelector('.shot-next'),visual=v.querySelector('.shot-visual');if(!line||!next||!visual||!im)errors.push('missing '+im?.src);
 else if(!inside(rect(line),rect(v))||!inside(rect(next),rect(v))||!inside(rect(im),rect(visual))||rect(line).bottom>rect(im).top+1||rect(next).top<rect(im).bottom-1||getComputedStyle(line).color!=='rgb(176, 0, 0)')errors.push('actual frame '+im.src);
 for(const n of v.querySelectorAll('.shot-number,.native-picker-box,.shot-leader'))if(!inside(rect(n),rect(im))||rect(n).width<=0)errors.push('marker bounds '+im.src);}
 const recycle=[...document.querySelectorAll('.recycle-capture')];for(const r of recycle)for(const n of r.querySelectorAll('.shot-number'))if(!inside(rect(n),rect(r.querySelector('img'))))errors.push('recycle bounds');
 return {errors,figures:f.length,native:document.querySelectorAll('.native-picker-capture').length,recycle:recycle.length,overflow:document.documentElement.scrollWidth>innerWidth+2};});
 assert.deepEqual(result,{errors:[],figures:44,native:5,recycle:2,overflow:false});const out=process.env.WORKFLOW_RED_ACTION_REVIEW;if(out){fs.mkdirSync(out,{recursive:true});await p.locator('.native-picker-capture').nth(1).screenshot({path:path.join(out,device+'-native-selected.png')});await p.locator('.shot.'+device).nth(0).screenshot({path:path.join(out,device+'-actual-view.png')});}
 console.log('PASS actual '+device+' 39 source frames, 5 OS screens, recycle and no overflow');}finally{await b.close();}}})().catch(e=>{console.error(e);process.exitCode=1});
