const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http');const {webkit,devices}=require('playwright');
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
const legacyControl=candidate.replace(newBlock,oldBlock); // Exact old destructive boot control, sanitized demo payload.
const old='/LYWU/gas-chemical-workflow-app/index.single.html',newer='/gas-chemical-workflow/',seed=old+'?synthetic-storage-only';
const server=http.createServer((q,r)=>{const body=q.url===old?legacyControl:q.url===newer?candidate:q.url===seed?'<!doctype html><title>Controlled old-origin storage fixture</title>':null;if(q.method!=='GET'||body===null)return r.writeHead(404).end();r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}).end(body);});
const key='gas_chemical_workflow_offline_v1';
function invented(){const t=new Date().toISOString();return {meta:{initialized_at:t,last_saved_at:t},settings:{sync_enabled:false,auto_scan_enabled:false,confirm_before_leave:false},employees:[{emp_id:'LEGACY-TEST',name:'舊版虛構人員',dept:'測試部門',phone:'0000000000',ext:'',active:true,is_demo:false,created_at:t,updated_at:t}],work_orders:[],work_order_items:[],work_order_detector_points:[],activity_logs:[],point_history_dictionary:[]};}
async function idb(page){return page.evaluate(async()=>{const db=await new Promise((ok,no)=>{const r=indexedDB.open('gas_chemical_workflow_offline_db',2);r.onupgradeneeded=()=>{r.transaction.abort();no(Error('missing pre-existing state database'));};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);});try{return await new Promise((ok,no)=>{const t=db.transaction('app_kv','readonly'),r=t.objectStore('app_kv').get('state_snapshot');t.oncomplete=()=>ok(r.result?JSON.parse(r.result):null);t.onabort=t.onerror=()=>no(Error('read'));});}finally{db.close();}});}
async function waitState(page,n){const end=Date.now()+12000;while(Date.now()<end){const s=await idb(page);if(s?.employees?.length===n)return s;await new Promise(r=>setTimeout(r,100));}throw Error('durable employee count mismatch');}
const ids=s=>s.employees.map(x=>x.emp_id).sort();
(async()=>{let browser,stage='launch',dev='';const mark=x=>{stage=x;console.log(JSON.stringify({stage,device:dev}));};try{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;browser=await webkit.launch();
 for(const d of ['iPhone SE','iPhone 13']){dev=d;const make=async()=>{const c=await browser.newContext({...devices[d],serviceWorkers:'block'});let outward=0;await c.route(/^https?:/u,r=>[base+old,base+newer,base+seed].includes(r.request().url())&&r.request().isNavigationRequest()?r.continue():(outward++,r.abort()));return {c,check:()=>assert.equal(outward,0)};};
 let a,b,c;try{
 mark('legacy-destructive-boot-control');a=await make();await a.c.addInitScript(({key,seed})=>localStorage.setItem(key,JSON.stringify(seed)),{key,seed:invented()});const legacy=await a.c.newPage();await legacy.goto(base+old);await legacy.waitForFunction(k=>JSON.parse(localStorage.getItem(k)||'null')?.employees?.some(x=>x.emp_id==='TEST-EMPLOYEE'),key);assert.deepEqual(ids(await waitState(legacy,1)),['TEST-EMPLOYEE']);assert.equal((await idb(legacy)).work_orders.length,0);a.check();await a.c.close();a=null;
 mark('candidate-fresh-empty');b=await make();const fresh=await b.c.newPage();await fresh.goto(base+newer);await fresh.waitForFunction(k=>localStorage.getItem(k)!==null,key);const empty=await waitState(fresh,0);assert.equal(empty.work_orders.length,0);assert.equal(empty.settings.sync_enabled,false);b.check();await b.c.close();b=null;
 mark('candidate-old-origin-existing-state');c=await make();const p=await c.c.newPage();await p.goto(base+seed);await p.evaluate(({key,s})=>localStorage.setItem(key,JSON.stringify(s)),{key,s:invented()});await p.goto(base+newer);await p.locator('[data-page="admin"]').click();await p.locator('#employee-form-emp-id').waitFor({state:'visible',timeout:10000});assert.deepEqual(ids(await waitState(p,1)),['LEGACY-TEST']);assert.equal((await idb(p)).settings.confirm_before_leave,false);
 mark('candidate-actual-employee-form');for(const [field,value] of Object.entries({'emp-id':'NEW-TEST','name':'新增虛構人員','dept':'測試部門','phone':'0000000000'}))await p.locator('#employee-form-'+field).fill(value);
 if(process.env.WORKFLOW_SYNTHETIC_SOP_DIR&&d==='iPhone 13'){const out=process.env.WORKFLOW_SYNTHETIC_SOP_DIR;fs.mkdirSync(out,{recursive:true});await p.locator('#employee-form-emp-id').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(out,'employee-form.png'),animations:'disabled'});}
 await p.locator('#btn-employee-add').click();assert.deepEqual(ids(await waitState(p,2)),['LEGACY-TEST','NEW-TEST']);
 mark('candidate-reopen');await p.reload();await p.locator('[data-page="admin"]').click();await p.locator('#employee-table-body').getByText('NEW-TEST',{exact:true}).waitFor({state:'visible',timeout:10000});const final=await waitState(p,2);assert.deepEqual(ids(final),['LEGACY-TEST','NEW-TEST']);assert.equal(final.work_orders.length,0);assert.equal(final.settings.sync_enabled,false);
 if(process.env.WORKFLOW_SYNTHETIC_SOP_DIR&&d==='iPhone 13'){await p.locator('#employee-table-body').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(process.env.WORKFLOW_SYNTHETIC_SOP_DIR,'employee-readback.png'),animations:'disabled'});}
 c.check();console.log(JSON.stringify({device:d,oldBootOverwritesSyntheticEmployee:true,freshEmpty:true,oldOriginPreserved:true,actualEmployeeAdded:true,reopenVerified:true,workOrdersCreated:0,externalRequests:0}));
 }finally{await a?.c.close();await b?.c.close();await c?.c.close();}}
}catch(e){console.error(JSON.stringify({stage:'workflow-browser-held',firstFailure:stage,device:dev,error:e.name,detail:String(e.message).split('\n')[0].slice(0,160)}));process.exitCode=1;}finally{await browser?.close();server.closeAllConnections();if(server.listening)await new Promise(r=>server.close(r));}})();
