const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
test('exact independent clean app preserves storage, no automatic demo or embedded records',()=>{
 assert.equal(crypto.createHash('sha256').update(html).digest('hex'),'3d3474eff6f81419f5cefb9f02925b8606304da5d5a34098ad1b9acc3a82d3bb');
 assert.match(html,/var STORAGE_KEY = 'gas_chemical_workflow_offline_v1'/u);assert.match(html,/var IDB_DB_NAME = 'gas_chemical_workflow_offline_db'/u);
 assert.match(html,/function createEmptyState\(\)[\s\S]*?employees: \[\],[\s\S]*?work_orders: \[\]/u);const init=html.slice(html.indexOf('      async function init() {'),html.indexOf('      function createEmptyState() {'));assert.doesNotMatch(init,/insertDemoData/u);assert.match(init,/needsInitialSave = runtime.persistence.createdEmptyState/u);
 const demo=html.slice(html.indexOf('      function insertDemoData('),html.indexOf('      function bindGlobalEvents()'));assert.match(demo,/emp_id: 'TEST-EMPLOYEE'/u);assert.doesNotMatch(demo,/work_orders\.push|work_order_items\.push|work_order_detector_points\.push/u);
 assert.doesNotMatch(html,/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:ghp_|sk-|AKIA)[A-Za-z0-9_-]{18,}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/u);
});
test('illustrated guide is software-only and uses exact synthetic screenshots',()=>{
 const sop=fs.readFileSync(path.join(__dirname,'../sop/index.html'),'utf8');
 assert.match(sop,/不是任何送氣、送化、隔離、檢測或現場作業程序/u);
 assert.match(sop,/沒有現場工單/u);assert.match(sop,/並非實體 iPhone Safari/u);
 const expected={'employee-form.png':'749131eacb109a7b4666895f21cf7036bda0151da94d131cf6416529ea3733e2','employee-readback.png':'c2557d45dea6a38b07539d16b57f1a5d3b19442474eb450ae0e8cd76b0b0a284'};
 assert.deepEqual([...sop.matchAll(/<img src="([^"]+)"/gu)].map(x=>x[1]),Object.keys(expected));
 for(const [name,hash] of Object.entries(expected)){const b=fs.readFileSync(path.join(__dirname,'../sop',name));assert.equal(crypto.createHash('sha256').update(b).digest('hex'),hash);assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');}
});
