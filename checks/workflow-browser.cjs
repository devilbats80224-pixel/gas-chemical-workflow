const {exactIconRoute}=require('./fabhub-icon-route.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');const {webkit,chromium,devices}=require('playwright');const {captureFullContext}=require('./sop-redbox.cjs');
const candidate=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
const oldBlock=`        if (!state.meta || !state.meta.initialized_at) {
          state = createEmptyState();
          insertDemoData(state, true);
          saveState();
        }

        if (!state.work_orders || !state.work_orders.length) {
          insertDemoData(state, true);
          saveState();
        }

        runtime.confirmOnLeave = state.settings.confirm_before_leave !== false;`;
const newBlock=`        // A legitimate empty work-order list is not a demo-data request.
        // Existing local records remain intact; only repair missing metadata.
        var needsInitialSave = runtime.persistence.createdEmptyState || !state.meta.initialized_at;
        if (!state.meta.initialized_at) state.meta.initialized_at = nowIso();
        runtime.confirmOnLeave = state.settings.confirm_before_leave !== false;
        if (needsInitialSave) saveState();`;
assert.equal(candidate.split(newBlock).length,2);
function fabhubPriorHtml(value,entry){const edits={"index.html":[["\n<!-- FabHub home icon v1 -->\n<link rel=\"manifest\" href=\"./manifest.webmanifest\">\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"./fabhub-icon-180.png\">\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"./fabhub-icon-192.png\">\n<!-- /FabHub home icon v1 -->\n",""]]}[entry];let s=Buffer.isBuffer(value)?value.toString("utf8"):String(value);if(!edits)throw Error("unknown FabHub entry");for(const [after,before] of [...edits].reverse()){if(s.split(after).length!==2)throw Error("FabHub metadata not exact");s=s.replace(after,before);}return s;}
const legacyControl=fabhubPriorHtml(candidate,"index.html").replace(newBlock,oldBlock); // Exact old destructive boot control, sanitized demo payload.
const old='/LYWU/gas-chemical-workflow-app/index.single.html',newer='/gas-chemical-workflow/',seed=old+'?synthetic-storage-only';
const server=http.createServer((q,r)=>{const body=q.url===old?legacyControl:q.url===newer?candidate:q.url===seed?'<!doctype html><title>Controlled old-origin storage fixture</title>':null;if(q.method!=='GET'||body===null)return r.writeHead(404).end();r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}).end(body);});
const key='gas_chemical_workflow_offline_v1';
function invented(){const t=new Date().toISOString();return {meta:{initialized_at:t,last_saved_at:t},settings:{sync_enabled:false,auto_scan_enabled:false,confirm_before_leave:false},employees:[{emp_id:'LEGACY-TEST',name:'舊版虛構人員',dept:'測試部門',phone:'0000000000',ext:'',active:true,is_demo:false,created_at:t,updated_at:t}],work_orders:[],work_order_items:[],work_order_detector_points:[],activity_logs:[],point_history_dictionary:[]};}
async function idb(page){return page.evaluate(async()=>{const db=await new Promise((ok,no)=>{const r=indexedDB.open('gas_chemical_workflow_offline_db',2);r.onupgradeneeded=()=>{r.transaction.abort();no(Error('missing pre-existing state database'));};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});try{return await new Promise((ok,no)=>{const t=db.transaction('app_kv','readonly'),r=t.objectStore('app_kv').get('state_snapshot');t.oncomplete=()=>ok(r.result?JSON.parse(r.result):null);t.onabort=t.onerror=()=>no(Error('read'));});}finally{db.close();}});}
async function waitState(page,n){const end=Date.now()+12000;while(Date.now()<end){const s=await idb(page);if(s?.employees?.length===n)return s;await new Promise(r=>setTimeout(r,100));}throw Error('durable employee count mismatch');}
const ids=s=>s.employees.map(x=>x.emp_id).sort();
async function capturePairedSop(browser,base,mark){
 const dir=process.env.WORKFLOW_SYNTHETIC_SOP_DIR;if(!dir)return;
 for(const device of ['desktop','mobile']){
  mark('paired-sop-'+device);const opts={...(device==='mobile'?devices['iPhone 13']:{viewport:{width:1280,height:900},deviceScaleFactor:1}),serviceWorkers:'block',acceptDownloads:true};
  let outgoing=0;
  async function make(){const context=await browser.newContext(opts);await context.route(/^https?:/u,r=>r.request().url()===base+newer&&r.request().isNavigationRequest()?r.continue():(exactIconRoute(r,base+newer)??(outgoing++,r.abort())));return context;}
  let source,dest;try{
   source=await make();await source.addInitScript(({key,s})=>{if(!localStorage.getItem(key))localStorage.setItem(key,JSON.stringify(s));},{key,s:invented()});
   const page=await source.newPage();await page.goto(base+newer);const shot=(step,locator,extras=[])=>captureFullContext({page,locator,extras,dir,step,device});
   const admin=page.locator('[data-page="admin"]');await shot('01',admin);await admin.click();
   for(const [field,value] of Object.entries({'emp-id':'NEW-TEST','name':'新增虛構人員','dept':'測試部門','phone':'0000000000'}))await page.locator('#employee-form-'+field).fill(value);
   const add=page.locator('#btn-employee-add');await shot('02',page.locator('#employee-form-emp-id'),[add]);await shot('03',add);await add.click();assert.deepEqual(ids(await waitState(page,2)),['LEGACY-TEST','NEW-TEST']);
   const search=page.locator('#employee-search');await search.fill('NEW-TEST');await shot('04',device==='desktop'?page.locator('label[for="employee-search"]'):search);await page.locator('#employee-table-body').getByText('NEW-TEST',{exact:true}).waitFor({state:'visible'});
   const newOrder=page.locator('[data-page="new-order"]');await shot('05',newOrder);await newOrder.click();await page.locator('#page-new-order').waitFor({state:'visible'});assert.equal((await idb(page)).work_orders.length,0);
   const history=page.locator('[data-page="today-list"]');await shot('06',history);await history.click();await page.locator('#page-today-list').waitFor({state:'visible'});await admin.click();
   const exportButton=page.locator('#btn-export-backup');await shot('07',exportButton);const wait=page.waitForEvent('download',{timeout:15000});await exportButton.click();const dl=await wait,rs=await dl.createReadStream(),parts=[];for await(const chunk of rs)parts.push(chunk);const backup=Buffer.concat(parts);await dl.delete();assert.deepEqual(ids(JSON.parse(backup)),['LEGACY-TEST','NEW-TEST']);assert.equal(JSON.parse(backup).work_orders.length,0);
   await source.close();source=null;dest=await make();const restored=await dest.newPage();await restored.goto(base+newer);await restored.waitForFunction(k=>localStorage.getItem(k)!==null,key);assert.deepEqual(ids(await waitState(restored,0)),[]);await restored.locator('[data-page="admin"]').click();
   await restored.locator('#backup-file').setInputFiles({name:'TEST-ONLY-workflow.json',mimeType:'application/json',buffer:backup});const importButton=restored.locator('#btn-import-backup');await captureFullContext({page:restored,locator:importButton,dir,step:'08',device});
   let confirmed=false;restored.once('dialog',async d=>{assert.equal(d.type(),'confirm');confirmed=true;await d.accept();});await importButton.click();const after=await waitState(restored,2);assert.equal(confirmed,true);assert.deepEqual(ids(after),['LEGACY-TEST','NEW-TEST']);assert.equal(after.work_orders.length,0);
   await restored.reload();await restored.locator('[data-page="admin"]').click();const row=restored.locator('#employee-table-body tr').filter({hasText:'NEW-TEST'}).first();await captureFullContext({page:restored,locator:row.locator('td').first(),dir,step:'09',device});assert.deepEqual(ids(await waitState(restored,2)),['LEGACY-TEST','NEW-TEST']);assert.equal(outgoing,0);
  }finally{await source?.close();await dest?.close();}
 }
 console.log(JSON.stringify({stage:'paired-redbox-sop-captured',steps:9,devices:2,synthetic:true,workOrdersCreated:0}));
}
async function responsiveMatrix(existing,base,mark){
 for(const [engine,launcher,device] of [['webkit',null,'iPhone 13'],['chromium',chromium,'Pixel 7']]){
  const br=launcher?await launcher.launch():existing;
  try{for(const width of [320,375,390,430]){
   mark('responsive-'+engine+'-'+width);const c=await br.newContext({...devices[device],viewport:{width,height:720},serviceWorkers:'block'});
   let outward=0;
   try{
    await c.route(/^https?:/u,r=>r.request().url()===base+newer&&r.request().isNavigationRequest()?r.continue():(exactIconRoute(r,base+newer)??(outward++,r.abort())));
    const p=await c.newPage();await p.goto(base+newer);assert.equal(await p.evaluate(()=>innerWidth),width);
    await p.locator('[data-page="admin"]').click();
    for(const [field,value] of Object.entries({'emp-id':'MOBILE-TEST','name':'虛構測試人員','dept':'測試部門','phone':'0000000000'})){
     const input=p.locator('#employee-form-'+field);await input.fill(value);
     assert(await input.evaluate(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.left>=0&&r.right<=innerWidth+1}),'employee form overflows');
    }
    await p.locator('#btn-employee-add').click();assert.deepEqual(ids(await waitState(p,1)),['MOBILE-TEST']);
    await p.locator('#employee-search').fill('MOBILE-TEST');await p.locator('#employee-table-body').getByText('MOBILE-TEST',{exact:true}).waitFor({state:'visible'});
    await p.locator('[data-page="new-order"]').click();await p.locator('#page-new-order').waitFor({state:'visible'});assert.equal((await idb(p)).work_orders.length,0);
    await p.locator('[data-page="today-list"]').click();await p.locator('#page-today-list').waitFor({state:'visible'});assert.equal(outward,0);
    const overflow=await p.evaluate(()=>{
     const out=[];for(const e of document.querySelectorAll('body *')){
      const r=e.getBoundingClientRect();if(r.width<=0||r.height<=0||e.closest('.table-wrap'))continue;
      if(r.right>innerWidth+2||r.left< -2){const style=getComputedStyle(e);out.push({tag:e.tagName,id:e.id.slice(0,60),className:typeof e.className==='string'?e.className.slice(0,100):'',left:Math.round(r.left),right:Math.round(r.right),width:Math.round(r.width),minWidth:style.minWidth,grid:style.gridTemplateColumns,display:style.display});}
     }
     return {width:innerWidth,scroll:document.documentElement.scrollWidth,candidates:out.slice(0,16),tracks:getComputedStyle(document.querySelector('#page-today-list .filters')).gridTemplateColumns};
    });
    if(overflow.scroll>width+2)console.log(JSON.stringify({stage:'responsive-overflow',engine,width,overflow}));
    assert(overflow.scroll<=width+2,'app horizontal overflow');
    assert(await p.locator('.operator-tools').evaluate(e=>{const parent=e.parentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return r.right<=parent.right&&r.left>=parent.left&&[...e.children].every(x=>x.getBoundingClientRect().right<=parent.right+1)}),'operator controls fit header without clipping');
    const layout=await p.locator('#page-today-list .filters').evaluate(e=>({tracks:getComputedStyle(e).gridTemplateColumns.split(' ').length,overflow:e.scrollWidth>e.clientWidth+1,field:getComputedStyle(e.querySelector('.span-2')).gridColumn}));
    assert.deepEqual(layout,{tracks:1,overflow:false,field:'1 / -1'},'history filters single responsive grid track');
    const host='https://guide.test/';
    await p.route(host+'**',r=>{const name=r.request().url().slice(host.length);if(name===''||name==='index.html'||name==='mobile.html')return r.fulfill({contentType:'text/html',body:fs.readFileSync(path.join(__dirname,'../sop',name||'index.html'))});if(/^(?:context-\d\d-(?:desktop|mobile)|recycle-(?:desktop|mobile)|original-(?:new-order|admin-overview-mid)-desktop|native-picker-assets\/workflow-native-(?:employee-(?:open|selected)|backup-(?:open|selected|confirm)))\.png$/.test(name))return r.fulfill({contentType:'image/png',body:fs.readFileSync(path.join(__dirname,'../sop',name))});return r.abort();});
    await p.goto(host);await p.locator('img').evaluateAll(es=>es.forEach(e=>e.loading='eager'));await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
    const guideFits=()=>p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1&&[...document.images].every(i=>i.complete&&i.naturalWidth>0&&i.getBoundingClientRect().width>0&&i.getBoundingClientRect().width<=innerWidth));
    assert.equal(await p.locator('figure.shot.desktop').count(),19,'desktop guide exact retained desktop views');assert.equal(await p.locator('figure.shot.mobile').count(),0,'desktop mode has no phone figures');assert(await guideFits(),'desktop guide fits narrow viewport');
    await p.getByRole('link',{name:'手機版',exact:true}).click();await p.locator('img').evaluateAll(es=>es.forEach(e=>e.loading='eager'));await p.waitForFunction(()=>[...document.images].every(i=>i.complete&&i.naturalWidth>0));
    assert.equal(await p.locator('figure.shot.desktop').count(),0,'phone mode has no desktop figures');assert.equal(await p.locator('figure.shot.mobile').count(),20,'phone guide exact retained phone views');assert(await guideFits(),'phone guide fits narrow viewport');
    await p.getByRole('link',{name:'電腦版',exact:true}).click();assert.equal(await p.locator('figure.shot.desktop').count(),19,'actual return across mode links');
    console.log(JSON.stringify({stage:'responsive-current-app',engine,width,employee:true,history:true,guide:true,workOrdersCreated:0,externalRequests:0}));
   }finally{await c.close();}
  }}finally{if(launcher)await br.close();}
 }
}
(async()=>{let browser,stage='launch',dev='';const mark=x=>{stage=x;console.log(JSON.stringify({stage,device:dev}));};try{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;browser=await webkit.launch();
 for(const d of ['iPhone SE','iPhone 13']){dev=d;const make=async()=>{const c=await browser.newContext({...devices[d],serviceWorkers:'block'});let outward=0;await c.route(/^https?:/u,r=>[base+old,base+newer,base+seed].includes(r.request().url())&&r.request().isNavigationRequest()?r.continue():(exactIconRoute(r,base+newer)??(outward++,r.abort())));return {c,check:()=>assert.equal(outward,0)};};
 let a,b,c;try{
 mark('legacy-destructive-boot-control');a=await make();await a.c.addInitScript(({key,seed})=>localStorage.setItem(key,JSON.stringify(seed)),{key,seed:invented()});const legacy=await a.c.newPage();await legacy.goto(base+old);await legacy.waitForFunction(k=>JSON.parse(localStorage.getItem(k)||'null')?.employees?.some(x=>x.emp_id==='TEST-EMPLOYEE'),key);assert.deepEqual(ids(await waitState(legacy,1)),['TEST-EMPLOYEE']);assert.equal((await idb(legacy)).work_orders.length,0);a.check();await a.c.close();a=null;
 mark('candidate-fresh-empty');b=await make();const fresh=await b.c.newPage();await fresh.goto(base+newer);await fresh.waitForFunction(k=>localStorage.getItem(k)!==null,key);const empty=await waitState(fresh,0);assert.equal(empty.work_orders.length,0);assert.equal(empty.settings.sync_enabled,false);b.check();await b.c.close();b=null;
 mark('candidate-old-origin-existing-state');c=await make();const p=await c.c.newPage();await p.goto(base+seed);await p.evaluate(({key,s})=>localStorage.setItem(key,JSON.stringify(s)),{key,s:invented()});await p.goto(base+newer);await p.locator('[data-page="admin"]').click();await p.locator('#employee-form-emp-id').waitFor({state:'visible',timeout:10000});assert.deepEqual(ids(await waitState(p,1)),['LEGACY-TEST']);assert.equal((await idb(p)).settings.confirm_before_leave,false);
 mark('candidate-actual-employee-form');for(const [field,value] of Object.entries({'emp-id':'NEW-TEST','name':'新增虛構人員','dept':'測試部門','phone':'0000000000'}))await p.locator('#employee-form-'+field).fill(value);

 await p.locator('#btn-employee-add').click();assert.deepEqual(ids(await waitState(p,2)),['LEGACY-TEST','NEW-TEST']);
 mark('candidate-reopen');await p.reload();await p.locator('[data-page="admin"]').click();await p.locator('#employee-table-body').getByText('NEW-TEST',{exact:true}).waitFor({state:'visible',timeout:10000});const final=await waitState(p,2);assert.deepEqual(ids(final),['LEGACY-TEST','NEW-TEST']);assert.equal(final.work_orders.length,0);assert.equal(final.settings.sync_enabled,false);

 c.check();console.log(JSON.stringify({device:d,oldBootOverwritesSyntheticEmployee:true,freshEmpty:true,oldOriginPreserved:true,actualEmployeeAdded:true,reopenVerified:true,workOrdersCreated:0,externalRequests:0}));
 }finally{await a?.c.close();await b?.c.close();await c?.c.close();}}
 await responsiveMatrix(browser,base,mark);
 await capturePairedSop(browser,base,mark);
}catch(e){console.error(JSON.stringify({stage:'workflow-browser-held',firstFailure:stage,device:dev,error:e.name,detail:String(e.message).split('\n')[0].slice(0,160)}));process.exitCode=1;}finally{await browser?.close();server.closeAllConnections();if(server.listening)await new Promise(r=>server.close(r));}})();
