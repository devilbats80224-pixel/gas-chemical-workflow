const {exactIconRoute}=require('./fabhub-icon-route.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),http=require('node:http'),crypto=require('node:crypto');
const {chromium,webkit,devices}=require('playwright'),{captureFullContext}=require('./sop-redbox.cjs');
const app=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),dir=process.env.WORKFLOW_PUBLIC_SOP_DIR;
const server=http.createServer((q,r)=>q.method==='GET'&&q.url==='/'?r.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}).end(app):r.writeHead(404).end());
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
async function empty(p){
 let snapshot=null;const end=Date.now()+10000;while(!snapshot&&Date.now()<end){snapshot=await p.evaluate(async()=>{const db=await new Promise((yes,no)=>{const req=indexedDB.open('gas_chemical_workflow_offline_db',2);req.onsuccess=()=>yes(req.result);req.onerror=no;});try{return await new Promise((yes,no)=>{const t=db.transaction('app_kv','readonly'),r=t.objectStore('app_kv').get('state_snapshot');t.oncomplete=()=>yes(r.result?JSON.parse(r.result):null);t.onabort=t.onerror=no;});}finally{db.close();}});if(!snapshot)await new Promise(r=>setTimeout(r,100));}
 // Existing source key contract, no seed, no write or fabricated employee/order.
 assert.ok(snapshot&&Array.isArray(snapshot.employees)&&Array.isArray(snapshot.work_orders),'actual default state missing');
 assert.deepEqual([snapshot.employees.length,snapshot.work_orders.length],[0,0]);
}
(async()=>{let browser,context;try{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/';
 for(const [device,engine,opt] of [['desktop',chromium,{viewport:{width:1280,height:900},deviceScaleFactor:1}],['mobile',webkit,devices['iPhone 13']]]){
  browser=await engine.launch();context=await browser.newContext({...opt,serviceWorkers:'block'});let external=0;await context.route(/^https?:/u,r=>r.request().url()===base&&r.request().isNavigationRequest()?r.continue():(exactIconRoute(r,base)??(external++,r.abort())));
  const p=await context.newPage(),errors=[],images=[];p.on('pageerror',()=>errors.push('pageerror'));await p.goto(base);
  await p.waitForFunction(()=>localStorage.getItem('gas_chemical_workflow_offline_v1')!==null);await empty(p);
  const nav=page=>p.locator('[data-page="'+page+'"]');
  const img=async(step,locator,label)=>{
   await locator.waitFor({state:'visible'});assert.equal(await locator.count(),1,'exact public control');
   if(dir){await captureFullContext({page:p,dir,step,device,locator,center:true});const name='context-'+step+'-'+device+'.png',bytes=fs.readFileSync(path.join(dir,name));images.push({name,label,sha256:hash(bytes),width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20)});}
  };
  await img('10',p.locator('#terminal-mode-chip'),'目前終端角色');
  await img('11',p.locator('#dashboard-stats [data-status-filter="pending"]'),'待開始狀態卡（零工單）');
  await img('33',p.locator('#dashboard-search'),'快速搜尋（空白）');
  await nav('new-order').click();
  await img('12',p.locator('#applicant-card-input'),'申請人刷卡／工號欄位（空白）');
  await img('34',p.locator('#btn-lookup-applicant'),'查詢申請人入口（不送出）');
  await img('23',p.locator('#co-applicant-role'),'第二簽到人角色（未填）');
  await img('31',p.locator('#new-items-body .item-name').first(),'實際作業項目名稱欄位（空白）');
  await img('13',p.locator('#new-order-form button[type="submit"]'),'建單送出入口（不送出）');
  await nav('today-list').click();
  await img('14',p.locator('#filter-search'),'歷史搜尋');
  await img('32',p.locator('#filter-date'),'歷史日期篩選');
  const op=p.locator('#page-today-list .orders-compact-table th').filter({hasText:/^操作$/u});
  await img('15',op,'操作欄位；載入既有工單後才顯示操作按鈕');
  await nav('admin').click();
  await img('20',p.locator('#terminal-mode-select'),'終端角色設定');
  await img('21',p.locator(device==='mobile'?'#sync-folder-status':'#btn-choose-sync-folder'),device==='mobile'?'手機同步功能支援狀態':'選擇同步根資料夾入口');
  await img('35',p.locator('#btn-scan-sync-now').locator('..'),'同步設定與重掃／補送／權限檢查／清理紀錄控制組，未操作');
  await img('02',p.locator('#employee-form-emp-id'),'員工主檔工號欄位（空白）');
  await img('03',p.locator('#btn-employee-add'),'新增員工入口（不送出）');
  await img('04',p.locator('#employee-search'),'員工查詢（零資料）');
  await img('22',p.locator('#employee-file'),'員工 CSV／XLSX 匯入入口（無檔案）');
  await img('07',p.locator('#btn-export-backup'),'匯出完整備份入口');
  await img('08',p.locator('#btn-import-backup'),'匯入完整備份入口');
  await img('19',p.locator('#btn-export-query-admin'),'匯出完整查詢結果入口');
  await empty(p);assert.equal(external,0);assert.deepEqual(errors,[]);
  if(dir)fs.writeFileSync(path.join(dir,'public-guide-'+device+'.json'),JSON.stringify({schema:'gas-chemical-public-default-ui-v1',appSha256:hash(app),device,employeeCount:0,workOrderCount:0,externalRequests:0,publicDefaultOnly:true,images},null,2)+'\n');
  console.log('Actual public default software interface, no employee/order, no writes:',device,images.length);
  await context.close();context=null;await browser.close();browser=null;
 }
}finally{await context?.close();await browser?.close();server.closeAllConnections();await new Promise(r=>server.close(r));}})().catch(e=>{console.error('public-default guide first failed control:',String(e.message).split('\n')[0]);process.exitCode=1});
