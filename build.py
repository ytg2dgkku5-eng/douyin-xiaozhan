"""构建三十一羊如意喜结版的离线试玩页和抖音小站脚本。"""
from pathlib import Path
from PIL import Image
import base64, json, re
root=Path(__file__).resolve().parent
demo=root/'templates'
game=demo/'seven'
web=root/'web'
def read(p): return p.read_text('utf-8-sig')
def save(p,s): p.write_text(s,'utf-8')
def replace(s,a,b):
    if s.count(a)!=1: raise ValueError('需检查源码变动 '+a)
    return s.replace(a,b)
def span(s,a,b,t):
    i=s.index(a)
    return s[:i]+t+s[s.index(b,i):]
def frames(image):
    # 与原版 atlasFrames 相同，提前计算透明边界，避免手机启动时扫描四张图集。
    alpha=Image.open(image).getchannel('A').point([0]*96+[255]*160)
    w,h=alpha.size
    grid=[]
    for i in range(9):
        y,x=divmod(i,3)
        l,r=round(x*w/3),round((x+1)*w/3)
        t,b=round(y*h/3),round((y+1)*h/3)
        if image.stem in ('kite','drum'):
            t,b=[(0,392),(392,796),(796,h)][y]
        if image.stem in ('ruyi','xijie'): t,b=[(0,409),(409,808),(808,h)][y]
        if image.stem=='time': t,b=[(0,410),(410,806),(806,h)][y]
        x0,y0,x1,y1=alpha.crop((l,t,r,b)).getbbox()
        x0,y0=max(0,x0-3),max(0,y0-3)
        grid.append([l+x0,t+y0,min(x1+3,r-l)-x0,min(y1+3,b-t)-y0])
    return grid
resources={a['original']:a['path'] for a in json.loads(read(root/'assets.json'))}
wool={key:'assets/'+key+'.png' for key in ('salt','custard','kumquat','sesame','qingtuan','mint','taro','chestnut')}
resources.update(wool)
assert set(resources.values())=={'assets/'+p.name for p in (web/'assets').iterdir()}
epics=[]
for f in [*sorted((game/'epics').glob('*.json')),root/'epics/yuanbao.json',root/'epics/firecracker.json',root/'epics/tangyuan.json',root/'epics/plum.json',root/'epics/opera.json',root/'epics/hawthorn.json',root/'epics/kite.json',root/'epics/drum.json',root/'epics/ruyi.json',root/'epics/xijie.json']:
    e=json.loads(read(f))
    new=f.parent==root/'epics'
    if not new and 'debut' in e: e['debut']+=2
    assert e['key']==f.stem and not any(other['key']==e['key'] for other in epics)
    e['image']=resources[('art/' if new else 'assets/')+e['image']]
    if not e.get('frames'): e['frames']=frames(web/e['image'])
    e['tier']='史诗'
    epics.append(e)
config='const epics='+json.dumps(epics,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+';\nconst epicByKey=Object.fromEntries(epics.map(e=>[e.key,e]));\n'
stars,rare,album,fleece=[read(root/"src"/f) for f in ['stars.js','rare.js','album.js','fleece.js']]
fleece=read(root/'src/tint.js')+'\n'+fleece.replace('WOOL_ASSETS',json.dumps(wool,separators=(',',':')))
for key in ('paper','time'):
    rare=rare.replace('FRAMES_'+key,json.dumps(frames(web/resources['art/'+key+'.png'])))
for ref,path in resources.items():
    if ref not in wool: stars=stars.replace(ref,path)
stars=replace(stars,'e.frames||atlasFrames(atlas,e.name)','e.frames')
stars=stars.replace('// AUDIO_MODULE',read(root/'src/audio.js')).replace('// PERFORMANCE_MODULE',read(root/'src/performance.js'))
stars=stars.replace('// SHOP_MODULE',read(root/'src/shop.js')).replace('// SPAWN_MODULE',read(root/'src/spawn.js'))
rare=read(root/'src/yanhua.js')+'\n'+read(root/'src/caishen.js')+'\n'+read(root/'src/festival.js')+'\n'+read(root/'src/legends.js')+'\n'+read(root/'src/spring.js')+'\n'+read(root/'src/charms.js')+'\n'+read(root/'new-epics.js')+'\n'+rare
rare=replace(rare,'  drawPose(a.key,i,w,h,p);','  drawPose(a.key,i,w,h,p);\n  if(!flee)epicTrail(a.key,w,h,p);')
rare=replace(rare,'  c.save();c.translate(M,cy);c.rotate(.055*sin(7*t));','  epicGifts(key,t,cy);\n  c.save();c.translate(M,cy);c.rotate(.055*sin(7*t));')
rare=span(rare,'// 透明九宫格','function specialAtlas','')
# 离线试玩保留键盘、朗读提示、原始绳纹和画布接口。
html=read(demo/'index.html').replace('小白羊试玩版','三十一羊 · 如意喜结').replace('小白羊进场啦','福羊进场啦')
js="'use strict';\n"+config+'\n'.join([fleece,stars,rare,album])
for path in resources.values():
    mime={'.mp3':'audio/mpeg','.png':'image/png','.jpg':'image/jpeg'}[Path(path).suffix]
    assert js.count(path)==1,path
    js=js.replace(path,'data:'+mime+';base64,'+base64.b64encode((web/path).read_bytes()).decode())
save(root/'新春套福羊-三十一羊如意喜结试玩版.html',replace(html,'<script src="game.js"></script>','<script>\n'+js+'\n</script>'))
# 以下仅用于抖音包。使用平台主按钮，保留详情页交互和存档。
stars=span(stars,'const live=', 'const W=',"const loadEl=document.querySelector('#load');\nconst ready=dy.deferFeedReady();\n")
stars=span(stars,'document.body.style','const clips=','')
stars=stars.replace(';live.textContent=words','').replace(';live.textContent=msg','')
stars=replace(stars,'if(!loaded || document.hidden)','if(Host.isFeed() || !loaded || document.hidden)')
stars=span(stars,"canvas.addEventListener('pointerdown'","window.addEventListener('contextmenu'",read(root/'bridge/input.js'))
stars=replace(stars,'const epic=epicByKey[k];','Save.schedule();\n    const epic=epicByKey[k];')
stars=stars.replace(';c.lineDashOffset=shift;',';')
stars=span(stars,'    c.save();c.clip();','    textAt(Math.min(99',"""    if(fraction>0)rect(x,y-27,w*fraction,54,27,gradient(y-27,54,'#ffed9d','#ffb936','#ff681c','#b7270f'));
""")
stars=replace(stars,'const sy=H*.062;', 'const sy=hudY();')
stars=replace(stars,'function hud(){',"""function hudY(){
  const top=Host.snap?.safeArea?.top||0;
  const margin=top*H/(viewRect?.height||H)+44;
  return Math.max(H*.15,Math.min(margin,H*.18));
}
function hud(){""")
stars,album,rare=[s.replace('H*.062','hudY()') for s in (stars,album,rare)]
rare=rare.replace('H*.065-25','hudY()+8-25').replace('H*.108-30','hudY()+22-30').replace('H*.041','hudY()-64')
# 宿主管理 AudioContext 的暂停和恢复，浏览器独立试玩仍用原始 Web Audio。
stars=span(stars,'  musicGain.cancelScheduled','\n}',"  musicGain.value=v*bgBoost;")
stars=replace(stars,'const inFeed=()=>false,panelY=()=>hudY();','const inFeed=()=>Host.isFeed(),panelY=()=>hudY();')
stars=span(stars,"    if(ac.state","    started=true","")
stars=replace(stars,"if(document.hidden){if(ac)ac.suspend().catch(()=>{})}","if(document.hidden)return;")
stars=replace(stars,'function controls(){','function controls(){\n  if(Host.isFeed())return;')
stars=replace(stars,'function render(){\n  drawGame();','let viewRect;\nfunction render(){\n  drawGame();\n  if(Host.isFeed())return;')
stars=replace(stars,'H=W*r.height/r.width;dpr=Math.min(2.5,','viewRect=r;H=W*r.height/r.width;dpr=Math.min(2,')
stars=replace(stars,'load.remove();','if(loadEl)loadEl.remove();')
stars=stars[:stars.rindex('  render();raf=requestAnimationFrame(tick)')]+"""  render();raf=requestAnimationFrame(tick);ready();
  if(Host.visible&&!document.hidden)audioStart()
}).catch(e=>console.error('素材加载失败',e));
Host.onLayout=()=>{dirty=true};
Host.onTransition=()=>{
  dirty=true;staticView='';prev=null;resetStats();
  if(!loaded||!Host.visible||document.hidden)return;
  // 详情与信息流可能同尺寸，不能只等 resize 才刷新界面。
  if(!started)audioStart();
  render()
};
Save.onMerged=function(m){
  dirty=true;
  S.score=m.score;
  Object.assign(catches,m.catches);
  restoreShop(m.shop);
  restoreRope(m.rope);
  Object.assign(book.wishes,m.wishes);
  book.tag='';
};
"""
rare=replace(rare,"if(lit){c.shadowColor='#f9841990';c.shadowBlur=8*dpr}","if(lit)textAt(label,0,0,sz,fill,'rgba(255,176,64,.22)',sz*.14,max,true);")
rare=re.sub(r'^.*g\.shadowBlur=.*\n','',rare,flags=re.M).replace('c.shadowBlur=0;','')
album=re.sub(r'^  live\.textContent=.*\n','',album,flags=re.M)
# 同一外形直接描绘内凹半圆，避免使用宿主不支持的 clip。
album=span(album,'function paperEdge','function corner',"""function paperEdge(w,h){
  c.save();c.translate(-w/2,-h/2);c.beginPath();c.moveTo(0,0);
  for(const length of [w,h,w,h]){
    const count=Math.round(length/32);
    for(let i=0;i<count;i++){
      const center=length*(i+.5)/count;
      c.lineTo(center-8,0);c.arc(center,0,8,pi,0,true);
    }
    c.lineTo(length,0);c.translate(length,0);c.rotate(pi/2);
  }
  c.closePath();c.fillStyle='#fff9e8';c.fill();c.restore()
}
""")
album=span(album,"  c.fillStyle='#fff9e8';c.fillRect","  const a=w/2-18",'')
album=span(album,"    c.save();c.shadowColor=","    const pos=stampPosition(i);","    c.save();\n")
album=replace(album,'    stamp(e,0,0,false);','    c.fillStyle="rgba(70,20,10,.25)";c.fillRect(-169,-175,350,366);\n    stamp(e,0,0,false);')
for f,s in [('stars.js',"'use strict';\n"+config+fleece+'\n'+stars),('rare.js',rare),('album.js',album)]: save(web/f,s)
print('Built',len(epics)+17,'characters and',len(resources),'media files')

