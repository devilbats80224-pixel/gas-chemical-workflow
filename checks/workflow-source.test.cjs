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
 const sop=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8'),exact={"context-10-desktop.png":"b70322f4ea71accbc556333c28e7166c2cec4faebeeb2dabbcbd0e151cea9816","context-10-mobile.png":"013965500633bc1b70ecd5eff532997e9fcdc71779fcd795f48d9d66ac4f12b6","context-11-desktop.png":"1468c7e302fb3b82b1deaf7646f607a3cb7668338054e0ffee81c18564ad8a73","context-11-mobile.png":"951db4562b083c9fadc505e6e53344b26179c6858e7e6ed6d7a67d5c6cb5b1d7","context-12-desktop.png":"f28dfaf1fea7d29bf6ded8b06904d2bd7e82b7bf0b9f6f68a632a7e69325bd26","context-12-mobile.png":"dea375766aa4b4022a9914f7333587d204e01f7490034bd51fe3cd9630041049","context-23-desktop.png":"333aa010717a1042e7023323116a839d090913b29b1d04611b5af1a0b50eae32","context-23-mobile.png":"9b7b4f8088b1f4a4500b5ef83b442969a5f11da425cbdc9ee5cd9d6fea43809d","context-31-desktop.png":"16242e81bdd069cd5db7f8244b626e3d6c7c0d0c1b0e1370cab4390d691c0b6e","context-31-mobile.png":"3441ade9be1d22ed6dfbf4ac4b801b39bd79b906de1933e34f1a91c779fc900b","context-13-desktop.png":"159c19ff3c4dc04bad60d28452b82d1878f48f0d1849f0fc580acb7a57311f54","context-13-mobile.png":"dbe678538b1916a71b4703dfe15b1c42f9967c416b52ebd12dd750abe793c820","context-14-desktop.png":"ddfb387374b66a97686019a81b03c0e235e5a144ce7a8c952fe1f3d3b3d20b68","context-14-mobile.png":"1bf35958768f4884fc1cb6c195bc14a9f0394520a67b83877ab8d0838c363797","context-32-mobile.png":"71a735dd694d332adc8ca08c39be8ca248deb89c6ebe8cfe820c3adcbd4a04e3","context-15-desktop.png":"93cd22a3307bc7aea067af25bf806f174b417d6dd52d4ff88be351ed045a31d9","context-15-mobile.png":"416d8fa00a8821a473070274364a102f3f437342c9b4f4ca37b2a957f89b6e2c","context-24-desktop.png":"e831219d5de10f016758c194f7b0cba1821356c8c657dcfbb53672dfe776f743","context-24-mobile.png":"7a454af4b07a15debbd1ea12533cbfa094ea253a4cbc60d767155d10bc545ae6","context-25-desktop.png":"508f2d526e3dc85cd5e1be436c33d9a013ab4fc0782b92e5754c1e1cae8023bc","context-25-mobile.png":"e579ea7046568b281c5588c0ab2aec54961d9aa2ba817c4c7e10a6999bc792a5","context-26-desktop.png":"d6eae1e97ad912f03c037b63864b70265177b311baa5b13a15beb86fe824eaa6","context-26-mobile.png":"afc7fae02e40598d7590468a27daf67cbdf3d61da1a4aa9e02272ef119ab5316","context-16-desktop.png":"3539acd4d2c41898a6751efefc373a6d65ce63bc9c7a50207c294700d4aecb73","context-16-mobile.png":"a71ba1fc6e24283e2268caac87334fbcb9bdc9522b485f95b3310b77e3d0245d","context-27-desktop.png":"a5a4de82fac81da1a10e9c52c097d8f542f37a4a7d36c3328e1f313a9b939248","context-27-mobile.png":"85896b9fff3e0b9b9741458675e67fff7ad63309a8b02ad7174b593a28a54d21","context-28-desktop.png":"392df37b6262eff61f60d5801ca349576ad2c121cdd34a7e3ea6718b6a2f8bfc","context-28-mobile.png":"890c1ccbcf3e3a748acf7eb9d4d8dbd06b003f496a5a4c9d229d9892f5764047","context-30-desktop.png":"c0a5e69e600607e9ed8e986b75f408490de31e8325ddce27493cbe8a160a8688","context-30-mobile.png":"8674e9e89248f17679a27830b7417a8657a8ed47873c8c4080f98e055f63cf21","context-29-desktop.png":"46adbdbbd770d938d21d6095c0db4bf553ca7656a6d6996cd46adf74e3e20113","context-29-mobile.png":"5b67b7e33c8e6848fd0127d9dab25e205678da65eeb0d9584108622f5d676206","context-20-desktop.png":"553328eb81e6bf568446c0742b3679b75377dc792be85aa65b855aeb049e5109","context-20-mobile.png":"564a63881e688860fe64e2fa6d0247d76d20d35c76320da90f70d70267a064de","context-02-desktop.png":"2d1bd67fe8516363e4b79c89d2193fa5c2a6236c882e6538354e7681108fc7b7","context-02-mobile.png":"7f9c18ae14de2372fb40e19a28528f67ddcac78389313390fc287007cc0cd476","context-03-mobile.png":"a84e708181a215e064d16c72c964071efce4d2836e389c07784a5f8979524a28","context-04-desktop.png":"35b0460748330a3b1daa7ce91464dfd491a56f78daf5c67d7e23983408bcf05a","context-04-mobile.png":"37705164f88e5f3863494734264126c36b83b5a5c62d1c4fc27d1722b29059a7","context-22-desktop.png":"da8f28feabfa6d0f8cd386d05e8ee69830d5935ae1872b265c162c21c569c56c","context-22-mobile.png":"4c64c0ea41f3fdf719e4121d6af7cf0f14fd158a1bacbca718babc20e5cd42a7","context-07-desktop.png":"1e0ab0e2cb85f03ecea6d979234b459ccdd78520a3e3a9dfa85757360a4d5b93","context-07-mobile.png":"0333f8c3a48c290dec23079edbfcb1ab6b7c3749dd510c4b37f4a3edc47d0f94","context-08-desktop.png":"1c870b4f8e63b5997fb1757aaabcac6c84c53f4724965d6276588c1d68061009","context-08-mobile.png":"b26184e5cfb29a6e3a42593551504b2dc7b960dcffb5a00dade4ad2933d74113","context-09-desktop.png":"f4f0c32244ea5fcdac5bc5c818417a29cf2a9d2c0927b860dc549f91c3fb9cf2","context-09-mobile.png":"417edf12ba57558abd9d7d21e5f34a7925ea1d37f096b3e3813b64adbd01cf5a","context-19-desktop.png":"13fa4ca4661296a8e1c252486d7f4be4b71990644c0daff8d2e41e64bd4ab6b7","context-19-mobile.png":"7ab8759ec04f7f88055a06a4dbd850fb612862e4bc76601324e788a9014373f9","context-21-desktop.png":"d6fcf2d8ba404c6154f67bffb4cca1e4a63ff9a485240daa3f903cac77f0ff76","context-21-mobile.png":"44fa7b4d059079c55a7f8c751936763e5435647061365e8029d9b55434ca31e9"};
 const repair=require('./contextual-annotation-repair-receipt.json');assert.equal(repair.sourceCommit,'d6d5ff248b84a825a51f255f736d9419fb1abc03');assert.equal(repair.captureRun,52126288565);assert.equal(repair.syntheticOnly,true);assert.match(repair.artifactDigest,/^sha256:[a-f0-9]{64}$/);
 assert.deepEqual(Object.assign({},repair.retainedPriorExactImages,repair.newExactImages),exact);
 assert.match(sop,/此瀏覽器不支援同步資料夾，改用支援的電腦瀏覽器/u);
 assert.deepEqual([...sop.matchAll(/<img src="([^"]+)"/gu)].map(x=>x[1]),Object.keys(exact));
 assert.deepEqual(fs.readdirSync(path.join(__dirname,'../sop')).sort(),['index.html',...Object.keys(exact)].sort());
 assert.equal((sop.match(/class="original-figure"/gu)||[]).length,10);
 assert.equal((sop.match(/class="shot desktop"/gu)||[]).length,25);assert.equal((sop.match(/class="shot mobile"/gu)||[]).length,27);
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
