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
 assert.equal(crypto.createHash('sha256').update(before).digest('hex'),'1dd6527608f8f462ce2b39f118559bfd148f809f67ec1f4ef38fa113857f0afd');
 assert.match(html,/var STORAGE_KEY = 'gas_chemical_workflow_offline_v1'/u);assert.match(html,/var IDB_DB_NAME = 'gas_chemical_workflow_offline_db'/u);
 assert.match(html,/function createEmptyState\(\)[\s\S]*?employees: \[\],[\s\S]*?work_orders: \[\]/u);const init=html.slice(html.indexOf('      async function init() {'),html.indexOf('      function createEmptyState() {'));assert.doesNotMatch(init,/insertDemoData/u);assert.match(init,/needsInitialSave = runtime.persistence.createdEmptyState/u);
 const demo=html.slice(html.indexOf('      function insertDemoData('),html.indexOf('      function bindGlobalEvents()'));assert.match(demo,/emp_id: 'TEST-EMPLOYEE'/u);assert.doesNotMatch(demo,/work_orders\.push|work_order_items\.push|work_order_detector_points\.push/u);
 assert.doesNotMatch(html,/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:ghp_|sk-|AKIA)[A-Za-z0-9_-]{18,}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/u);
});
test('original manual title, figure order, exact actual assets, and responsive print layouts',()=>{
 const sop=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8'),exact={"context-10-desktop.png":"b70322f4ea71accbc556333c28e7166c2cec4faebeeb2dabbcbd0e151cea9816","context-10-mobile.png":"013965500633bc1b70ecd5eff532997e9fcdc71779fcd795f48d9d66ac4f12b6","context-11-desktop.png":"1468c7e302fb3b82b1deaf7646f607a3cb7668338054e0ffee81c18564ad8a73","context-11-mobile.png":"951db4562b083c9fadc505e6e53344b26179c6858e7e6ed6d7a67d5c6cb5b1d7","original-new-order-desktop.png":"df5a7a53f382c0a7c3e2e8396e6442c8f0d4136f360d8994211cd4dde2548ffa","context-12-mobile.png":"1c1de3a86c44f9d50f9fddb4821a4b70870c16f1fa24377682623bd96278283d","context-23-mobile.png":"6e9e877774f5b8a2eb45213110d27edf1f60458f53960954fbf53669da71f2e2","context-13-mobile.png":"4d0d6654da50c4477d840f9d5616b088d5ad4a071c16547165d8f0377b295829","context-14-desktop.png":"ddfb387374b66a97686019a81b03c0e235e5a144ce7a8c952fe1f3d3b3d20b68","context-14-mobile.png":"1bf35958768f4884fc1cb6c195bc14a9f0394520a67b83877ab8d0838c363797","context-15-desktop.png":"93cd22a3307bc7aea067af25bf806f174b417d6dd52d4ff88be351ed045a31d9","context-15-mobile.png":"95bc108b7add7a1fad97e7d45d14db6b5b28c325aec695bca3e9aa764232de2d","context-24-desktop.png":"e831219d5de10f016758c194f7b0cba1821356c8c657dcfbb53672dfe776f743","context-24-mobile.png":"e40d0d4188af00b1e00cb0cc4b45b294f4de5421168a003d465bfd71f23b1117","context-25-desktop.png":"508f2d526e3dc85cd5e1be436c33d9a013ab4fc0782b92e5754c1e1cae8023bc","context-25-mobile.png":"e579ea7046568b281c5588c0ab2aec54961d9aa2ba817c4c7e10a6999bc792a5","context-26-desktop.png":"d6eae1e97ad912f03c037b63864b70265177b311baa5b13a15beb86fe824eaa6","context-26-mobile.png":"afc7fae02e40598d7590468a27daf67cbdf3d61da1a4aa9e02272ef119ab5316","context-16-desktop.png":"3539acd4d2c41898a6751efefc373a6d65ce63bc9c7a50207c294700d4aecb73","context-16-mobile.png":"a71ba1fc6e24283e2268caac87334fbcb9bdc9522b485f95b3310b77e3d0245d","context-27-desktop.png":"a98a82cb57cd6080b3802f41965f21e9527eccba35e2d5deb5d493472bc44873","context-27-mobile.png":"4e49ced1bbd868b724790e5850df28302786857716f86899d76ea3824b19202b","context-28-desktop.png":"064b592c3f2573089b18354402ad2a8d4c1f73777c41ad6df71de170e0042254","context-28-mobile.png":"1ac655e7144dd2777a028e455c4d9a8443095f5bf7efb031fb8a671b947cf4c7","context-30-desktop.png":"55d99ba5c704b296536c112ab865ac80c00b572aa44a108d32464f0a3d7c6cd4","context-30-mobile.png":"eebe8cb7f09b2c3d3a030c83215a71c71aa30bf1356ba0782207d83fa2bc0df3","context-29-desktop.png":"e407df9e7a7f70c1d2ed22a2788a790fb07325b0abbc83c329292819359f6aaf","context-29-mobile.png":"ac9eb2a33a949b7b0ecce222514cac2de9545ce92da03e4e8fe0e2b9690a9bc9","context-20-desktop.png":"553328eb81e6bf568446c0742b3679b75377dc792be85aa65b855aeb049e5109","context-20-mobile.png":"564a63881e688860fe64e2fa6d0247d76d20d35c76320da90f70d70267a064de","original-admin-overview-mid-desktop.png":"c36fb938060f8b4c025fbf1a516ef848cc3798b36e7e7257dbbc6af22041a41c","context-02-mobile.png":"2ca7be98abe3964b41212203cedeea52ec76beef8f9019452b3ef07e5e19753f","context-04-mobile.png":"1b209d85e57701ab5921ddb932a3bdb0b0525a29cac93d7f4c008a614b72d6fc","context-22-mobile.png":"dc19c6dfe59e17bd999eee933c63e98e623a2baa14e233b6fff285c7cdc54eed","context-07-desktop.png":"1e0ab0e2cb85f03ecea6d979234b459ccdd78520a3e3a9dfa85757360a4d5b93","context-07-mobile.png":"0333f8c3a48c290dec23079edbfcb1ab6b7c3749dd510c4b37f4a3edc47d0f94","context-08-desktop.png":"1c870b4f8e63b5997fb1757aaabcac6c84c53f4724965d6276588c1d68061009","context-08-mobile.png":"b26184e5cfb29a6e3a42593551504b2dc7b960dcffb5a00dade4ad2933d74113","context-09-desktop.png":"f4f0c32244ea5fcdac5bc5c818417a29cf2a9d2c0927b860dc549f91c3fb9cf2","context-09-mobile.png":"417edf12ba57558abd9d7d21e5f34a7925ea1d37f096b3e3813b64adbd01cf5a","context-19-desktop.png":"13fa4ca4661296a8e1c252486d7f4be4b71990644c0daff8d2e41e64bd4ab6b7","context-19-mobile.png":"7ab8759ec04f7f88055a06a4dbd850fb612862e4bc76601324e788a9014373f9","context-21-desktop.png":"d6fcf2d8ba404c6154f67bffb4cca1e4a63ff9a485240daa3f903cac77f0ff76","context-21-mobile.png":"44fa7b4d059079c55a7f8c751936763e5435647061365e8029d9b55434ca31e9"};
 assert.deepEqual([...sop.matchAll(/<img src="([^"]+)"/gu)].map(x=>x[1]),Object.keys(exact));
 assert.deepEqual(fs.readdirSync(path.join(__dirname,'../sop')).sort(),['index.html',...Object.keys(exact)].sort());
 assert.equal((sop.match(/class="original-figure"/gu)||[]).length,10);
 assert.equal((sop.match(/class="shot desktop"/gu)||[]).length,20);assert.equal((sop.match(/class="shot mobile"/gu)||[]).length,24);
 assert.match(sop,/送氣／送化作業申請與隔離管理系統 SOP/u);assert.match(sop,/SOP 操作手冊（圖文版）/u);assert.match(sop,/context-11-mobile\.png" alt="狀態卡篩選｜手機操作"/u);assert.match(sop,/不是現場作業或安全判斷指引/u);assert.doesNotMatch(sop,/查看完整原始截圖/u);assert.match(sop,/@media print/u);
 for(const [name,hash] of Object.entries(exact)){const b=fs.readFileSync(path.join(__dirname,'../sop',name));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hash);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');const w=b.readUInt32BE(16),h=b.readUInt32BE(20);if(name.startsWith('context-'))assert.ok((w===1280&&h===900)||(w===390&&h===664),'actual context viewport required');}
});

test('responsive grid spans never introduce implicit phone columns',()=>{assert.equal((html.match(/class="(?:field|kv) span-(?:2|4)"/g)||[]).length,9);assert.doesNotMatch(html,/style="grid-column:\s*span [24];"/);assert.match(html,/@media \(max-width: 760px\) \{\s*\.span-2, \.span-4 \{ grid-column: 1 \/ -1; \}/);assert.match(html,/\.sync-grid \{\s*grid-template-columns: minmax\(0, 1fr\)/);});

test('preserve exact original semantic content with audited minimal exceptions',()=>{
 const guide=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8'),fidelity=require('./original-guide-fidelity.json');
 const nodes=[...guide.matchAll(/<(h1|h2|h3|li|p|td|th|figcaption)(?:\s[^>]*)?>(.*?)<\/\1>/gsu)].map(m=>m[2].replace(/<[^>]+>/gu,'').trim().replace(/\s+/gu,' '));
 const counts=new Map();for(const v of nodes){const h=crypto.createHash('sha256').update(v).digest('hex');counts.set(h,(counts.get(h)||0)+1);}
 assert.equal(fidelity.oldSemanticNodeCount,122);assert.equal(fidelity.retainedSemanticSha256.length,118);assert.equal(fidelity.changedSemantic.length,4);
 for(const h of fidelity.retainedSemanticSha256){assert.ok(counts.get(h)>0,'missing exact original semantic node '+h);counts.set(h,counts.get(h)-1);}
 const headings=[...guide.matchAll(/<h2>(.*?)<\/h2>/gu)].map(x=>x[1]);assert.equal(headings.length,10);assert.match(headings[0],/^1\. 快速上手流程/u);assert.match(headings.at(-1),/^10\. 常見問題/u);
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
