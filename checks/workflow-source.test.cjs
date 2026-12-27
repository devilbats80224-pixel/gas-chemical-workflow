const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
test('exact independent clean app preserves storage, no automatic demo or embedded records',()=>{
 assert.equal(crypto.createHash('sha256').update(html).digest('hex'),'3d3474eff6f81419f5cefb9f02925b8606304da5d5a34098ad1b9acc3a82d3bb');
 assert.match(html,/var STORAGE_KEY = 'gas_chemical_workflow_offline_v1'/u);assert.match(html,/var IDB_DB_NAME = 'gas_chemical_workflow_offline_db'/u);
 assert.match(html,/function createEmptyState\(\)[\s\S]*?employees: \[\],[\s\S]*?work_orders: \[\]/u);const init=html.slice(html.indexOf('      async function init() {'),html.indexOf('      function createEmptyState() {'));assert.doesNotMatch(init,/insertDemoData/u);assert.match(init,/needsInitialSave = runtime.persistence.createdEmptyState/u);
 const demo=html.slice(html.indexOf('      function insertDemoData('),html.indexOf('      function bindGlobalEvents()'));assert.match(demo,/emp_id: 'TEST-EMPLOYEE'/u);assert.doesNotMatch(demo,/work_orders\.push|work_order_items\.push|work_order_detector_points\.push/u);
 assert.doesNotMatch(html,/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:ghp_|sk-|AKIA)[A-Za-z0-9_-]{18,}|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/u);
});
