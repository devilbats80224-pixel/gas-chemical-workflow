const assert=require('node:assert/strict'),fs=require('node:fs'),http=require('node:http'),path=require('node:path'),crypto=require('node:crypto');
const {chromium,webkit,devices}=require('playwright');
const {exactIconRoute}=require('./fabhub-icon-route.cjs');
const bytes=fs.readFileSync(path.join(__dirname,'../index.html')),storageKey='gas_chemical_workflow_offline_v1';
const server=http.createServer((req,res)=>{if(req.url!=='/'){res.writeHead(404);return res.end();}res.setHeader('Content-Type','text/html;charset=utf-8');res.end(bytes);});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port+'/';
try{for(const device of ['desktop','mobile']){const browser=await (device==='mobile'?webkit:chromium).launch();try{
const c=await browser.newContext(device==='mobile'?{...devices['iPhone 13']}:{viewport:{width:1100,height:900}});
await c.route('**/*',r=>r.request().url()===base?r.continue():(exactIconRoute(r,base)??r.abort()));
const p=await c.newPage();let cancel=false;
p.on('dialog',async d=>{if(cancel&&d.type()==='prompt')return d.dismiss();if(d.type()==='prompt')return d.accept('RECYCLE-TEST');await d.accept()});
await p.goto(base);await p.locator('[data-page="admin"]').click();
for(const [field,value] of Object.entries({'emp-id':'RECYCLE-TEST','name':'虛構測試人員','dept':'測試部門','phone':'0000000000'}))await p.locator('#employee-form-'+field).fill(value);
await p.locator('#btn-employee-add').click();await p.locator('[data-emp-act="delete"][data-emp-id="RECYCLE-TEST"]').waitFor();
assert.equal(await p.locator('[data-emp-act="delete"][data-emp-id="RECYCLE-TEST"]').innerText(),'刪除(需管理)');
await p.locator('#management-mode-switch').check();await p.locator('[data-emp-act="delete"][data-emp-id="RECYCLE-TEST"]').click();
await p.locator('#workflow-recycle-panel summary').click();const panel=p.locator('#workflow-recycle-list');
await panel.getByText('RECYCLE-TEST',{exact:false}).waitFor();
const capture=process.env.RECYCLE_CAPTURE_DIR;if(capture){fs.mkdirSync(capture,{recursive:true});await panel.scrollIntoViewIfNeeded();const filename='recycle-'+device+'.png';const rects={restore:await panel.locator('[data-recycle-action="restore"]').boundingBox(),purge:await panel.locator('[data-recycle-action="purge"]').boundingBox()};const png=await p.screenshot({path:path.join(capture,filename),scale:'css'});const viewport=p.viewportSize();for(const r of Object.values(rects))assert.ok(r.x>=0&&r.y>=0&&r.x+r.width<=viewport.width+1&&r.y+r.height<=viewport.height+1);fs.writeFileSync(path.join(capture,'recycle-'+device+'.json'),JSON.stringify({filename,device,viewport,rects,sha256:crypto.createHash('sha256').update(png).digest('hex'),appHash:crypto.createHash('sha256').update(bytes).digest('hex')},null,2));}
await p.reload();await p.locator('[data-page="admin"]').click();await p.locator('#workflow-recycle-panel summary').click();await panel.locator('[data-recycle-action="restore"]').click();
await p.locator('[data-emp-act="delete"][data-emp-id="RECYCLE-TEST"]').waitFor();await p.locator('[data-emp-act="delete"][data-emp-id="RECYCLE-TEST"]').click();await panel.locator('[data-recycle-action="purge"]').waitFor();
cancel=true;await panel.locator('[data-recycle-action="purge"]').click();assert.equal(await panel.locator('[data-recycle-action="purge"]').count(),1);
cancel=false;await panel.locator('[data-recycle-action="purge"]').click();await panel.getByText('目前沒有回收資料。').waitFor();
await p.reload();await p.locator('[data-page="admin"]').click();await p.locator('#workflow-recycle-panel summary').click();await panel.getByText('目前沒有回收資料。').waitFor();
assert.equal(await p.locator('[data-emp-act="delete"][data-emp-id="RECYCLE-TEST"]').count(),0);console.log(device+' synthetic employee recycle / restore / cancel purge / confirmed purge / reload passed');await c.close();
}finally{await browser.close();}}}finally{server.closeAllConnections();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
