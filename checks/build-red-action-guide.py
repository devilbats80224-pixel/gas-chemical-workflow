"""Add real screenshot in-frame labels without replacing any source screenshot."""
from pathlib import Path
from PIL import Image
import re,runpy,json,hashlib
root=Path(__file__).resolve().parents[1];sop=root/'sop';path=sop/'index.html';html=path.read_text()
badge_positions=runpy.run_path(str(root/'checks/guide-annotation.py'))['badge_positions']
actions={
'10':('查看目前終端角色','先確認目前角色，畫面才能顯示相應功能。'),
'11':('點選狀態卡','查看對應狀態的既有紀錄；公開畫面為零工單。'),
'33':('在快速搜尋欄輸入關鍵字','查找已存在的紀錄，不會修改資料。'),
'12':('查看申請人輸入欄','只示範網頁欄位；未填工號、不送出。'),
'23':('查看第二簽到角色欄','本圖不填人員或送出真工單。'),
'31':('查看品項名稱輸入欄','本圖只標示資料欄位，未建立作業。'),
'13':('查看建單送出入口','本圖沒有真實工單，未按送出。'),
'14':('在歷史搜尋欄輸入關鍵字','僅查詢已保存的紀錄。'),
'32':('點選日期篩選欄','依日期查詢，不影響原有紀錄。'),
'15':('查看資料列的操作欄','目前沒有工單；不會有可執行的操作按鈕。'),
'20':('查看終端角色設定','確認有權限後才更改角色；本圖未變更。'),
'02':('查看員工主檔工號欄','畫面只示範欄位，本圖未新增人員。'),
'03':('查看新增員工入口','需有核准的員工資訊才可儲存；本圖未新增。'),
'04':('輸入員工查詢關鍵字','查看已有權限的人員紀錄；本公開畫面為零筆。'),
'22':('點選員工資料檔案','下一步從系統選檔視窗選擇原有的核准 CSV／XLSX。'),
'07':('點選匯出完整備份','將 JSON 備份存到經核准的位置。'),
'08':('點選匯入完整備份','先確認原資料已備份，選好 JSON 後再確認是否覆蓋。'),
'19':('點選匯出完整查詢結果','保留核准的 Excel 檔案，不會修改原資料。'),
'21':('查看同步資料夾入口','只選擇已核准的資料夾，不需變更實際共用資料。'),
'35':('查看同步設定工具區','只有需要處理同步異常時才查看；本圖未執行。')}
def pct(r,w,h):
 x,y,a,b=r
 return f'left:{x/w*100:.6f}%;top:{y/h*100:.6f}%;width:{a/w*100:.6f}%;height:{b/h*100:.6f}%'
def label(impath,r,num):
 im=Image.open(impath).convert('RGB');w,h=im.size
 # The existing red annotation is allowed to touch the new badge, not source characters.
 try:
  result=badge_positions(impath,[r]);leader=result[0][1];position=result[0][0] if isinstance(result[0][0],(tuple,list)) else result[0]
  if len(position)!=4:raise ValueError('shape')
 except (ValueError,TypeError,IndexError):
  x,y,a,b=r;valid=[]
  for size in [16,14,12]:
   for yy in range(max(0,y-size),min(h-size,y+b)+1,2):
    for xx in [x-size,x-2,x+a-size,x+a-2]:
     if not 0<=xx<=w-size:continue
     pixels=list(im.crop((xx,yy,xx+size,yy+size)).get_flattened_data());red=sum(v==(220,0,0) for v in pixels)
     rest=[v for v in pixels if v!=(220,0,0) and not(v[0]>150 and v[0]-v[1]>80 and v[0]-v[2]>80)]
     if red and rest and all(min(v)>=185 and max(v)-min(v)<45 for v in rest):valid.append((abs(xx-x)+abs(yy-y),xx,yy,size))
   if valid:break
  assert valid, (impath,r)
  _,x,y,n=min(valid);position=(x,y,n,n);leader=(0,0,0,0)
 return (f'<span aria-hidden="true" class="shot-leader" style="{pct(leader,w,h)}"></span>' if leader[2] and leader[3] else '')+f'<span aria-hidden="true" class="shot-number" style="{pct(position,w,h)}">{num}</span>'
def figure(m):
 cls,img,name,caption=m.groups();p=sop/name;im=Image.open(p).convert('RGB');w,h=im.size
 coords=[(i%w,i//w) for i,c in enumerate(im.get_flattened_data()) if c==(220,0,0)];assert coords
 x,y,a,b=min(x for x,y in coords),min(y for x,y in coords),max(x for x,y in coords),max(y for x,y in coords)
 r=(x,y,a-x+1,b-y+1);action,nxt=actions[name.split('-')[1]]
 if name=='context-21-mobile.png':action,nxt='查看手機同步支援狀態','此瀏覽器不支援同步資料夾，改用支援的電腦瀏覽器。'
 return f'<figure class="shot {cls}"><div class="shot-instruction">1．{action}</div><div class="shot-visual" style="max-width:{w}px">{img}{label(p,r,1)}</div>{caption}<p class="shot-next">{nxt}</p></figure>'
html,n=re.subn(r'<figure class="shot (desktop|mobile)">(<img src="(context-[^"]+\.png)"[^>]+>)(<figcaption>.*?</figcaption>)</figure>',figure,html)
assert n==39,n
css="""
.shot-instruction,.recycle-action{padding:8px 12px;color:#b00000;background:#fff4f4;font-size:15px;font-weight:bold;border-bottom:1px solid #ecc9c9}
.shot-visual{position:relative;width:100%;margin:auto}.shot-visual img{width:100%;height:auto;display:block;max-height:none}
.shot-leader{position:absolute;background:#b00000;pointer-events:none}.shot-number{position:absolute;display:flex;align-items:center;justify-content:center;background:#b00000;color:white;border-radius:50%;font:700 clamp(8px,1.5vw,13px)/1 system-ui;pointer-events:none}
.shot-next{padding:8px 12px;margin:0;font-size:14px}.native-picker-capture{margin:10px 0 14px;border:1px solid #e4bcbc;border-radius:10px;overflow:hidden;break-inside:avoid-page}.native-picker-capture .shot-visual img{width:100%;height:auto;display:block}.native-picker-box{position:absolute;border:3px solid #b00000;box-sizing:border-box;pointer-events:none}
@media print{.shot-visual img{width:100%;height:auto;max-height:none}.shot-instruction,.shot-next{font-size:10pt}}
"""
html=html.replace('</style>',css+'</style>',1)
def native(name,text,nxt,rect):
 x,y,w,h=rect;badge=(x,y-22,22,22);extra=""
 if name.endswith("-selected.png"):
  r=(370,103,905,34);extra=f'<span class="native-picker-box" style="{pct(r,1440,1000)}" aria-hidden="true"></span><span class="shot-number" style="{pct((370,81,22,22),1440,1000)}" aria-hidden="true">1</span>';number=2;text="核對檔名（1），再按 Open／開啟（2）"
 else:number=1
 return f'<div class="native-picker-capture"><div class="shot-instruction">1．{text}</div><div class="shot-visual" style="max-width:1440px"><img src="native-picker-assets/{name}" alt="{text}（實際電腦選檔畫面）"><span class="native-picker-box" style="{pct(rect,1440,1000)}" aria-hidden="true"></span><span class="shot-number" style="{pct(badge,1440,1000)}" aria-hidden="true">{number}</span>{extra}</div><p class="shot-next">{nxt}</p></div>'
for k,entries in {
'22':[
('workflow-native-employee-open.png','開啟系統選檔視窗，找到檔案所在資料夾','示範為獨立的空白公開範本資料夾，不是你的個人檔案。',(364,169,917,25)),
('workflow-native-employee-selected.png','核對檔名再按 Open／開啟','回到網頁後確認已選檔，再按匯入員工資料。此公開 CSV 只有欄名，實際匯入零筆。',(1190,879,86,35))],
'08':[
('workflow-native-backup-open.png','開啟系統選檔視窗，找到原先存放的 JSON','本例使用系統實際匯出的空白備份。',(364,169,917,25)),
('workflow-native-backup-selected.png','核對備份檔名，按 Open／開啟','回到網頁，確認檔案再按匯入完整備份。',(1190,879,86,35)),
('workflow-native-backup-confirm.png','看清楚覆蓋警告，確認才按 OK','若尚未備份現有資料，先按取消；本例實際確認後成功還原空白備份。',(839,168,90,47))]}.items():
 pattern=rf'(<figure class="shot mobile">(?:(?!</figure>).)*?context-{k}-mobile\.png(?:(?!</figure>).)*?</figure>)'
 html,n=re.subn(pattern,lambda m:m[0]+''.join(native(*e) for e in entries),html,count=1,flags=re.S)
 assert n==1
for d in ['desktop','mobile']:
 rec=json.loads((root/'checks'/f'recycle-{d}.json').read_text());w,h=rec['viewport']['width'],rec['viewport']['height']
 start=f'<div class="recycle-capture recycle-{d}">'
 html=html.replace(start,f'<div class="recycle-action">1．按還原取回誤刪紀錄；2．永久刪除前再次確認</div>'+start)
 end='<span class="recycle-purge" aria-hidden="true"></span></div>'
 def marks():
  return ''.join(label(sop/rec['filename'],tuple(round(r[k]) for k in ('x','y','width','height')),i) for i,r in enumerate(rec['rects'].values(),1))
 # Exact same image wrapper, original annotated red box/coordinate preserved.
 pat=rf'(<div class="recycle-capture recycle-{d}">.*?<span class="recycle-purge" aria-hidden="true"></span>)(</div>)'
 html,n=re.subn(pat,lambda m:m[1]+marks()+m[2],html,count=1,flags=re.S);assert n==1
html=html.replace('.recycle-capture span{','.recycle-capture span:not(.shot-number):not(.shot-leader){')
path.write_text(html)
