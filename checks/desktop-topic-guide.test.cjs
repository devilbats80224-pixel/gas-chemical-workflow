const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
test('published desktop and phone SOP modes have separate chapter navigation and desktop action steps above actual image topics',()=>{
 const get=n=>fs.readFileSync(path.join(__dirname,'../sop',n),'utf8'),desktop=get('index.html'),phone=get('mobile.html');
 assert.doesNotMatch(desktop,/<img\b[^>]*src="[^"]*mobile[^"]*"/iu);
 assert.doesNotMatch(phone,/<img\b[^>]*src="[^"]*desktop[^"]*"/iu);
 for(const s of [desktop,phone])assert.match(s,/class="guide-toc"/);
 const topics=[...desktop.matchAll(/<article class="desktop-topic">([\s\S]*?)<\/article>/gu)];
 assert.ok(topics.length>=8);
 for(const [,t] of topics){
  assert.match(t,/^\s*<h4>[^<]+<\/h4>\s*(?:<p class="topic-frame-label">畫面 1<\/p>)?<ol class="topic-actions">[\s\S]+?<\/ol>/u);
  const images=[...t.matchAll(/<img\b[^>]*src="([^"]+)"/gu)];assert.ok(images.length>=1&&images.length<=3);
 }
 assert.equal(topics.reduce((n,t)=>n+(t[1].match(/<img\b/g)||[]).length,0),(desktop.match(/<img\b/g)||[]).length);
});
