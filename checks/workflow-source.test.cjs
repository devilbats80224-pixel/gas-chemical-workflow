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
test('software-only chronological paired SOP uses exact hosted marked images and no old duplicates',()=>{
 const sop=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8'),exact={"step-01-desktop.png":"5085391eff86a7a48a5b284d3ab0543df66d5456aa094d6169fc19aee8f546b2","step-01-mobile.png":"9f5a64a5f2e525d4c5c1c0ab5d178daabdd7d98a56893286207b348ae5cc2dd2","step-02-desktop.png":"3c07e296d33ad6b6c868a16a68d780f971535da92ac690cb5c36993e8b11f911","step-02-mobile.png":"149492024c7d5affdbe5f2ba63536a69cec8b46def4c8b16c5c7929317c64595","step-03-desktop.png":"ad9d0c08d36cbd8d2a6b86201edbf93d9f5afd4da6763bc5c94bec474463987f","step-03-mobile.png":"a5b3c59b96881544c44f714e4b9db435b17613b4fe2e0a43b9e343305437fdb7","step-04-desktop.png":"ba2d932cea0771ac3bce2deb28ad86f844eb5645fa558ca01f3477501feef9db","step-04-mobile.png":"14c1b2046af1d81c211267b3321310eb2a26d0b01ed448842acd8f990c4d2324","step-05-desktop.png":"daf7a2ec9c85c85823b2feb5c5afd0997f8fea3ca872c0ef7f0c36b638611e57","step-05-mobile.png":"5e4fd2571d7b677e570bc2fe8dd83f657852f782ffa791e2bacb42b5858848b5","step-06-desktop.png":"61591e83c61733d28165dc260c096f0886ee021962887894fd9a6a946b57fd7e","step-06-mobile.png":"a152b6a2c5b72ff4b65ebfa428d479ff2abbe5d25414f19ee2d7ce4153101f73","step-07-desktop.png":"f1ab3054ba8401ff3ddb0a58bd44d8df8098e2017921a25798af08933898ee6e","step-07-mobile.png":"802f0d525c4ac5326f6653c6062a56a488b84847bd8e26b8b60694e8b019e700","step-08-desktop.png":"a5730247bc37c74b1add5464a387300fe40ed3073aac96ac936aeb0cb23f6bae","step-08-mobile.png":"1e23cf65f15ecb63f4cd24e79bf3690bb083bd62104d79a7bd96b9fc85fc2711","step-09-desktop.png":"ca9e275998a69b504ba6e00878258f8cc1bb63b84fc5aa46697edf361306eef8","step-09-mobile.png":"807e91c12d03a6d23ca9410ce59b4b368a2e60662b4d03f81d6845fa851c3fb2"};
 Object.assign(exact,{"step-10-desktop.png":"2be09794e7bd9be94d8c8be6edbe350d59b475e559be09f3c1dc79eedcfa6347","step-10-mobile.png":"8d38eedf74d38e7e1a282769005a78e23feb04d16a5253796c78d4bf7d78754a","step-11-desktop.png":"426d5d6e7cfc7df0a1b5592447ac7dbe6c2c6331f01f620ffa4ebc8dfa01b4f6","step-11-mobile.png":"0675c6c977d3c9ea9fc81b95d0420a748a37bf91d8686a3996c053debf6c76f4","step-12-desktop.png":"43ab52ac8fc2dd31fff75850fcaf23094d321c01109eff7bc82e984a8cd11fa9","step-12-mobile.png":"3b3babc4c40d52918763087a4515b791705e64b67ea0014640cde13c3953df2b","step-13-desktop.png":"1a83da28e5de7e6fa3990ee452415817324d7f89be26257e50b0cea1a3dc49ac","step-13-mobile.png":"174c5e15495e63ce7b8ccc30af23e8989e6a3b7d58e92b39815345cdc674cc41","step-14-desktop.png":"5a51a63864292f58212019876b4deb304998355fc41416505a8fd9e0846adb78","step-14-mobile.png":"dddda5262b4bf5e0dbf75fd9298f568a3787b604fcf2814b6012043db49b076e","step-15-desktop.png":"b588231aaa99c5f912fdf3fed90c15645f35322fbcea68970219925ae84153ca","step-15-mobile.png":"f8ca41e9ee8b5c644fb158fa9d24fef7b1b9dcb5b04d1b08601e44f8f9ffdf50","step-16-desktop.png":"9f2d59167a3c649e1de2650ef2dcaebd3b42b96f0f13668a52cb56177b18cbc2","step-16-mobile.png":"2bf6e86da617b8d0c8577ac1fecf6bedecf2783b2b614e4200c5dd29ee89cbf5","step-17-desktop.png":"7d575d4283ff94273431ad8ceb44c110c677830e24629d4e2acf197cccf68830","step-17-mobile.png":"0d72f916c7b8b43fc05d5d94a119c8cbfaa35ba59b75a93c19fbfa8ed97652bd","step-18-desktop.png":"724ac8b0d41664367fa216b97806f6f96ab179e3bd0e2fd3170aef5217c6dc1e","step-18-mobile.png":"e73dc30ce54779f60f0624c9a5d340b6520972cf61217b84f16c6501e6e71d00","step-19-desktop.png":"0ce49ff30dc04da0abb9ca557f3e651a47c9cac21964aaba47c3c89f0cc9ce30","step-19-mobile.png":"43a6c20b7f412d6298c1262e1ea10bc98e7f91cd07c4de33573193e2a1d31aca","step-20-desktop.png":"2588dfe7c4bb654944c955faa17262045f8cfdce22b563c9d6e49cf57c536313","step-20-mobile.png":"ec1819daa03ef085a9f2ac91690752be4c6a0eacef72995dc4a38076e4119ead","step-21-desktop.png":"52e2d978a1cc7475cae2063f34cb65cd1e582b8492b6180c7ae811030aa41b08","step-21-mobile.png":"47734ba00cbdc13ad9e66d83a0c53aef29dcde471819d454ebd30eebd6ddcffc","step-22-desktop.png":"8ab5789a7674de2366457b95e23036f163698c0d5908532a44d7109ccbda3e61","step-22-mobile.png":"ab15824421bb0d3a57960dd3c373fdd0b5f0b3e5e7d61bebc2933858150b6da0"});
 assert.deepEqual([...sop.matchAll(/<img src="([^"]+)"/gu)].map(x=>x[1]),[10,11,5,12,13,6,14,18,15,16,17,19,1,2,3,4,20,21,22,7,8,9].flatMap(n=>['desktop','mobile'].map(d=>'step-'+String(n).padStart(2,'0')+'-'+d+'.png')));
 assert.equal((sop.match(/電腦操作<\/figcaption>/gu)||[]).length,22);
 assert.equal((sop.match(/手機操作<\/figcaption>/gu)||[]).length,22);
 assert.match(sop,/不是送氣、送化、隔離、檢測或任何現場作業程序/u);assert.match(sop,/未建立任何正式工單/u);assert.match(sop,/不是實體 iPhone Safari/u);assert.match(sop,/不是合併/u);assert.match(sop,/紅框/u);
 assert.deepEqual(fs.readdirSync(path.join(__dirname,'../sop')).sort(),['index.html',...Object.keys(exact)]);
 for(const [name,hash] of Object.entries(exact)){const b=fs.readFileSync(path.join(__dirname,'../sop',name));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hash);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');const w=b.readUInt32BE(16),h=b.readUInt32BE(20);assert(w>=320&&w<=440&&h>=200&&h<=300,'actual control-context crop required');}
});

test('responsive grid spans never introduce implicit phone columns',()=>{assert.equal((html.match(/class="(?:field|kv) span-(?:2|4)"/g)||[]).length,9);assert.doesNotMatch(html,/style="grid-column:\s*span [24];"/);assert.match(html,/@media \(max-width: 760px\) \{\s*\.span-2, \.span-4 \{ grid-column: 1 \/ -1; \}/);assert.match(html,/\.sync-grid \{\s*grid-template-columns: minmax\(0, 1fr\)/);});

test('old coherent workflow precedes administrative details, not a toolbar catalogue',()=>{
 const guide=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8');
 const ids=[...guide.matchAll(/<section id="([^"]+)">/gu)].map(m=>m[1]);
 assert.deepEqual(ids,['overview','dashboard','step-05','step-06','correction','supplement','exports','step-01','step-02','step-03','step-04','roles','step-07','step-08','step-09','faq']);
 for(const detail of ['同一筆資料的覆蓋修改，不是新增','沒有多出重複單','完整查詢結果 XLSX','完整 JSON','同步資料夾用於交換既有紀錄事件','不等於現場作業授權'])assert.ok(guide.includes(detail),detail);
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
