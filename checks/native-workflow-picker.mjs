// Genuine isolated OS file selection, with no interception of filechooser.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createHash} from 'node:crypto';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {spawnSync} from 'node:child_process';
import {chromium} from 'playwright';
const [home,out]=process.argv.slice(2);assert.ok(home&&out);
const downloads=join(home,'Downloads');await mkdir(downloads,{recursive:true});await mkdir(out,{recursive:true});
const app=await readFile(new URL('../index.html',import.meta.url)),sha=b=>createHash('sha256').update(b).digest('hex');
const record={schema:'gas-chemical-actual-native-chooser-v1',appSHA:sha(app),publicPresetOnly:true,isolatedHome:true,noPrivateFiles:true,captures:[]};
const server=createServer((q,r)=>{if(q.url==='/'){r.writeHead(200,{'Content-Type':'text/html;charset=utf-8'}).end(app);}else{r.writeHead(404).end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const env={...process.env,HOME:home,XDG_CONFIG_HOME:join(home,'.config'),XDG_CACHE_HOME:join(home,'.cache'),XDG_DATA_HOME:join(home,'.local','share'),LANG:'en_US.UTF-8',LC_ALL:'en_US.UTF-8'};
function cmd(program,...args){const p=spawnSync(program,args,{env,encoding:'utf8',timeout:15000});if(p.error||p.status!==0)throw Error(program+' failed: '+String(p.stderr??'').slice(0,200));return p.stdout.trim();}
const key=(...a)=>cmd('xdotool','key','--clearmodifiers',...a),wait=ms=>new Promise(r=>setTimeout(r,ms));
function active(){const id=cmd('xdotool','getactivewindow');return {id,title:cmd('xdotool','getwindowname',id),geometry:cmd('xdotool','getwindowgeometry','--shell',id)};}
async function modal(){for(let i=0;i<40;i++){try{const w=active();if(/select|choose|open|file/i.test(w.title)&&!/Chromium|Chrome|送氣／送化/i.test(w.title))return w;}catch{}await wait(200);}throw Error('Actual OS picker window did not activate');}
async function capture(name,w,kind){cmd('import','-window','root',join(out,name));const bytes=await readFile(join(out,name));const dims=[bytes.readUInt32BE(16),bytes.readUInt32BE(20)];assert.deepEqual(dims,[1440,1000]);record.captures.push({name,kind,sha256:sha(bytes),bytes:bytes.length,width:dims[0],height:dims[1],windowTitle:w.title,windowGeometry:w.geometry});}
let browser,context;try{
 browser=await chromium.launch({headless:false,env,args:['--no-first-run','--disable-default-apps','--disable-features=Translate','--start-maximized','--window-size=1440,1000']});
 context=await browser.newContext({viewport:null,locale:'en-US',serviceWorkers:'block',acceptDownloads:true});
 await context.route('**/*',r=>r.request().url().startsWith(origin)||/^(blob:|data:)/.test(r.request().url())?r.continue():r.abort());
 const page=await context.newPage();await page.goto(origin+'/');
 await page.waitForFunction(()=>localStorage.getItem('gas_chemical_workflow_offline_v1')!==null);
 const readState=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('gas_chemical_workflow_offline_v1')));
 const before=await readState();assert.equal(before.employees.length,0);assert.equal(before.work_orders.length,0);
 record.actualNoPeopleAndOrders=true;
 await page.locator('[data-page="admin"]').click();
 async function pick(selector,path,stem){
  await page.bringToFront();void page.locator(selector).click().catch(()=>{});
  const w=await modal();record.realNativeChooser=true;await capture(stem+'-open.png',w,'native-open');
  key('ctrl+l');await wait(200);cmd('xdotool','type','--clearmodifiers','--delay','5',path);await wait(300);assert.equal(active().id,w.id);await capture(stem+'-selected.png',w,'native-file-path-entered');
  key('Return');await wait(900);
  if(active().id===w.id){const g=Object.fromEntries(w.geometry.split('\n').map(x=>x.split('=')));cmd('xdotool','mousemove',String(Number(g.X)+Number(g.WIDTH)-49),String(Number(g.Y)+Number(g.HEIGHT)-38),'click','1');}
  const name=path.split('/').at(-1);await page.locator(selector).evaluate((e,n)=>{if(e.files?.[0]?.name!==n)throw Error('native selection did not reach actual file input');},name);
 }
 // Exact public column header only. No employee ID, name, phone or order.
 const csv=Buffer.from('emp_id,name,dept,phone\n','utf8'),employeePath=join(downloads,'employee-header-template.csv');
 await writeFile(employeePath,csv);record.publicEmployeeHeaderSHA=sha(csv);record.publicEmployeeRows=0;
 await pick('#employee-file',employeePath,'workflow-native-employee');
 await page.locator('#btn-import-employees').click();
 await page.waitForFunction(()=>document.querySelector('#employee-import-summary').textContent.includes('匯入成功：0 筆'));
 assert.equal((await readState()).employees.length,0);record.actualEmployeeTemplateSelected=true;record.actualZeroEmployeeImport=true;
 const downloadEvent=page.waitForEvent('download');await page.locator('#btn-export-backup').click();const download=await downloadEvent;
 const backup=await readFile(await download.path()),data=JSON.parse(backup.toString('utf8'));assert.equal(data.employees.length,0);assert.equal(data.work_orders.length,0);
 const location=join(downloads,download.suggestedFilename());await writeFile(location,backup);record.actualBackupSHA=sha(backup);record.actualBackupBytes=backup.length;record.actualFilename=download.suggestedFilename();
 await pick('#backup-file',location,'workflow-native-backup');
 let confirmation=false;
 page.on('dialog',async d=>{
  if(d.type()==='confirm'&&d.message().includes('匯入備份會覆蓋目前所有資料')){
   // Real headed Chromium confirmation; capture the actual OS/browser frame,
   // then accept only this isolated empty public backup.
   await wait(250);await capture('workflow-native-backup-confirm.png',active(),'actual-overwrite-confirmation');
   record.actualConfirmationText=d.message();confirmation=true;await d.accept();
  }else await d.dismiss();
 });
 await page.locator('#btn-import-backup').click();
 await page.waitForFunction(()=>[...document.querySelectorAll('#toast-wrap .toast')].some(e=>e.textContent.includes('備份還原完成')));
 const after=await readState();assert.equal(after.employees.length,0);assert.equal(after.work_orders.length,0);assert.equal(confirmation,true);
 record.actualBackupSelected=true;record.actualBackupRestored=true;record.actualConfirmed=true;record.actualNoPeopleAndOrders=true;
 console.log('Actual native public empty CSV and app-generated empty backup selected; native confirmation and zero employee/order readback');
}finally{await context?.close();await browser?.close();await new Promise(r=>server.close(r));await writeFile(join(out,'receipt.json'),JSON.stringify(record,null,2)+'\n');}
