from pathlib import Path
from PIL import Image
import re,runpy,json
root=Path(__file__).resolve().parents[1];sop=root/'sop';p=sop/'index.html';s=p.read_text();plane=runpy.run_path(str(root/'checks/adjacent-callouts.py'))['plane'];rows=[]
def pct_to_rect(style,w,h):
 values=re.findall(r'(?:left|top|width|height):([0-9.]+)%',style);return tuple(round(float(v)*dim/100) for v,dim in zip(values,[w,h,w,h]))
def transform(m):
 text,visual=m[1],m[2];name=re.search(r'<img src="([^"]+)"',visual)[1];path=sop/name;im=Image.open(path).convert('RGB');w,h=im.size
 extra=[pct_to_rect(v,w,h) for v in re.findall(r'class="shot-(?:number|leader)" style="([^"]+)"',visual)]
 if name.startswith('context-'):
  coords=[(i%w,i//w) for i,c in enumerate(im.get_flattened_data()) if c==(220,0,0)];assert coords
  x,y,a,b=min(x for x,y in coords),min(y for x,y in coords),max(x for x,y in coords),max(y for x,y in coords)
  rects=[(x,y,a-x+1,b-y+1)];texts=[re.sub(r'^1．','',text).replace('點選匯出完整查詢結果','匯出查詢結果').replace('查看手機同步支援狀態','查看手機同步').replace('查看建單送出入口','查看送出入口')]
 elif name.startswith('native-picker-assets/'):
  if 'selected' in name:rects=[(370,103,905,34),(1190,879,86,35)];texts=['核對檔名','按 Open／開啟']
  elif 'confirm' in name:rects=[(839,168,90,47)];texts=['確認才按 OK']
  else:rects=[(364,169,917,25)];texts=['找到檔案所在資料夾']
 else:raise ValueError(name)
 return wrap(name,visual,rects,texts,extra)
def wrap(name,visual,rects,texts,extra):
 style,sourceStyle,labels,r,margin=plane(sop/name,rects,texts,extra)
 visual=visual.replace(' style="max-width:', ' data-old-max-width="',1)
 # Set direct original source plane width/height independently of margins.
 visual=re.sub(r'(<div class="(?:shot-visual|recycle-capture)[^"]*"[^>]*)(>)',lambda m:m[1]+' style="'+sourceStyle+'"'+m[2],visual,count=1)
 rows.append({'file':name,'rows':r,'margin':margin})
 return f'<div class="local-callout-plane" style="{style}">{visual}{labels}</div>'
s,n=re.subn(r'<div class="shot-instruction">([^<]+)</div>(<div class="shot-visual"[^>]*>.*?</div>)',transform,s,flags=re.S);assert n==44,n
def recycle(m):
 cap=m[1];name=re.search(r'<img src="([^"]+)"',cap)[1];j=json.loads((root/'checks'/name.replace('.png','.json')).read_text());rects=[tuple(round(r[k]) for k in ('x','y','width','height')) for r in j['rects'].values()];w,h=j['viewport']['width'],j['viewport']['height'];extra=[pct_to_rect(v,w,h) for v in re.findall(r'class="shot-(?:number|leader)" style="([^"]+)"',cap)]
 return wrap(name,cap,rects,['還原誤刪資料','永久刪除需再次確認'],extra)
s,n=re.subn(r'<div class="recycle-action">[^<]+</div>(<div class="recycle-capture[^"]*".*?</div>)',recycle,s,flags=re.S);assert n==2
css="""
.local-callout-plane{position:relative;width:100%;margin:auto;container-type:inline-size;background:#fff;isolation:isolate}.local-callout-plane>.shot-visual,.local-callout-plane>.recycle-capture{position:absolute;margin:0;max-width:none}.local-red-action{position:absolute;display:flex;align-items:center;color:#b00000;font-weight:800;line-height:1;white-space:nowrap;z-index:3;pointer-events:none;background:transparent}.local-red-action[data-mode="margin"]{background:white}
"""
s=s.replace('</style>',css+'</style>',1);p.write_text(s)
(sop/'native-picker-assets/adjacent-callout-receipt.json').write_text(json.dumps({'schema':'adjacent-source-control-v1','images':rows},ensure_ascii=False,indent=2)+'\n')
print('screens',len(rows),'labels',sum(len(x['rows']) for x in rows),'margins',[(x['file'],x['margin']) for x in rows if any(x['margin'])])
