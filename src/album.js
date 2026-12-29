'use strict';
// 图鉴作为独立绘制层。打开、翻页、回看不会改写战斗阶段、目标或积分。
const entries=[
  {key:'white',name:'小白羊',tier:'普通',ink:'#c37924',paper:'#ffe5ae',
   clue:['毛色像一朵新雪，','喜欢跟着伙伴一起跑。'],story:['庙会里的第一朵小白云，','一听见锣鼓就撒欢跑。']},
  {key:'pink',name:'小粉羊',tier:'普通',ink:'#c85761',paper:'#ffc9cb',
   clue:['像一团会跑的棉花糖，','一身粉色藏也藏不住。'],story:['它追着一片梅花跑，','把春天的颜色穿在身上。']},
  {key:'mint',name:'薄荷羊',tier:'普通',ink:'#217f66',paper:'#a8efd5',
   clue:['找一找羊群里那团','像薄荷叶一样清亮的绿。'],story:['一头钻进了薄荷丛，','连卷毛里都藏着清香。']},
  {key:'taro',name:'香芋羊',tier:'普通',ink:'#7953ab',paper:'#dcc4fe',
   clue:['灯笼下有一团淡紫色，','像刚出笼的香芋包。'],story:['它蹲在香芋摊旁打盹，','差点被当成了糯米团。']},
  {key:'salt',name:'海盐羊',tier:'普通',ink:'#245c99',paper:'#bce8ff',
   clue:['听说海风也来逛庙会了，','找找那团晴空蓝的卷毛。'],story:['它从海边捎来一阵风，','吹得满街的灯笼直点头。']},
  {key:'custard',name:'奶黄羊',tier:'普通',ink:'#99501c',paper:'#ffe690',
   clue:['蒸笼里少了个奶黄包，','一团金黄正往人群里钻。'],story:['它趴在点心摊旁睡着了，','醒来时，卷毛也沾上了奶香。']},
  {key:'kumquat',name:'金桔羊',tier:'普通',ink:'#b5440c',paper:'#ffbe73',
   clue:['年桔树下滚出一颗小金桔，','咦，怎么还长着四只蹄子？'],story:['它从年桔树下钻出来，','抖抖橘色卷毛，给你拜个年。']},
  {key:'chestnut',name:'栗子羊',tier:'普通',ink:'#783919',paper:'#e8b78d',
   clue:['炒栗子的锅里啪地一响，','一团栗棕色的卷毛跳了起来。'],story:['它爱在炒栗子摊旁烤火，','一身卷毛暖烘烘，甜丝丝。']},
  {key:'sesame',name:'芝麻羊',tier:'普通',ink:'#3e465d',paper:'#c2cadb',
   clue:['芝麻糊摊前蹲着一团黑影，','一抬头，露出两只金角。'],story:['它在石磨旁转了三圈，','抖落一把芝麻，刚好撒满烧饼。']},
  {key:'qingtuan',name:'青团羊',tier:'普通',ink:'#417217',paper:'#c3ec8a',
   clue:['竹篮里蹦出一团嫩绿，','跑过时带着淡淡的艾草香。'],story:['它和青团一起挤在竹篮里，','一打喷嚏，滚出来一串春天。']},
  ...epics,
  {key:'aries',name:'白羊座',tier:'传说',ink:'#354996',paper:'#c1d3ff',
   clue:['金角上藏着星光，','脚下每一步都踩着星星。'],story:['它从星河深处踏光而来，','还带来一条蓝金星辰绳。']},
  {key:'dragon',name:'青龙羊',tier:'传说',ink:'#007d70',paper:'#85edce',
   clue:['庙会的屋檐下飘来一朵云，','云上露出两枝青玉角。'],story:['它乘着东风来拜年，','把一缕祥云编成了绳。']},
  {key:'paper',name:'剪纸羊',tier:'传说',ink:'#b11318',paper:'#ffb5a2',
   clue:['窗上那朵牡丹怎么不见了？','瞧，红纸做的小羊正侧身跃过。'],story:['它把一家人的笑脸剪进窗花，','又用余下的红纸编了条如意绳。']},
  {key:'time',name:'时间羊',tier:'传说',ink:'#76501a',paper:'#ffdc80',
   clue:['留意羊角上转动的齿轮，','它跑过的地方还留着金色残影。'],story:['它把除夕最后一秒悄悄拉长，','好让赶路的人都能回家团圆。']},
  {key:'caishen',name:'财神羊',tier:'传说',ink:'#9b1012',paper:'#ffd372',
   clue:['先听见铜钱叮当响，','再找金云上那顶翡翠官帽。'],story:['它把铜钱穿上新春红绳，','系一枚小元宝，送你开门红。']},
  {key:'yanhua',name:'烟花羊',tier:'传说',ink:'#502886',paper:'#bdb4ff',
   clue:['金角上开着一朵烟花，','跑过的地方落下一串星星。'],story:['它把一整年的愿望藏进烟花里，','等到除夕夜，替大家点亮天空。']},
  {key:'block',name:'方块白羊',tier:'彩蛋',ink:'#166058',paper:'#97e9cd',
   clue:['“2027”'],story:['连点三下招牌上的年份，','它就从积木草地跳来拜年啦！']}
];
// 每个品质独立分页，存档仍按角色 key 寻址。
const albumPages=[];
for(const entry of entries){
  const last=albumPages[albumPages.length-1];
  if(!last||last.length===4||last[0].tier!==entry.tier)albumPages.push([entry]);
  else last.push(entry)
}
const pages=albumPages.length;
const pageOf=e=>albumPages.findIndex(list=>list.includes(e));
const book={page:0,art:null,open:false,index:-1,replay:false,started:0,sound:null,
  wishes:{},fresh:new Set(),portrait:null,sheet:null,tag:''};
try{book.wishes=JSON.parse(localStorage.getItem('newyear.stars.wishes'))||{}}catch{}
const collected=()=>entries.filter(e=>catches[e.key]>0).length;
function openBook(){
  const newest=[...book.fresh].pop();
  if(newest)book.page=pageOf(entries.find(e=>e.key===newest));
  book.open=true;book.index=-1;book.tag='';
  live.textContent='羊羊图鉴，已收集'+collected()+'种。捕捉倒计时继续。'
}
function stopReplay(){
  if(!book.replay)return;
  if(book.sound){book.sound.stop();book.sound=null}
  book.replay=false;
  if(S.phase!=='blessing')setMusic(.39)
}
function closeBook(){
  stopReplay();book.open=false;
  live.textContent=S.phase==='fight'?'继续连点捕捉':'图鉴已关闭'
}
function backBook(){
  if(book.replay){stopReplay();return}
  if(book.index<0)closeBook();else book.index=-1
}
function showEntry(index){
  book.index=index;book.page=pageOf(entries[index]);
  const e=entries[index];
  book.fresh.delete(e.key);
  live.textContent=catches[e.key]?e.name+'，累计捕获'+catches[e.key]+'次':'未捕获。'+e.clue.join('')
}
function turnPage(delta){
  if(book.replay)return;
  if(book.index<0){book.page=(book.page+delta+pages)%pages;return}
  if(book.index>=0)showEntry((book.index+delta+entries.length)%entries.length)
}
function replay(){
  const key=entries[book.index].key;
  if(!catches[key]||S.phase==='blessing')return;
  book.replay=true;book.started=clock;
  const clip=legendCues[key]?.clip||(key==='dragon'?'dragon':key==='aries'?'celestial':epicByKey[key]?'dance':'win');
  book.chimed=false;setMusic(legendCues[key] ? .16 : clip==='win' ? .18 : .02);
  book.sound=key==='time'?null:playSound(clip,.93);
  if(epicByKey[key]){firework(140,130,99);firework(555,120,94)}
}
function bookBox(){
  const s=Math.min((W-10)/1024,(H-42)/1536);
  return {s,left:M-s*512,top:(H-s*1536)*.5}
}
function visibleEntries(){
  return albumPages[book.page]
}
function stampPosition(i){
  const n=visibleEntries().length;
  return {x:i===n-1&&n%2?528:i%2?718:338,y:n<3?792:597+Math.floor(i/2)*388,scale:n===1?1.7:1}
}
function bookPress(x,y){
  if(book.replay){
    if(clock-book.started>.4&&Math.hypot(x-M,y-H*.922)<54)stopReplay();
    return
  }
  const b=bookBox(),X=(x-b.left)/b.s,Y=(y-b.top)/b.s;
  if(Math.hypot(X-916,Y-91)<76){closeBook();return}
  if(book.index===-1){
    if(Math.abs(Y-361)<42&&Math.abs(X-528)<252){toggleStats();return}
    if(Math.abs(Y-1236)<69&&Math.abs(X-528)<394&&Math.abs(X-528)>180){
      turnPage(X<528?-1:1);return
    }
    visibleEntries().forEach((e,i)=>{
      const pos=stampPosition(i);
      if(Math.abs(X-pos.x)<178*pos.scale&&Math.abs(Y-pos.y)<189*pos.scale)showEntry(entries.indexOf(e));
    });
    return
  }
  if(Math.hypot(X-127,Y-102)<78){backBook();return}
  if(Math.abs(Y-621)<108&&(X<244||X>812)){turnPage(X<244?-1:1);return}
  if(Math.abs(X-528)<280&&Math.abs(Y-1172)<70){
    if(catches[entries[book.index].key])replay();
    else closeBook()
  }
}
function bookButton(){
  c.save();c.translate(78,H*.062);
  c.rotate(-.049);rect(-55,-32,110,73,11,'#700c0e','#61210a',3);
  rect(-48,21,100,15,5,'#ffdfa0','#a0440e',2);
  rect(-55,-37,110,66,10,gradient(-37,66,'#f84b29','#c82314','#94100c'),'#ffe291',3);
  rect(-40,-31,89,54,6,null,'#ffbb55',1.4);
  for(let i=-1;i<=1;i++)line([-57,i*17-4,-46,i*17-4],'#ffda6a',5);
  textAt('图鉴',5,-3,35,'#ffefa6','#851507',3,83,true);
  if(book.fresh.size){dot(49,-30,11,'#ffee9a');dot(49,-30,8,'#fa2715')}
  c.restore()
}
// 图鉴整页已有缓存，头像绘制后立即贴入页面。只保留一张可复用的画布和最近一帧回放。
function portrait(e,locked,win=false){
  const k=e.key+':'+locked+':'+win;
  if(book.portrait?.key===k)return book.portrait;
  let source,box;
  if(e.tier==='普通'){
    // 未解锁时只需要透明轮廓，无需生成各颜色的奔跑图集。
    const frame=ordinaryFrame(locked&&e.key!=='white'?'pink':e.key,win?3:({white:0,pink:1,mint:2,taro:3,salt:0,custard:2,kumquat:1,chestnut:3,sesame:2,qingtuan:0})[e.key],win);
    source=frame.img;box=frame.box
  }
  else{source=specialAtlas(e.key);box=specialFrames[e.key][win?7:0]}
  const [x,y,w,h]=box,img=book.portrait?.img||document.createElement('canvas');
  if(img.width<w)img.width=w;
  if(img.height<h)img.height=h;
  const ctx=img.getContext('2d');
  ctx.globalCompositeOperation='source-over';
  ctx.clearRect(0,0,img.width,img.height);
  ctx.drawImage(source,x,y,w,h,0,0,w,h);
  if(locked){
    ctx.globalCompositeOperation='source-in';
    const g=ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#32221f');g.addColorStop(1,'#644439');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)
  }
  book.portrait={key:k,img,width:w,height:h};
  return book.portrait
}
function paperEdge(w,h){
  const a=w/2,b=h/2;c.beginPath();c.rect(-a,-b,w,h);
  for(let sign of [-1,1]){
    for(let i=0;i<Math.round(w/32);i++){
      const x=-a+(i+.5)*w/Math.round(w/32);
      c.moveTo(x+8,b*sign);c.arc(x,b*sign,8,0,tau)
    }
    for(let i=0;i<Math.round(h/32);i++){
      const y=-b+(i+.5)*h/Math.round(h/32);
      c.moveTo(a*sign+8,y);c.arc(a*sign,y,8,0,tau)
    }
  }
  c.clip('evenodd')
}
function corner(x,y,s,t,col){
  c.save();c.translate(x,y);c.scale(s,t);
  line([0,27,28,27,28,0],col,3);
  line([0,14,14,14,14,0],col,3);c.restore()
}
function stamp(e,cx,cy,detail){
  const n=catches[e.key]||0,locked=!n;
  const w=detail?554:350,h=detail?526:366;
  const ink=locked?'#956b51':e.ink;
  c.save();c.translate(cx,cy);
  c.save();paperEdge(w,h);
  c.fillStyle='#fff9e8';c.fillRect(-w/2,-h/2,w,h);
  c.shadowColor='transparent';c.shadowOffsetY=0;c.shadowBlur=0;
  const a=w/2-18,b=h/2-18;
  rect(-a,-b,w-36,h-36,1,gradient(-b,h-36,locked?'#f6eada':'#fff6d9',locked?'#e0c6b0':e.paper),ink,3);
  for(const s of [-1,1])for(const t of [-1,1])corner(-a*s,-b*t,s,t,ink);
  for(const s of [-1,1]){
    c.save();c.globalAlpha=.43;
    if(detail)ruyi(s*(a-86),s*-120,-s*.62);
    else star(s*63,-110,12,4,ink);
    c.restore()
  }
  const pic=portrait(e,locked),scale=Math.min((w-(detail?74:48))/pic.width,(detail?414:203)/pic.height);
  const ph=pic.height*scale,pw=pic.width*scale,py=detail?-9:-49;
  dot(0,py+ph/2-3,pw*.425,locked?'#915c3d33':'#92400e30',ph*.046);
  c.drawImage(pic.img,0,0,pic.width,pic.height,-pw/2,py-ph/2,pw,ph);
  if(!detail){
    textAt(locked?'？？？':e.name,0,80,47,'#531f0f',null,0,w-54,true);
    textAt(locked?'未捕获':'捕获 '+n+' 次',0,128,34,locked?'#775038':'#6b3120',null,0,w-74,true);
    if(book.fresh.has(e.key)){
      c.save();c.translate(a-15,-b+21);c.rotate(.22);
      dot(0,0,29,'#cb2111');textAt('新',0,1,34,'#fff3c5',null,0,49,true);c.restore()
    }
  }
  c.restore();c.restore()
}
function redButton(x,y,w,h,label){
  rect(x-w/2,y-h/2+5,w,h,h/2,'#631607','#641e0c',5);
  rect(x-w/2,y-h/2,w,h,h/2,gradient(y-h/2,h,'#ffffa3','#ed890e','#ffe792'),'#9b330c',3);
  rect(x-w/2+8,y-h/2+8,w-16,h-16,h/2-8,gradient(y-h/2,h,'#f0441e','#b80c08','#790705'),'#973009',3);
  if(label)goldText(label,x,y+1,h*.55,w-54)
}
function drawList(){
  goldText('羊羊图鉴',512,163,113,504);
  const n=collected();
  textAt('已收集 '+n+' / '+entries.length,528,361,52,'#62200a',null,0,460,true);
  for(let s of [-1,1])ruyi(528+s*165,373,-s*.7);
  visibleEntries().forEach((e,i)=>{
    c.save();c.shadowColor='#6c270b76';c.shadowBlur=14;c.shadowOffsetY=7;
    const pos=stampPosition(i);
    c.translate(pos.x,pos.y);c.scale(pos.scale,pos.scale);
    stamp(e,0,0,false);c.restore()
  });
  for(const sign of [-1,1]){
    const x=528+sign*286;
    redButton(x,1236,169,88,sign<0?'上页':'下页');
  }
  const label=visibleEntries()[0].tier+'羊';
  textAt(label+'  '+(book.page+1)+' / '+pages,528,1236,44,'#722711',null,0,350,true)
}
function drawDetail(){
  const e=entries[book.index],n=catches[e.key]||0;
  goldText(n?e.name:'未捕获',512,163,114,470);
  redButton(127,102,101,101);
  line([151,102,105,102,126,81,105,102,126,123],'#ffec99',10);
  stamp(e,528,615,true);
  for(const s of [-1,1]){
    dot(528+s*337,621,44,'#eeb668');dot(528+s*337,621,40,'#fff1ca');
    line([528+s*327,601,528+s*347,621,528+s*327,641],'#9b3e16',8)
  }
  redButton(528,872,232,84,e.tier);
  textAt(n?'累计捕获 '+n+' 次':'捕获线索',528,963,48,'#642411',null,0,560,true);
  for(const s of [-1,1])ruyi(528+s*177,973,-s*.58);
  (n?e.story:e.clue).forEach((s,i)=>textAt(s,528,1028+53*i,43,'#532311',null,0,705,true));
  redButton(528,1172,470,116,n?'查看祝福':'去捕获')
}
// 纸页在计数、翻页或画面内容改变时重新绘制，移动的羊群保持原有刷新率。
function bookPage(){
  const key=[book.page,book.index,...entries.map(e=>catches[e.key]||0),...book.fresh].join('|');
  if(book.tag===key&&book.sheet)return book.sheet;
  if(!book.sheet){
    book.sheet=document.createElement('canvas');book.sheet.width=1024;book.sheet.height=1536;
  }
  const main=c;
  try{
    c=book.sheet.getContext('2d');
    c.clearRect(0,0,1024,1536);c.lineJoin=c.lineCap='round';c.imageSmoothingQuality='high';
    c.drawImage(book.art,0,0,1024,1536);
    if(book.index<0)drawList();else drawDetail();
    book.tag=key
  }finally{c=main}
  return book.sheet
}
function drawReplay(){
  const t=clock-book.started,e=entries[book.index];
  background();
  if(e.tier!=='普通'){drawBlessing(e.key,t);return}
  sky();fairSign();
  const pic=portrait(e,false,true),w=363+21*sin(t*4),h=pic.height*w/pic.width;
  const y=H*.562+10*sin(t*4);
  banner(book.wishes[e.key]||wishes[book.index],Math.min(H*.31,y-h*.5-84),390,93,51);
  shadow(M,H*.562+h/2+23,w);c.drawImage(pic.img,0,0,pic.width,pic.height,M-w/2,y-h/2,w,h);
  for(let s of [-1,1])twinkle(M+s*206,y+52*s,17+6*sin(t*5));
  closeRare(false,t)
}
function drawBook(){
  if(book.replay){drawReplay();return}
  const {s,left,top}=bookBox();
  c.fillStyle='#170919a6';c.fillRect(0,0,W,H);
  c.drawImage(bookPage(),left,top,1024*s,1536*s);
  if(S.phase==='fight'){
    const y=Math.min(H-38,top+s*1468);
    rect(107,y-30,506,60,30,'#471318f0','#ffe19b',2);
    textAt('挣扎中 · 剩 '+Math.max(0,level().limit-age()).toFixed(1)+' 秒',M,y,30,'#ffdf9d')
  }
}
