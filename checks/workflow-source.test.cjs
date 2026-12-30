const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
test('exact independent clean app preserves storage, no automatic demo or embedded records',()=>{
 const priorFilter=`      function collectTodayFiltersAndRender() {
        runtime.todayFilters.search = String(document.getElementById('filter-search').value || '').trim();
        runtime.todayFilters.status = document.getElementById('filter-status').value;
        runtime.todayFilters.date = document.getElementById('filter-date').value;
        runtime.todayFilters.workType = document.getElementById('filter-work-type').value;
        runtime.todayFilters.needIsolation = document.getElementById('filter-need-iso').value;
        renderTodayList();
      }

`;
 const currentFilter=html.slice(html.indexOf('      function collectTodayFiltersAndRender() {'),html.indexOf('      function getFilteredOrdersFromTodayPage'));
 const before=html.replace(currentFilter,priorFilter);
 assert.equal(crypto.createHash('sha256').update(fabhubPriorHtml(before,'index.html')).digest('hex'),'e1a3db21e6f3d2cad284ca315c5a0cce40f713b409e3d19ef75cecf73eca98a4');
 assert.match(html,/var STORAGE_KEY = 'gas_chemical_workflow_offline_v1'/u);assert.match(html,/var IDB_DB_NAME = 'gas_chemical_workflow_offline_db'/u);
 assert.match(html,/function createEmptyState\(\)[\s\S]*?employees: \[\],[\s\S]*?work_orders: \[\]/u);const init=html.slice(html.indexOf('      async function init() {'),html.indexOf('      function createEmptyState() {'));assert.doesNotMatch(init,/insertDemoData/u);assert.match(init,/needsInitialSave = runtime.persistence.createdEmptyState/u);
 const demo=html.slice(html.indexOf('      function insertDemoData('),html.indexOf('      function bindGlobalEvents()'));assert.match(demo,/emp_id: 'TEST-EMPLOYEE'/u);assert.doesNotMatch(demo,/work_orders\.push|work_order_items\.push|work_order_detector_points\.push/u);
 assert.doesNotMatch(html,/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:ghp_|sk-|AKIA)[A-Za-z0-9_-]{18,}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/u);
});
test('original manual title, figure order, exact actual assets, and responsive print layouts',()=>{
 const desktop=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8'),phone=fs.readFileSync(path.join(__dirname,'../sop/mobile.html'),'utf8'),sop=desktop+phone,exact={"context-10-desktop.png":"fa32e215d93955ae08e117b3fe3cc67e83b1b70830212613b3e337b6e97fac80","context-10-mobile.png":"c93cd78d1def379654156dff8fcde2befafd5bc8a1cee3202f468886982ab273","context-11-desktop.png":"ee1c13c367ed951f9ef1b00ea409244bdb4a161813573386c0cecfa65048a2f0","context-11-mobile.png":"e817a3f36fc3cbc6c115c6ac32b40be1f1ddaa88b5d406ac57c3af391cbd797c","context-33-desktop.png":"29722dfd9f65371bbb554e7ed268decdd0f41e21639ade69b414777db73e7374","context-33-mobile.png":"0312621c85cc0ca349ae706f54965e186c16de5f34c44f0196fa7d66c6f58941","context-12-desktop.png":"7bc679b4dfc478d811ec311ba8a54e5e6eb322886c4e51a7d46619e3c034b89b","context-12-mobile.png":"dc89fc009a8c29eff35472ad2ea013e2dabf7cccf4b9a410364f4c7ac4be8afc","context-23-desktop.png":"e7f545b87db28f0cae7f88421bbbed1846489c2c757b8b6af4a4090650299a1a","context-23-mobile.png":"f8974063d2b392e137f80d1ff9991bfaf31610deb6d64b079c4023a1ac2b51a3","context-31-desktop.png":"919a35f899cd6f12870d1ffb45bffeaa383578228724790df89b9992b32a3c35","context-31-mobile.png":"5786e24779565728c9958ade1abb6c4fb122f6d19fb4b60cd73b6c59b56dc77a","context-13-desktop.png":"fd3773168f9c580fc88e02b041f95bc56f4da2c5fd1fb094925c9e3ff4537b94","context-13-mobile.png":"c6a6c614b1794674de48efe0feffbe901afbac3563301b4d8311638270885549","context-14-desktop.png":"1e6ce1dcb19d8a1584c8ffb6a998076171c12bb453488898e1c69cdd2d95250a","context-14-mobile.png":"3b6c3fda201ef152358d325ef4fab80a4c6c160988bb09976041703fdd9d2f45","context-32-desktop.png":"2d93cadde9739e24d5e77a7a2b9659c05f644efe248a3cdb689feb34bf560a4c","context-32-mobile.png":"56f1c54286ee82c94152f62e4f63bee6a6ab12f4c10e0448f1795736d7d4d5ce","context-15-desktop.png":"1f46f2cc5535d1714850d779d25972984beb060d287229bb6f7054c58b30ba5d","context-15-mobile.png":"f262c3a01892f1c5d2e9ae3760f3ba78dfb704c9bceb6710c342d8835e3286a2","context-20-desktop.png":"f98f041bb7a1cd247b938dd51321997718a0e44c62df39154cf84e3ec9d63dc1","context-20-mobile.png":"88fb5674f31a52ed7d775264f68cb67ccec79dded3228779a0534720b5fc0149","context-02-desktop.png":"5afc6390476ae57dada757b84bc736c69f67e419bb7d97d1d6dc6841b061ce5b","context-02-mobile.png":"79780c7c2f59cc37e97602570d4db572b41883a2826b1e4dcfa921376b196c64","context-03-mobile.png":"9dc51d602d3cd51fb0c0c4fc47b2bb319bc75ea746da583d3dec61c3c5082f36","context-22-desktop.png":"2da17821dd3fe4c2bc7489cc898bc6ba2b3dd19b45417614e9328cf716014e3c","context-22-mobile.png":"474c6dde90f85cdf43aef643476194e3ba983aecc14ac4404dd4ce8fbe9e7d50","context-04-desktop.png":"4dcbe706a949807f169fed4f49ad1aba0ac56fd4fd44515593be650085d0303c","context-04-mobile.png":"7c9c8dad21a166c4ecc63a5ee33b1b3b737b4365a0834682c0f2248aa763c1bb","context-07-desktop.png":"09e495e36cb52c0f2f3a83598132f8a8aa7402fd9c3045f5e4ce32d6fb1582b0","context-07-mobile.png":"2a5d0c2e36bcbb540eb754595ade7c205b0e5444589f19df9967e2941b17c8ab","context-08-desktop.png":"bf6b96351f4a7df9b055faba84e8e96803c208f1f8bd6d31c3c9affadea56e23","context-08-mobile.png":"48aa15a83a82c1d58c451c3a8a1c298f7b235a7bc9d4b8323cdea4365f04e4ca","context-19-desktop.png":"09bc7ab1a84cb22a3c3a71d67541720e528710cf13e015a4d33385bc6d6752d0","context-19-mobile.png":"dbd21bae8a6837301f61471a502ca778fcf28b0ecea3df7c6245347d9eb75c87","context-21-desktop.png":"b07adcb0fc606369409a5e48c1e89dbf8dec3439a455863dec42b877154a7e8a","context-21-mobile.png":"f45e7ec9bbb95362379ce2ddd74ff1a82729ee9836b4f93622ef8321d7ffe3b8"};
 const repair=require('./public-template-guide-receipt.json');assert.equal(repair.sourceCommit,'82ce3e21e79cd76afd71eedd4e5ce4faeb215ef9');assert.equal(repair.captureRun,52132959667);assert.equal(repair.publicDefaultOnly,true);assert.match(repair.artifactDigest,/^sha256:[a-f0-9]{64}$/);
 for(const d of ['desktop','mobile']){const r=repair.devices[d];assert.equal(r.employeeCount,0);assert.equal(r.workOrderCount,0);assert.equal(r.externalRequests,0);assert.equal(r.publicDefaultOnly,true);assert.equal(r.appSha256,'a5a5fd9cd2184b6b36ef967b291723ab5dfd8b7b209f2251d721e9d23c8594d8');}
 assert.deepEqual(repair.exactImages,exact);assert.doesNotMatch(sop,/紅框編號對照/u);
 const intent=require('./sop-intent-receipt.json');assert.equal(intent.sourceCommit,'b5e2fd295b0a1e9e9af5c8fbb5edb2f4737945f5');assert.equal(intent.captureRun,52143481425);for(const d of ['desktop','mobile']){const r=intent.devices[d];assert.equal(r.appSha256,'a5a5fd9cd2184b6b36ef967b291723ab5dfd8b7b209f2251d721e9d23c8594d8');assert.equal(r.employeeCount,0);assert.equal(r.workOrderCount,0);assert.equal(r.externalRequests,0);assert.equal(r.publicDefaultOnly,true);assert.equal(r.images.length,1);assert.equal(r.images[0].name,'context-35-'+d+'.png');exact[r.images[0].name]=r.images[0].sha256;}

 assert.match(sop,/此瀏覽器不支援同步資料夾，改用支援的電腦瀏覽器/u);
 for(const d of ['desktop','mobile']){const m=require('./recycle-'+d+'.json'),b=fs.readFileSync(path.join(__dirname,'../sop',m.filename));assert.equal(m.appHash,crypto.createHash('sha256').update(html).digest('hex'));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),m.sha256);assert.equal(b.readUInt32BE(16),m.viewport.width);assert.equal(b.readUInt32BE(20),m.viewport.height);for(const r of Object.values(m.rects))assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=m.viewport.width+1&&r.y+r.height<=m.viewport.height+1);exact[m.filename]=m.sha256;}
 for(const [device,guide] of [['desktop',desktop],['mobile',phone]])assert.deepEqual([...guide.matchAll(/<img src="([^"]+)"/gu)].map(x=>x[1]).filter(n=>!n.startsWith('native-picker-assets/')),Object.keys(exact).filter(n=>n.includes(device)));
 assert.deepEqual(fs.readdirSync(path.join(__dirname,'../sop')).sort(),['index.html','mobile.html','native-picker-assets',...Object.keys(exact)].sort());
 assert.equal((desktop.match(/class="original-figure"/gu)||[]).length,10);assert.equal((phone.match(/class="original-figure"/gu)||[]).length,10);
 assert.equal((sop.match(/class="shot desktop"/gu)||[]).length,19);assert.equal((sop.match(/class="shot mobile"/gu)||[]).length,20);
 assert.match(sop,/送氣／送化作業申請與隔離管理系統 SOP/u);assert.match(sop,/SOP 操作手冊（圖文版）/u);assert.match(sop,/context-11-mobile\.png" alt="狀態卡篩選｜手機操作"/u);assert.match(sop,/不是現場作業或安全判斷指引/u);assert.doesNotMatch(sop,/查看完整原始截圖/u);assert.match(sop,/@media print/u);
 for(const [name,hash] of Object.entries(exact)){const b=fs.readFileSync(path.join(__dirname,'../sop',name));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hash);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');const w=b.readUInt32BE(16),h=b.readUInt32BE(20);if(name.startsWith('context-'))assert.ok((w===1280&&h===900)||(w===390&&h===664),'actual context viewport required');}
});

test('responsive grid spans never introduce implicit phone columns',()=>{assert.equal((html.match(/class="(?:field|kv) span-(?:2|4)"/g)||[]).length,9);assert.doesNotMatch(html,/style="grid-column:\s*span [24];"/);assert.match(html,/@media \(max-width: 760px\) \{\s*\.span-2, \.span-4 \{ grid-column: 1 \/ -1; \}/);assert.match(html,/\.sync-grid \{\s*grid-template-columns: minmax\(0, 1fr\)/);});

test('preserve exact original semantic content with audited minimal exceptions',()=>{
 const guide=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8'),fidelity=require('./original-guide-fidelity.json');
 const nodes=[...guide.matchAll(/<(h1|h2|h3|li|p|td|th|figcaption)(?:\s[^>]*)?>(.*?)<\/\1>/gsu)].map(m=>m[2].replace(/<[^>]+>/gu,'').trim().replace(/\s+/gu,' '));
 const counts=new Map();for(const v of nodes){const h=crypto.createHash('sha256').update(v).digest('hex');counts.set(h,(counts.get(h)||0)+1);}
 assert.equal(fidelity.oldSemanticNodeCount,122);assert.equal(fidelity.retainedSemanticSha256.length,118);assert.equal(fidelity.changedSemantic.length,4);
 const transitions=fidelity.publicDefaultAnnotationLabelTransitions;assert.equal(transitions.length,8);const changed=new Map(transitions.map(x=>[x.originalSha256,x.currentSha256]));assert.equal(changed.size,8);assert(transitions.every(x=>fidelity.retainedSemanticSha256.includes(x.originalSha256)));
 for(const original of fidelity.retainedSemanticSha256){const h=changed.get(original)||original;assert.ok(counts.get(h)>0,'missing exact original semantic node '+h);counts.set(h,counts.get(h)-1);}
 const headings=[...guide.matchAll(/<h2(?: id="[^"]+")?>(.*?)<\/h2>/gu)].map(x=>x[1]);assert.equal(headings.length,11);assert.match(headings.pop(),/^附錄：同步異常/);assert.match(headings[0],/^1\. 快速上手流程/u);assert.match(headings.at(-1),/^10\. 常見問題/u);
});

test('same search input/change must not replace the live row before an action click',()=>{
 const vm=require('node:vm');const start=html.indexOf('      function collectTodayFiltersAndRender() {'),end=html.indexOf('      function getFilteredOrdersFromTodayPage',start);
 const old=`      function collectTodayFiltersAndRender() {
        runtime.todayFilters.search = String(document.getElementById('filter-search').value || '').trim();
        runtime.todayFilters.status = document.getElementById('filter-status').value;
        runtime.todayFilters.date = document.getElementById('filter-date').value;
        runtime.todayFilters.workType = document.getElementById('filter-work-type').value;
        runtime.todayFilters.needIsolation = document.getElementById('filter-need-iso').value;
        renderTodayList();
      }

`;
 function run(source){const fields={'filter-search':{value:'TEST'},'filter-status':{value:'all'},'filter-date':{value:''},'filter-work-type':{value:'all'},'filter-need-iso':{value:'all'}};let n=0;const runtime={todayFilters:{search:'',status:'all',date:'',workType:'all',needIsolation:'all'}},ctx=vm.createContext({runtime,document:{getElementById:k=>fields[k]},renderTodayList:()=>n++});vm.runInContext(source+'collectTodayFiltersAndRender();collectTodayFiltersAndRender();',ctx);const duplicate=n;fields['filter-status'].value='pending';vm.runInContext('collectTodayFiltersAndRender();',ctx);return {duplicate,total:n,status:runtime.todayFilters.status};}
 assert.deepEqual(run(old),{duplicate:2,total:3,status:'pending'});assert.deepEqual(run(html.slice(start,end)),{duplicate:1,total:2,status:'pending'});
});

test('the actual optional sync group describes every marked control and truthful unavailable state',()=>{
 const guide=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8');const appendix=guide.split('id="sop-intent-appendix"')[1]+fs.readFileSync(path.join(__dirname,'../sop/mobile.html'),'utf8').split('id="sop-intent-appendix"')[1];
 for(const x of ['儲存角色與同步設定','立即重掃一次','補送待送事件','測試資料夾權限','清理舊同步紀錄','不是一般同步步驟','尚未綁定','此手機瀏覽器不支援資料夾同步'])assert.ok(appendix.includes(x));
 assert.ok(guide.indexOf('10. 常見問題')<guide.indexOf('id="sop-intent-appendix"'));assert.doesNotMatch(guide,/圖示係現行介面之虛構測試資料/u);
});


// FabHub: app identity and exact icon assets; preserve existing source-only guide provenance.
function fabhubPriorHtml(value,entry){const edits={"index.html":[["\n<!-- FabHub home icon v1 -->\n<link rel=\"manifest\" href=\"./manifest.webmanifest\">\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"./fabhub-icon-180.png\">\n<link rel=\"icon\" type=\"image/png\" sizes=\"192x192\" href=\"./fabhub-icon-192.png\">\n<!-- /FabHub home icon v1 -->\n",""]]}[entry];let s=Buffer.isBuffer(value)?value.toString("utf8"):String(value);if(!edits)throw Error("unknown FabHub entry");for(const [after,before] of [...edits].reverse()){if(s.split(after).length!==2)throw Error("FabHub metadata not exact");s=s.replace(after,before);}return s;}
test("FabHub home screen icons match portal, and app payload stays byte-identical",async()=>{const F=await import("node:fs/promises"),A=await import("node:assert/strict"),C=await import("node:crypto");const sha=x=>C.createHash("sha256").update(x).digest("hex"),root="";const entries={"index.html":"30d2ba75694a9e9630c11dffa18bde2822869d1a366c2d94e9d8a70a40948d10"},spec={"180":{"path":"fabhub-icon-180.png","sha":"95c686f0649caa3808bf4e428f00b41947acc2dd8b08f8557590a451432ced3e","purpose":"any"},"192":{"path":"fabhub-icon-192.png","sha":"f197a5f9f188cddaa01b78715a35d221dab4236ec3d06bbfe5185fe4e28729ec","purpose":"any"},"512":{"path":"fabhub-icon-512.png","sha":"ca5b36915de384685317ba4d33406cff3aebc3659a34681cfdd3a68e58dabdcb","purpose":"any maskable"}},expectedIdentity={"name":"送氣／送化作業申請與隔離管理系統","short_name":"送氣送化","start_url":"./","scope":"./","display":"browser"};const manifest=JSON.parse(await F.readFile(root+"manifest.webmanifest","utf8"));const {icons,...identity}=manifest;A.deepEqual(identity,expectedIdentity);A.deepEqual(icons,[...["192","512"].map(s=>({src:"./"+spec[s].path,sizes:s+"x"+s,type:"image/png",purpose:spec[s].purpose}))]);for(const [size,item] of Object.entries(spec)){const b=await F.readFile(root+item.path);A.equal(sha(b),item.sha);A.equal(b.readUInt32BE(16),Number(size));A.equal(b.readUInt32BE(20),Number(size));}for(const [entry,digest] of Object.entries(entries)){const html=await F.readFile(root+entry,"utf8");A.equal(sha(fabhubPriorHtml(html,entry)),digest);A.equal((html.match(/rel="apple-touch-icon" sizes="180x180" href="\.\/fabhub-icon-180\.png"/g)||[]).length,1);A.equal((html.match(/rel="icon" type="image\/png" sizes="192x192" href="\.\/fabhub-icon-192\.png"/g)||[]).length,1);A.match(html,/rel=["']manifest["']/i);}});

test('recoverable employee and order deletion preserves exact linked history; identities block stale import',()=>{
 const vm=require('node:vm');const m=html.match(/\/\* WORKFLOW_RECYCLE_START \*\/([\s\S]*?)\/\* WORKFLOW_RECYCLE_END \*\//);
 assert.ok(m,'missing reversible record deletion');
 const ctx=vm.createContext({JSON,Date,Math,normalizeEmpId:v=>String(v||'').trim().toUpperCase(),nowIso:()=> '2026-12-29T00:00:00Z',uid:p=>p+'-fixture'});
 vm.runInContext(m[1],ctx);
 const sample={employees:[{emp_id:'E1',name:'test'},{emp_id:'E2'}],work_orders:[{id:'O1',order_no:'W1',applicant_emp_id:'E1',status:'done'},{id:'O2',order_no:'W2'}],work_order_items:[{id:'I1',work_order_id:'O1'}],work_order_detector_points:[{id:'P1',work_order_id:'O1'}],activity_logs:[{id:'L1',work_order_id:'O1'}]};
 const emp=ctx.workflowRecycleMove(sample,'employee','E1');
 assert.equal(emp.employees.length,1);assert.equal(emp.work_orders[0].applicant_emp_id,'E1');
 assert.equal(ctx.workflowRecycleBlocked(emp,'employee','E1'),true);
 const moved=ctx.workflowRecycleMove(emp,'order','O1');
 assert.equal(moved.work_orders.length,1);assert.equal(moved.activity_logs.length,0);
 const restored=ctx.workflowRecycleRestore(moved,moved.recycle_entries.find(x=>x.kind==='order').id);
 for(const k of ['work_order_items','work_order_detector_points','activity_logs'])assert.equal(JSON.stringify(restored[k]),JSON.stringify(sample[k]));
 assert.equal(restored.work_orders.find(x=>x.id==='O1').status,'done');
 const purged=ctx.workflowRecyclePurge(restored,restored.recycle_entries[0].id);
 assert.equal(purged.recycle_entries.length,0);assert.equal(ctx.workflowRecycleBlocked(purged,'employee','E1'),true);
 assert.equal(JSON.stringify(purged).includes('"name":"test"'),false);
 assert.throws(()=>ctx.workflowRecycleMergeBackup(sample,purged),/已刪除/);
 assert.ok(html.includes('id="workflow-recycle-list"'));
});

test('each actual SOP image gives numbered red action and adjacent next step; real native inputs and confirmation',()=>{
 const read=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8')+fs.readFileSync(path.join(__dirname,'../sop/mobile.html'),'utf8');
 const figures=[...read.matchAll(/<figure class="shot (?:desktop|mobile)">([\s\S]*?)<\/figure>/gu)];assert.equal(figures.length,39);
 for(const [,body] of figures){assert.doesNotMatch(body,/class="shot-instruction"/u);assert.match(body,/class="local-red-action"[^>]*>1 [^<]+</u);assert.match(body,/class="shot-visual"/u);assert.match(body,/class="shot-next">[^<]+</u);assert.match(body,/class="shot-number"/u);}
 const native=require('../sop/native-picker-assets/receipt.json');
 assert.equal(native.appSHA,crypto.createHash('sha256').update(html).digest('hex'));assert.ok(native.publicPresetOnly&&native.isolatedHome&&native.noPrivateFiles&&native.actualNoPeopleAndOrders&&native.actualEmployeeTemplateSelected&&native.actualZeroEmployeeImport&&native.actualBackupRestored&&native.actualConfirmed);
 assert.equal(native.captures.length,5);
 for(const c of native.captures){const b=fs.readFileSync(path.join(__dirname,'../sop/native-picker-assets',c.name));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),c.sha256);assert.equal(b.readUInt32BE(16),1440);assert.equal(b.readUInt32BE(20),1000);assert.ok(read.includes('native-picker-assets/'+c.name));}
 assert.equal((read.match(/class="native-picker-capture"/gu)||[]).length,5);
 assert.doesNotMatch(read,/class="recycle-action"/u);assert.equal((read.match(/class="local-red-action"/gu)||[]).length,50);
});
