'use strict';
const epics=[{"key":"fortune","name":"福袋羊","image":"assets/fortune.png","ink":"#b92237","paper":"#ffc4a1","clue":["听见一声清脆的铃响，","找找谁背着红福袋。"],"story":["它把整条街的福气装进袋，","跑一步，就撒出一点好运。"],"title":"福气满满","blessing":["愿你福气装满袋，","好运常相伴！"],"anchors":[[-0.11,0.3],[-0.08,0.3],[0.2,0.29]],"frames":[[34,17,364,358],[446,23,364,361],[851,51,374,334],[42,428,358,355],[451,430,364,360],[857,431,375,360],[26,853,357,378],[434,852,370,388],[839,858,384,349]],"tier":"史诗"},{"key":"koi","name":"锦鲤羊","image":"assets/koi.png","debut":3,"ink":"#c64c14","paper":"#ffcd82","clue":["谁在石板路上游泳？","看那条金灿灿的大尾巴！"],"story":["它把庙会的石桥当成龙门，","每次路过都要高高跃起。"],"title":"锦鲤迎春","blessing":["愿你年年有余，","所愿皆成真！"],"anchors":[[-0.13,0.3],[-0.08,0.3],[0.16,0.29]],"frames":[[27,13,387,359],[438,18,384,368],[848,29,387,357],[31,428,377,365],[439,431,380,362],[852,425,380,368],[20,853,375,384],[426,845,378,397],[836,850,396,360]],"tier":"史诗"},{"key":"lantern","name":"花灯羊","image":"assets/lantern.png","debut":4,"ink":"#a52751","paper":"#ffbdd0","clue":["一朵莲花探出羊群，","身后还跟着一盏红灯笼。"],"story":["每到庙会散场，它就背起灯笼，","送小羊们走过最后一条巷子。"],"title":"花灯映福","blessing":["愿你一路有光，","阖家安康！"],"anchors":[[-0.12,0.29],[-0.08,0.29],[0.11,0.25]],"frames":[[23,10,382,383],[427,10,396,383],[835,23,390,376],[25,421,380,383],[422,420,399,385],[829,419,408,385],[19,844,386,404],[410,842,396,407],[812,844,411,397]],"tier":"史诗"},{"key":"lion","name":"舞狮羊","image":"assets/lion.png","ink":"#cf4914","paper":"#ffca8a","clue":["听见锣鼓声，找找羊群里","那顶一颠一颠的醒狮头。"],"story":["戴上红红的醒狮头，","它要给整条街拜年！"],"title":"醒狮献瑞","blessing":["愿你鸿运当头，","万事胜意！"],"frames":[[60,13,307,378],[475,12,295,378],[890,12,307,375],[58,426,293,379],[475,426,291,373],[886,428,319,382],[61,847,300,384],[475,847,296,389],[852,856,354,351]],"tier":"史诗"},{"key":"yuanbao","name":"元宝羊","image":"assets/yuanbao.png","debut":1,"ink":"#09634e","paper":"#b2ead4","clue":["听见铜钱叮当响了吗？","找找背上那只金色的小船。"],"story":["它把月光攒成一只金元宝，","天一亮就背来给你拜年。"],"title":"金玉满堂","blessing":["愿你福气满满，","日子金灿灿！"],"anchors":[[-0.11,0.3],[-0.09,0.29],[0.19,0.29]],"frames":[[33,29,351,346],[443,31,362,354],[853,46,363,341],[36,432,352,353],[447,441,358,351],[856,438,365,354],[28,853,360,380],[430,854,373,388],[837,863,388,347]],"tier":"史诗"},{"key":"firecracker","name":"鞭炮羊","image":"assets/firecracker.png","debut":2,"ink":"#b12122","paper":"#ffb9ab","clue":["头顶红绸结，身披一串红，","一路噼里啪啦跑进新年。"],"story":["它把第一声春雷藏进红纸里，","一蹦一跳，叫醒了整条街。"],"title":"爆竹迎春","blessing":["愿你岁岁平安，","开年好事连连！"],"anchors":[[-0.11,0.3],[-0.09,0.29],[0.18,0.28]],"frames":[[35,39,364,334],[448,49,358,337],[856,63,370,326],[41,442,346,343],[450,447,354,343],[857,447,365,343],[34,865,349,366],[428,864,359,377],[837,876,391,333]],"tier":"史诗"},{"key":"tangyuan","name":"汤圆羊","image":"assets/tangyuan.png","ink":"#214eab","paper":"#b7ddff","clue":["青花小碗晃呀晃，","三颗小圆子正冲你笑呢。"],"story":["它绕着庙会跑了三圈，","碗里的汤圆还冒着热气。"],"title":"团团圆圆","blessing":["愿你岁岁有团圆，","碗里心里都甜甜！"],"anchors":[[-0.1,0.29],[-0.07,0.28],[0.17,0.27]],"frames":[[34,26,342,346],[448,32,341,352],[855,39,342,348],[45,446,333,340],[448,440,337,350],[857,434,354,355],[50,858,334,375],[439,844,353,398],[843,849,370,361]],"tier":"史诗"},{"key":"plum","name":"梅花羊","image":"assets/plum.png","ink":"#972754","paper":"#e6c8f1","clue":["紫云上探出一枝红梅，","花瓣正随风飘落。"],"story":["它从雪地里捎来一枝梅，","把第一朵春天别在角上。"],"title":"喜上眉梢","blessing":["愿你抬头见喜，","一路花开迎春！"],"anchors":[[-0.11,0.3],[-0.09,0.3],[0.18,0.29]],"frames":[[33,5,372,368],[446,14,357,370],[849,39,375,345],[46,422,356,365],[449,422,361,367],[857,422,362,368],[45,850,340,382],[430,842,358,399],[838,856,385,353]],"tier":"史诗"},{"key":"opera","name":"变脸羊","image":"assets/opera.png","ink":"#842139","paper":"#ffccab","clue":["红披风一甩，锣鼓一响，","套住它，瞧瞧脸谱怎么变！"],"story":["红脸跑堂，蓝脸过招，","等你赢了，才亮出金脸。"],"title":"万象更新","blessing":["愿你转身逢喜，","抬头见新春！"],"anchors":[[-0.08,0.28],[-0.1,0.28],[0.2,0.28]],"frames":[[33,7,352,368],[445,13,354,371],[867,35,351,350],[39,424,351,380],[430,424,368,379],[862,425,377,378],[33,843,340,403],[434,835,320,411],[820,853,408,361]],"tier":"史诗"},{"key":"hawthorn","name":"糖葫芦羊","image":"assets/hawthorn.png","ink":"#bc2346","paper":"#ffd0df","clue":["三颗红果排成串，","亮晶晶的糖衣在闪光。"],"story":["它背着最后一串糖葫芦，","说最甜的那颗要留给你。"],"title":"甜甜蜜蜜","blessing":["愿你日子甜如蜜，","好事一串串！"],"anchors":[[-0.1,0.29],[-0.07,0.29],[0.18,0.29]],"frames":[[33,9,349,367],[444,10,359,373],[850,13,358,370],[42,423,337,361],[452,419,338,372],[854,422,358,368],[39,852,345,382],[433,838,344,404],[838,850,369,360]],"tier":"史诗"},{"key":"kite","name":"纸鸢羊","image":"assets/kite.png","ink":"#12656b","paper":"#abedde","clue":["一只花燕子逆风飞，","线的另一头拴着谁？"],"story":["它把心愿写在燕子尾巴上，","一放手，春风就来收信了。"],"title":"春风得意","blessing":["愿你乘着春风，","飞向心之所往！"],"anchors":[[0,0.21],[-0.07,0.2],[0.08,0.21]],"frames":[[47,9,356,376],[456,9,341,370],[860,9,354,366],[41,415,348,379],[437,411,358,379],[857,409,370,381],[17,815,374,408],[429,810,367,418],[840,832,390,335]],"tier":"史诗"},{"key":"drum","name":"腰鼓羊","image":"assets/drum.png","ink":"#a72710","paper":"#ffbc8e","clue":["一面小鼓挂在腰间，","找找头顶跳动的红绒球。"],"story":["它把脚步编成了鼓点，","敲得整条街都跟着跳起来。"],"title":"鼓舞新春","blessing":["愿你鼓足勇气，","天天都有好消息！"],"anchors":[[0,0.21],[-0.07,0.2],[0.08,0.21]],"frames":[[54,12,338,373],[470,14,337,371],[865,13,346,367],[61,406,343,379],[463,404,321,380],[863,399,351,385],[37,805,351,410],[440,806,364,414],[851,819,381,346]],"tier":"史诗"},{"key":"ruyi","name":"如意羊","image":"assets/ruyi.png","ink":"#087158","paper":"#aaf2d2","clue":["金边绿玉弯弯，","像朵小云趴在肩上。"],"story":["它捡到一朵翡翠色的云，","请玉匠琢成了小如意。"],"title":"万事如意","blessing":["愿你心中所盼，","一件件都如愿！"],"anchors":[[0,0.18],[-0.055,0.19],[0.06,0.18]],"frames":[[49,25,321,363],[465,28,300,360],[865,27,332,353],[59,433,311,354],[459,436,323,350],[859,434,348,354],[32,834,345,386],[441,831,326,391],[842,841,387,330]],"tier":"史诗"},{"key":"xijie","name":"喜结羊","image":"assets/xijie.png","ink":"#a21a39","paper":"#ffbdc1","clue":["一根红绳绕出花，","两束流苏跟着跑。"],"story":["它把全家的笑声编进红绳，","打成一个团圆的中国结。"],"title":"喜事连连","blessing":["愿你年年有喜，","岁岁都团圆！"],"anchors":[[0,0.18],[-0.055,0.19],[0.06,0.18]],"frames":[[52,32,315,338],[466,32,297,344],[865,32,335,346],[57,426,315,350],[460,426,322,358],[864,425,345,360],[35,830,352,388],[438,831,334,388],[850,842,377,334]],"tier":"史诗"}];
const epicByKey=Object.fromEntries(epics.map(e=>[e.key,e]));
// 其余五色的奔跑图集和按需生成的挣扎、结算帧共用色阶。
const tintRGB=[0,0,0];
function rgbWool(r,g,b){
  tintRGB[0]=r;tintRGB[1]=g;tintRGB[2]=b;return tintRGB
}
function woolTint(key,r,g,sat){
  const depth=Math.min(1,sat/133);
  if(key==='sesame')return rgbWool(r*(1-.87*depth),r*(1-.83*depth),r*(1-.77*depth));
  if(key==='qingtuan')return rgbWool(g+.05*sat,r-.16*sat,Math.max(.05*r,g-.69*sat));
  if(key==='mint')return rgbWool(g-.07*sat,r-(.41-.31*r/255)*sat,g+.64*sat);
  if(key==='chestnut'){
    const d=Math.min(1,sat/145);
    return rgbWool(r*(1-.47*d),g*(1-.53*d),g*(1-.72*d))
  }
  return rgbWool(g+.50*sat,g-.015*sat,r-.03*sat)
}

'use strict';
// 所有奔跑帧直接取图。三种高亮色的姿态也在构建时生成，完全绕开宿主像素读写。
const woolAssets={"salt":"assets/salt.png","custard":"assets/custard.png","kumquat":"assets/kumquat.png","sesame":"assets/sesame.png","qingtuan":"assets/qingtuan.png","mint":"assets/mint.png","taro":"assets/taro.png","chestnut":"assets/chestnut.png"},woolSheets={},woolFrames=new Map();
let poseSheet,poseOwner;
function makeWoolSheet(cols,rows,cw,ch){
  const sheet=document.createElement('canvas');
  sheet.width=cols*cw;sheet.height=rows*ch;
  return sheet
}
function ordinaryFrame(key,index,pose){
  const token=key+':'+(pose?'p':'r')+index;
  if(woolFrames.has(token))return woolFrames.get(token);
  const white=key==='white';
  const [x,y,w,h,ax,ay]=pose?(white?frames[index+3]:pinkPoses[index]):
      (white?frontFrames[index]:pinkStride[index]);
  const frame={img:pose?(white?atlas:pinkPose):(white?front:pinkRun),
    box:[x,y,w,h],anchor:ax?[ax-x-w/2,ay-y-h/2]:null};
  if(woolAssets[key]){
    const dx=1+(pose?(index%3)*448:index*488);
    const dy=1+(pose?Math.floor(index/3)*444:0);
    if(!pose||key==='salt'||key==='custard'||key==='kumquat'){
      frame.img=woolSheets[key];frame.box=[dx,dy+(pose?508:0),w,h]
    }else{
      if(!poseSheet){
        poseSheet=makeWoolSheet(3,2,448,444)
      }
      if(poseOwner!==key){
        if(poseOwner)for(let j=0;j<6;j++)woolFrames.delete(poseOwner+':p'+j);
        poseOwner=key
      }
      const ctx=poseSheet.getContext('2d',{willReadFrequently:true});
      ctx.clearRect(dx,dy,w,h);ctx.drawImage(pinkPose,x,y,w,h,dx,dy,w,h);
      const pixels=ctx.getImageData(dx,dy,w,h),d=pixels.data;
      const byte=v=>Math.max(0,Math.min(255,Math.round(v)));
      for(let i=0;i<d.length;i+=4){
        const r=d[i],g=d[i+1],b=d[i+2],sat=r-g;
        if(!d[i+3]||b<=g||sat<4)continue;
        const mix=Math.min(1,(b-g)/Math.max(4,sat*.112));
        const rgb=woolTint(key,r,g,sat);
        d[i]=byte(r+mix*(rgb[0]-r));d[i+1]=byte(g+mix*(rgb[1]-g));d[i+2]=byte(b+mix*(rgb[2]-b))
      }
      ctx.putImageData(pixels,dx,dy);
      frame.img=poseSheet;frame.box=[dx,dy,w,h]
    }
  }
  woolFrames.set(token,frame);return frame
}

'use strict';
// 页面和单文件版共用同一套逻辑。时间以秒为单位，坐标以 720 宽竖屏为基准。
const canvas=document.querySelector('canvas');
let c=canvas.getContext('2d',{alpha:false});
const loadEl=document.querySelector('#load');
const ready=dy.deferFeedReady();
const W=720, M=360, pi=Math.PI, tau=2*pi, sin=Math.sin, cos=Math.cos;
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), lerp=(a,b,t)=>a+(b-a)*t;
const smooth=t=>t*t*(3-2*t), ease=t=>1-(1-clamp(t))**3;
// 保留跑速和套空时长，按级别缩短命中窗口，连点满条仍然直接捕获。
const rules={speed:840/5.5,gap:140,hit:35,flight:.23,miss:.6,initial:59,decay:17,tap:6.1,limit:2.5,points:10};
const levels={
  normal:rules, special:rules,
  epic:{hit:32,initial:49,tap:5.1,decay:14,limit:3.5,points:50},
  legend:{hit:29,initial:40,tap:3.95,decay:10,limit:4,points:100}
};
const level=()=>levels[S.target?.kind]||rules;
const assets={background:'assets/fair.jpg',atlas:'assets/lamb.png',front:'assets/front.png',pinkRun:'assets/pinkrun.png',pinkPose:'assets/pinkpose.png',aries:'assets/aries.png',galaxy:'assets/galaxy.jpg'};
const clips={music:'assets/fair.mp3',swing:'assets/swing.mp3',pull:'assets/pull.mp3',win:'assets/win.mp3',dance:'assets/music-3.5s-f4158c1d7341.mp3',celestial:'assets/music-6.4s-18f810f8aa5d.mp3'};
let H=1280,dpr=1,base=0,loopY=0,scene,atlas,front,pinkRun,pinkPose,aries,galaxy,clock=0,loaded=false;
const wishes=['喜气洋洋！','羊年大吉！','福气满满！','一帆风顺！','三羊开泰！','好事成双！','万事顺遂！','平安喜乐！','心想事成！','天天好运！','笑口常开！','新年快乐！','顺风顺水！','甜甜蜜蜜！','大吉大利！','顺顺利利！','节节高升！','团团圆圆！'];
const S={phase:'idle',began:0,score:0,target:null,power:70,tug:-2,taps:0,wish:-1,tries:0,hitCount:0,missAt:-4,
         castAngle:0,delay:0,scoreAt:-2};
try{S.score=clamp(parseInt(localStorage.getItem('newyear.stars.score'),10)||0,0,99999990)}catch{}
const flock=[], sparks=[], dust=[], paper=[], rings=[];
// 每 100 个正常出场位为一轮。每 25 位中段有 1 只传说，相邻传说之间至多 28 只。
let uid=0;
const schedule=[],returning=[],lastSeen={},epicBag=[];
const recentNormals=[],recentSlots=[];
function makeSchedule(){
  const deck=[],short=Math.floor(Math.random()*4);
  for(let part=0;part<4;part++){
    const segment=Array(25).fill('normal'),count=part===short?7:8;
    segment[10+Math.floor(Math.random()*5)]='legend';
    for(let j=0;j<count;j++){
      const slots=[];
      for(let k=Math.floor(j*25/count);k<Math.floor((j+1)*25/count);k++)
        if(segment[k]==='normal')slots.push(k);
      segment[slots[Math.floor(Math.random()*slots.length)]]='epic'
    }
    deck.push(...segment)
  }
  return deck
}
function chooseKey(kind){
  const tier={normal:'普通',epic:'史诗',legend:'传说'}[kind];
  let keys=entries.filter(e=>e.tier===tier).map(e=>e.key);
  if(kind==='normal'){
    // 同时避开最近四种普通羊和同屏七个相邻位置，后者包含其他品质。
    keys=keys.filter(k=>!recentNormals.includes(k)&&!recentSlots.includes(k))
  }else{
    if(kind==='epic'){
      if(!epicBag.length)epicBag.push(...keys);
      keys=epicBag.slice()
    }
    if(keys.length>1&&(kind==='epic'||keys.every(k=>!!catches[k])||keys.every(k=>!catches[k])))
      keys=keys.filter(k=>k!==lastSeen[kind])
  }
  const weights=keys.map(k=>catches[k]?1:1.5);
  let r=Math.random()*weights.reduce((n,w)=>n+w,0);
  const key=keys.find((k,i)=>(r-=weights[i])<0)||keys[0];
  if(kind==='epic')epicBag.splice(epicBag.indexOf(key),1);
  if(kind==='normal'){
    recentNormals.push(key);
    if(recentNormals.length>4)recentNormals.shift()
  }
  recentSlots.push(key);
  if(recentSlots.length>7)recentSlots.shift();
  lastSeen[kind]=key;
  return key
}
// 彩蛋条件单独判断，不消耗常规出场位，不参与防重复的历史计数。
let yearTaps=0,yearStart=-10,blockPending=false;
function tapYear(){
  if(blockPending||flock.some(a=>a.key==='block')||returning.some(a=>a.key==='block'))return;
  if(!yearTaps||clock-yearStart>1.6){yearStart=clock;yearTaps=0}
  if(++yearTaps<3)return;
  yearTaps=0;blockPending=true;
  tell('叮！有只特别的小羊从右边来了');playSound('win',.62)
}
const secretEvents=[{ready:()=>blockPending,take:()=>{
  blockPending=false;return {key:'block',kind:'special'}
}}];
function nextArrival(){
  for(const event of secretEvents){
    if(event.ready())return event.take()
  }
  return nextRegular()
}
function nextRegular(){
  if(returning.length)return returning.shift();
  if(!schedule.length)schedule.push(...makeSchedule());
  const kind=schedule.shift();
  return {kind,key:chooseKey(kind)}
}
function makeLamb(x,a=nextArrival()){
  return {...a,x,id:++uid,step:Math.random()*.53,rate:.53+Math.random()*.055}
}
function resetFlock(){
  // 先排右侧，预看之后四位，再倒序填充左侧陪衬。预看只入队一次，不消耗/重抽原有队列。
  flock.length=0;
  for(let i=1;i<=3;i++)flock.push(makeLamb(M+i*rules.gap));
  const upcoming=Array.from({length:4},nextRegular);
  returning.unshift(...upcoming);
  const neighbors=[...flock,...upcoming].map(a=>a.key);
  const colors=entries.filter(e=>e.tier==='普通').map(e=>e.key);
  for(let i=0;i>=-3;i--){
    const pool=colors.filter(k=>!neighbors.includes(k));
    const key=pool[Math.floor(Math.random()*pool.length)];
    flock.unshift(makeLamb(M+i*rules.gap,{kind:'normal',key}));
    neighbors.unshift(key);neighbors.pop()
  }
}
function preserveUpcoming(target){
  const ahead=flock.filter(a=>a.x>target.x).map(({key,kind})=>({key,kind}));
  returning.unshift(...ahead)
}

// 积分只来源于捕获。累计积分保留，已兑换的唯一物品决定余额。
const goods=[
  {id:'jade',name:'翡翠绳',cost:300,colors:['#064c45','#089676','#7cffe7']},
  {id:'peach',name:'桃花绳',cost:500,colors:['#8d1444','#ef4681','#ffd3de']},
  {id:'gold',name:'黄金绳',cost:888,colors:['#853509','#f29308','#fffa9d']},
  {id:'prism',name:'七彩流光绳',cost:1688,colors:['#46306c','#bc69f1','#bafaff']},
  {id:'night',name:'花灯夜景',cost:2027}
];
const shop={open:false,confirm:'',message:'',owned:new Set(),night:false};
const shopKey='newyear.stars.shop';
const ropeItem=id=>goods.find(g=>g.colors&&g.id===id);
function restoreShop(data){
  if(!data||!Array.isArray(data.owned))return;
  shop.owned=new Set(goods.filter(g=>data.owned.includes(g.id)).map(g=>g.id));
  shop.night=shop.owned.has('night')&&data.night===true;
  shop.confirm='';
}
try{restoreShop(JSON.parse(localStorage.getItem(shopKey)))}catch(e){console.warn('福铺存档读取失败',e)}
function balance(){
  return Math.max(0,S.score-goods.reduce((n,g)=>n+(shop.owned.has(g.id)?g.cost:0),0))
}
function saveShop(){
  try{
    localStorage.setItem(shopKey,JSON.stringify({owned:[...shop.owned],night:shop.night}));
    localStorage.setItem('newyear.stars.rope',rope);
    if(typeof Save!=='undefined')Save.schedule();
  }catch(e){shop.message='本次更换仅在当前页面生效';console.warn('福铺存档写入失败',e)}
}
// 绳索图鉴共十一款，花灯夜景保留独立开关，不占绳索收集进度。
const collection=[
  {id:'red'},{id:'aries',hint:'捕获白羊座'},{id:'dragon',hint:'捕获青龙羊'},
  {id:'paper',hint:'捕获剪纸羊'},{id:'time',hint:'捕获时间羊'},{id:'caishen',hint:'捕获财神羊'},{id:'yanhua',hint:'捕获烟花羊'},...goods
];
function visitShop(open){
  shop.open=open;shop.message='';shop.confirm=''
}
function backShop(){
  if(shop.confirm){shop.confirm='';shop.message='';return}
  visitShop(false)
}
function ownedItem(g){
  return g.id==='red'||(g.cost?shop.owned.has(g.id):!!catches[g.id])
}
function itemName(g){return ropes[g.id]||g.name}
function selectGood(g,confirmed=false){
  const owned=ownedItem(g);
  if(!owned){
    if(g.hint){shop.message=g.hint+'，解锁'+itemName(g);return}
    if(balance()<g.cost){shop.confirm='';shop.message='再攒 '+(g.cost-balance())+' 分就能兑换'+g.name;return}
    if(!confirmed||shop.confirm!==g.id){shop.confirm=g.id;shop.message='';return}
    shop.owned.add(g.id)
  }
  shop.confirm='';
  if(g.id==='night')shop.night=!shop.night;
  else if(rope===g.id){shop.message='正在使用'+itemName(g);return}
  else rope=g.id;
  shop.message=(owned?'已切换至':'已兑换并使用')+(g.id==='night'&&!shop.night?'原版庙会':itemName(g));
  saveShop();playSound('win',.52)
}
function shopScale(){return Math.min(1,H*.765/1080)}
function itemPos(i){return {x:i%2?146:-146,y:-277+124*Math.floor(i/2)}}
// 确认键放在商品的另一列，防止双击商品直接扣分。
function confirmX(g){return collection.indexOf(g)%2?-115:115}
function pressShop(x,y){
  const k=shopScale(),px=(x-M)/k,py=(y-H*.535)/k;
  if(shop.confirm){
    const g=goods.find(g=>g.id===shop.confirm);
    if(Math.abs(py-95)<48&&Math.abs(px-confirmX(g))<105)selectGood(g,true);
    else if((Math.abs(py-95)<48&&Math.abs(px+confirmX(g))<105)||Math.abs(px)>266||Math.abs(py)>178)backShop();
    return
  }
  if(Math.hypot(px-264,py+465)<51||Math.abs(px)>325||Math.abs(py)>540){visitShop(false);return}
  for(let i=0;i<collection.length;i++){
    const p=itemPos(i);
    if(Math.abs(px-p.x)<=140&&Math.abs(py-p.y)<=59){selectGood(collection[i]);return}
  }
  shop.message=''
}
const rainbow=['#ff4358','#ff9220','#fff25c','#42ed8e','#4feaff','#858aff','#fa7ef5'];
function shopCord(g,w){
  const prism=g.id==='prism';
  paint(null,g.colors[0],w+4);paint(null,'#ffd976',w+1.5);
  paint(null,g.id==='yanhua'?skySilk():g.colors[1],w*.81);c.lineCap='butt';
  c.setLineDash([w*.78,w*.82]);
  paint(null,prism?rainbow[Math.floor(clock*5)%7]:g.colors[2],w*.72);
  paint(null,'#ffffce',w*.23);c.setLineDash([])
}
function charm(g){
  const [dark,mid,light]=g.colors;
  for(let s of [-1,1]){
    line([s*3,0,s*7,33],dark,6);line([s*3,0,s*7,33],mid,3);
    dot(s*7,33,5,'#ffda64')
  }
  if(g.id==='peach'){flower(0,0,23,mid,light)}
  if(g.id==='jade'){
    dot(0,0,22,dark);dot(0,0,19,'#ffdd79');dot(0,0,16,mid);dot(0,0,7,dark);dot(-8,-9,4,light)
  }
  if(g.id==='gold'){dot(0,0,22,dark);dot(0,0,19,light);dot(0,0,15,mid);rect(-6,-6,12,12,1,dark,light,2)}
  if(g.id==='prism'){
    for(let i=0;i<7;i++)dot(13*cos(tau*i/7),13*sin(tau*i/7),9,rainbow[i]);
    star(0,0,15,4,'#fffce4')
  }
}
function skyLamp(x,y,s){
  c.save();c.translate(x,y);c.scale(s,s);
  line([0,15,0,35],'#ffcc56',4);
  dot(0,0,24,'#9e180f',27);dot(0,0,21,'#ef411a',26);dot(0,0,12,'#ffa31c',25);
  for(const v of [-1,1])rect(-13,v*24-4,26,8,3,'#ffe282','#7b220a',2);
  star(0,0,10,4,'#fff1ad');c.restore()
}
function nightFair(){
  if(!shop.night)return;
  c.save();
  c.fillStyle='rgba(40,22,105,.24)';c.fillRect(0,0,W,H);
  for(let i=0;i<15;i++){
    const u=(clock*.029+i*.381)%1;
    const x=30+((i*199)%660)+12*sin(clock+i),y=H*(.36-.39*u);
    c.globalAlpha=clamp(Math.min(u,1-u)*7);
    glow(x,y,58,'255,124,19',.55);skyLamp(x,y,.28+.13*(i%4))
  }
  c.restore()
}
// 图标与图鉴共用实战的绳纹、吊坠。预览不会临时改写当前装备。
function ropeSample(id){
  c.save();c.rotate(-.34);
  c.beginPath();c.ellipse(0,-10,33,23,0,0,tau);cord(9,0,id);
  c.beginPath();c.moveTo(-10,12);c.quadraticCurveTo(-36,28,-14,38);cord(6,0,id);
  if(id==='caishen')for(let j=0;j<3;j++)caiCoin((j-1)*27,j===1?-33:-22,7);
  tassel(2,12,.17,.78,id);
  c.restore()
}
function itemCard(g,i){
  const {x,y}=itemPos(i);
  const night=g.id==='night',active=night?shop.night:g.id===rope,owned=ownedItem(g);
  const ink=active?'#106050':'#702906';
  c.save();c.translate(x,y);c.scale(1,.826);
  rect(-139,-65,278,135,21,'#b86c29');
  rect(-139,-69,278,135,21,active?'#d6f0d6':night?'#f4e5fc':'#fff6d8',active?'#147862':'#ce8b35',4);
  rect(-132,-62,264,121,16,null,active?'#8ec8a2':'#efd098',2);
  c.save();c.translate(-72,-3);c.scale(1,1.15);
  dot(0,3,49,'#be782c');dot(0,0,49,'#ffda72');
  dot(0,0,45,night?'#302057':active?'#0f4e50':'#682d27');
  if(night)skyLamp(0,0,1.22);
  else ropeSample(g.id);
  c.restore();
  textAt(itemName(g),50,-32,32,ink,null,0,151,true);
  const label=active?(night?'关闭夜景':'使用中'):owned?(night?'开启夜景':'换上'):g.hint||g.cost+' 积分';
  if(active&&!night){
    rect(-13,3,128,54,27,'#10745d','#08554c',2);
    line([1,29,8,37,19,22],'#fff6be',5);
    textAt(label,63,31,26,'#fffad6',null,0,84)
  }else if(g.hint&&!owned){
    textAt(label,51,31,26,'#86441e',null,0,144)
  }else if(!owned&&balance()<g.cost){
    rect(-18,3,139,55,27,'#fbe0ad','#deae6c',2);
    textAt(label,51,31,26,'#86441e',null,0,126)
  }else redButton(51,30,140,55,label);
  c.restore()
}
function drawShop(){
  c.save();c.fillStyle='rgba(29,7,25,.69)';c.fillRect(0,0,W,H);
  c.translate(M,H*.535);const k=shopScale();c.scale(k,k);
  rect(-317,-466,634,989,42,'#671517','#481014',8);
  rect(-313,-477,626,990,38,'#ad1713','#ffcc5f',7);
  rect(-298,-407,596,902,27,gradient(-407,902,'#fff1c6','#ffd389'),'#842b0b',4);
  rect(-220,-532,440,129,32,gradient(-532,129,'#ee4b1d','#960c0c'),'#ffce64',6);
  for(let side of [-1,1])ruyi(side*161,-445,-side*.39);
  goldText('绳索图鉴',0,-465,65,283,true);
  redButton(264,-465,71,71);textAt('×',264,-467,54,'#fff1ac');
  textAt('已收集 '+availableRopes().length+' / '+(collection.length-1),-147,-371,31,'#802609',null,0,245,true);
  star(30,-371,20,5,'#ffbc22','#a64c11');
  textAt('可用 '+balance(),159,-370,31,'#872c0c',null,0,205,true);
  collection.forEach(itemCard);
  textAt(shop.message||'点绳索换装  ·  用积分兑换新外观',0,432,29,'#76270b',null,0,551,true);
  textAt('累计积分 '+S.score+'   ·   外观不影响捕获难度',0,471,23,'#885123',null,0,536);
  if(shop.confirm){
    const g=goods.find(g=>g.id===shop.confirm);
    c.fillStyle='rgba(31,8,10,.62)';c.fillRect(-M/k,-H*.535/k,W/k,H/k);
    rect(-267,-179,534,358,29,'#fff3cc','#8e2314',9);
    rect(-258,-170,516,340,24,null,'#da932e',4);
    textAt('兑换'+g.name+'？',0,-101,45,'#862511',null,0,452,true);
    textAt('花费 '+g.cost+' 积分，兑换后立即使用',0,-37,29,'#793307',null,0,472);
    textAt('剩余积分 '+(balance()-g.cost),0,10,27,'#116154');
    const cx=confirmX(g);
    rect(-cx-99,58,198,74,37,'#f4d599','#c98432',3);
    textAt('取消',-cx,96,34,'#6b3010');
    redButton(cx,95,198,74,'确认兑换')
  }
  c.restore()
}

const savedKey='newyear.stars.catches';
const ropes={red:'新春红绳',dragon:'青龙祥云绳',aries:'星辰绳',paper:'如意剪纸绳',time:'时光流转绳',caishen:'招财进宝绳',yanhua:'璀璨烟花绳'};
for(const g of goods)if(g.colors)ropes[g.id]=g.name;
const availableRopes=()=>Object.keys(ropes).filter(k=>k==='red'||(ropeItem(k)?shop.owned.has(k):catches[k]));
let catches={},rope='red',notice='',noticeAt=-10,firstUnlock='';
// 已下架的绳索回退到初始装备。老存档的积分和捕获记录保留，图鉴只统计在册角色。
function restoreRope(id){
  if(availableRopes().includes(id))rope=id;
  else if(id&&!Object.prototype.hasOwnProperty.call(ropes,id)){
    rope='red';
    try{localStorage.setItem('newyear.stars.rope',rope)}catch{}
  }
}
let dragon,dragonSea,paperRam,timeRam;
clips.snip='assets/snip.mp3';clips.bell='assets/bell.mp3';
clips.dragon='assets/music-6.4s-3abbdcf6ece9.mp3';
try{
  catches=JSON.parse(localStorage.getItem(savedKey))||{};
  const preferred=localStorage.getItem('newyear.stars.rope')||(localStorage.getItem('newyear.stars.blue')==='1'?'aries':'red');
  restoreRope(preferred);
}catch{}
function phase(p,words=''){S.phase=p;S.began=clock}
const age=()=>clock-S.began;
const canThrow=()=>S.phase==='idle';
function currentPower(t=age()){const r=level();return clamp(r.initial+r.tap*S.taps-r.decay*Math.min(r.limit,t),0,100)}
function strike(){
  S.tries++;S.castAngle=clock*6.7;
  phase('throw');playSound('swing',.98)
}
function contact(){
  // 检测真正落圈那一帧。左右判定宽度相同，修正显示帧与逻辑落点间的小数时间差。
  const lag=age()-rules.flight;
  const d=a=>Math.abs(a.x+rules.speed*lag-M);
  let a=flock.reduce((l,r)=>d(l)<d(r)?l:r);
  if(d(a)>levels[a.kind].hit){
    phase('miss');S.began-=lag;
    puff(M,base-7,12);playSound('pull',.46,.76);return;
  }
  preserveUpcoming(a);S.lastKick=-1;S.hitCount++;S.target=a;S.origin=a.x;S.entry=project(a.x+rules.speed*lag);S.taps=0;S.tug=-2;S.power=level().initial;
  phase('fight',entries.find(e=>e.key===a.key).name+'，疯狂点击，抓住它！');S.began-=lag;
  puff(S.entry.x,S.entry.floor,10);playSound('pull',1,1.12);
}
function finish(won){
  if(won){
    S.score+=level().points; S.scoreAt=clock;
    const k=S.target.key;
    firstUnlock=S.target.kind==='legend'&&!catches[k]?k:'';
    if(!catches[k])book.fresh.add(k);
    catches[k]=(catches[k]||0)+1;
    try{localStorage.setItem(savedKey,JSON.stringify(catches))}catch{}
    try{localStorage.setItem('newyear.stars.score',String(S.score))}catch{}
    Save.schedule();
    const epic=epicByKey[k];
    if(S.target.kind!=='normal'){
      if(book.open)closeBook();
      const cue=legendCues[k];
      phase('blessing',cue?'2027，'+cue.lines.join(''):k==='dragon'?'青龙献瑞。2027，愿你乘风而起，扶摇直上九万里！':k==='aries'?'星辰赐福。2027，愿你如星辰般闪耀，奔赴属于自己的光芒！':epic.title+'。'+epic.blessing.join(''));
      setMusic(cue ? .16 : .02);
      S.chimed=false;
      fanfare=k==='time'?null:playSound(cue?.clip||(k==='dragon'?'dragon':k==='aries'?'celestial':'dance'),.96)||playSound('win',.84);
      sparks.length=0;rings.length=0;dust.length=0;
      if(epic){S.fired=false;firework(140,135,98);firework(565,145,106)}
      return;
    }
    S.wish=(S.wish+1+Math.floor(Math.random()*(S.wish<0?wishes.length:wishes.length-1)))%wishes.length;
    if(catches[k]===1){
      if(k==='salt')S.wish=wishes.indexOf('顺风顺水！');
      if(k==='custard')S.wish=wishes.indexOf('甜甜蜜蜜！');
      if(k==='kumquat')S.wish=wishes.indexOf('大吉大利！');
      if(k==='chestnut')S.wish=wishes.indexOf('顺顺利利！');
      if(k==='sesame')S.wish=wishes.indexOf('节节高升！');
      if(k==='qingtuan')S.wish=wishes.indexOf('团团圆圆！');
    }
    book.wishes[k]=wishes[S.wish];
    try{localStorage.setItem('newyear.stars.wishes',JSON.stringify(book.wishes))}catch{}
    phase('win',wishes[S.wish]+' 加10分，当前'+S.score+'分');
    playSound('win',.85);burst(M-181,base-110,24);burst(M+181,base-110,24);firework(155,140,87);firework(566,119,78)
  }else{
    phase('escaped','小羊挣脱了');playSound('swing',.75,1.27);puff(M,base,12)
  }
}
function tell(msg){notice=msg;noticeAt=clock}
function reset(){
  const unlock=S.phase==='blessing'&&firstUnlock;
  if(S.phase==='blessing'){
    if(fanfare)fanfare.stop();fanfare=null;setMusic(.39);
    sparks.length=0;nextSpark=clock+1.4;
  }
  phase('idle');S.target=null;resetFlock();
  if(unlock){firstUnlock='';tell('已解锁'+ropes[unlock]+' · 点绳索图标换装')}
}
function press(x,y){
  if(Host.isFeed() || !loaded || document.hidden)return;
  dirty=true;audioStart();
  if(shop.open){pressShop(x,y);return}
  if(!book.open&&canThrow()&&Math.hypot(x-213,y-hudY())<53){visitShop(true);return}
  if(book.open){bookPress(x,y);return}
  if(S.phase!=='blessing'&&Math.abs(x-78)<64&&Math.abs(y-hudY())<47){
    openBook();return
  }
  if(S.phase==='blessing'){
    if(age()>.4&&Math.hypot(x-M,y-H*.922)<54)reset();
    return;
  }
  if(canThrow()){
    if(Math.abs(x-M)<62&&Math.abs(y-H*.194)<34){tapYear();return}
    yearTaps=0;strike();return
  }
  if(S.phase==='fight'){
    S.taps++;S.tug=clock; S.power=currentPower();
    playSound('pull',1,1+Math.min(14,S.taps)*.045);
    rings.push({x,y,t:clock});
    if(S.power>=100)finish(true)
  }else if((S.phase==='win'||S.phase==='escaped')&&Math.hypot(x-(M+181),y-(resultY()-36))<42){
    reset();
  }
}
// 信息流的点击、滑动和切页均交给宿主。详情页才接收抛绳和连点。
canvas.addEventListener('pointerdown',e=>{
  if(!Host.isDetail()||!Host.visible||!loaded||document.hidden)return;
  if(e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;
  const r=canvas.getBoundingClientRect();
  if(!(r.width>0&&r.height>0))return;
  e.preventDefault();
  press((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)
});
window.addEventListener('contextmenu',e=>e.preventDefault());
function update(dt){
  if(shop.open||(book.open&&S.phase==='idle'&&!book.replay))return;
  clock+=dt;
  if(book.replay&&entries[book.index].key==='time'&&!book.chimed&&clock-book.started>=midnight){
    book.chimed=true;book.sound=playSound('bell',.87)
  }
  if(S.phase==='blessing'&&S.target.key==='time'&&!S.chimed&&age()>=midnight){
    S.chimed=true;fanfare=playSound('bell',.87)
  }
  if(book.open&&book.replay&&S.phase==='idle')return;
  const p=S.phase;
  if(p==='idle'||p==='throw'||p==='miss'){
    for(const a of flock){
      const last=a.x;
      a.x-=rules.speed*dt;
      if(a.key==='yanhua'&&last>M+300&&a.x<=M+300&&!book.open){a.flare=clock;playSound('swing',.42,1.36)}
      if(a.key==='caishen'&&last>M+245&&a.x<=M+245&&!book.open)playSound('bell',.32,1.72)
    }
    while(flock[0].x<M-rules.gap*3.08)flock.shift();
    while(flock[flock.length-1].x+rules.gap<M+rules.gap*3.08)flock.push(makeLamb(flock[flock.length-1].x+rules.gap));
    if(p==='throw'&&age()>=rules.flight)contact();
    if(p==='miss'&&age()>=rules.miss-rules.flight){phase('idle','稍微提前一点抛绳');S.missAt=clock}
  }else if(p==='fight'){
    if(!timeStopped())for(const a of flock)if(a!==S.target)a.x+=(a.x<S.origin?-1:1)*dt*(640+age()*1250);
    S.power=currentPower();
    if(age()>=level().limit||S.power<=0){
      finish(Math.random()*100<S.power)
    }
  }else if(p==='blessing'){
    if(!epicByKey[S.target.key])return;
    if(age()>1.38&&!S.fired){S.fired=true;firework(155,117,99);firework(556,130,88)}
    if(age()>=3.5)reset()
  }else if(age()>=1){reset()}
  if(!timeStopped()&&clock>=nextSpark){
    firework(142+Math.random()*437,65+Math.random()*61,44+Math.random()*48);
    nextSpark=clock+2.4+Math.random()*2.1;
  }
}
// 优先响应抛绳和背景音乐。解码并发上限为 2，暖机后每种音频只保留一个缓冲区。
let ac,bank={},started=false,musicNode,musicGain,fanfare;
let musicLevel=.39,decoding=0,lastPull=-Infinity;
const audioQueue=['swing','music','pull','win','bell','dance','celestial','dragon','snip'];
const bgBoost=1.30,fxBoost=1.16;
function setMusic(v){
  musicLevel=v;
  if(!musicGain)return;
  musicGain.value=v*bgBoost;
}
function pumpAudio(){
  while(decoding<2&&audioQueue.length){
    const name=audioQueue.shift();
    decoding++;
    Promise.resolve().then(()=>fetch(clips[name])).then(r=>r.arrayBuffer())
      .then(b=>ac.decodeAudioData(b)).then(buf=>{
        bank[name]=buf;
        if(name==='music'&&!musicNode)musicNode=playSound(name,musicLevel);
        else if(name==='swing'&&S.phase==='throw'&&age()<.19)playSound(name,.94)
      }).catch(e=>{
        diagnostics.errors++;console.warn('声音载入失败',name,e.message)
      }).then(()=>{decoding--;pumpAudio()})
  }
}
function audioStart(){
  try{
    if(!ac){
      const AudioAPI=window.AudioContext||window.webkitAudioContext;
      if(!AudioAPI)return;
      ac=new AudioAPI();pumpAudio()
    }
    started=true
  }catch(e){diagnostics.errors++;console.warn('音频不可用',e.message)}
}
function playSound(name,volume=1,rate=1){
  if(!ac||!bank[name])return;
  // 只合并过密的拉绳声。每次点击的力量和点击反馈仍独立计算。
  if(name==='pull'){
    const now=performance.now();
    if(now-lastPull<75)return;
    if(now-lastPull<160)volume*=.8;
    lastPull=now
  }
  const node=ac.createBufferSource(),g=ac.createGain();
  node.buffer=bank[name];node.playbackRate.value=rate;
  node.loop=name==='music';
  if(node.loop)musicGain=g.gain;
  g.gain.value=volume*(node.loop?bgBoost:fxBoost);
  node.connect(g);g.connect(ac.destination);
  node.start();return node
}

// 按当前屏幕像素尺寸建立缓存。仅缓存静态图层，活动区域保持原有帧率。
const layers=new Map();
function layer(id,tag,x,y,w,h,draw){
  let item=layers.get(id);
  if(!item){
    item={sheet:document.createElement('canvas'),tag:null};layers.set(id,item)
  }
  const sheet=item.sheet,sx=canvas.width/W,sy=canvas.height/H;
  if(item.tag!==tag){
    const width=Math.ceil(w*sx),height=Math.ceil(h*sy);
    if(sheet.width!==width)sheet.width=width;
    if(sheet.height!==height)sheet.height=height;
    const main=c;
    try{
      c=sheet.getContext('2d');
      c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,width,height);c.save();
      c.setTransform(sx,0,0,sy,0,0);c.lineJoin=c.lineCap='round';c.imageSmoothingQuality='high';
      draw();item.tag=tag
    }finally{if(c)c.restore();c=main}
  }
  c.drawImage(sheet,x,y,sheet.width/sx,sheet.height/sy)
}
function background(){
  layer('fair',0,0,0,W,H,()=>c.drawImage(scene,0,0,W,H))
}
function topPanel(){
  const taps=clock-yearStart<=1.6?yearTaps:0;
  if(clock-S.scoreAt<.36){hud();return}
  layer('hud',balance()+'|'+taps+'|'+panelY(),0,0,W,H*.25+36,hud)
}
function toolsPanel(){
  if(S.phase==='blessing')return;
  const idle=canThrow();
  if(idle&&clock-noticeAt<2.4){bookButton();skinControl();return}
  const effect=rope==='prism'?Math.floor(clock*5)%7:rope==='yanhua'?Math.floor(clock*3)%6:0;
  const y=panelY(),top=Math.floor((y-58)*canvas.height/H)*H/canvas.height;
  const tag=[y,idle,book.fresh.size,rope,effect].join('|');
  layer('buttons',tag,0,top,280,118,()=>{
    c.translate(0,-top);bookButton();if(idle)skinControl()
  })
}
function actionBanner(label,y,w,h,sz){
  const width=w+84,height=h+28;
  layer('cta',label+'|'+w,M-width/2,y-height/2,width,height,()=>{
    c.translate(width/2-M,0);banner(label,height/2,w,h,sz)
  })
}
// 先绘制一次静止的页面。输入、切场景、云端合并或尺寸改变会使页面失效。
let staticView='',dirty=true;
function shouldPaint(){
  const frozen=shop.open||(book.open&&!book.replay&&S.phase==='idle');
  if(!frozen){staticView='';return true}
  const key=[inFeed(),panelY(),shop.open,shop.message,shop.confirm,shop.night,rope,
    book.page,book.index,book.tag,balance(),diagnostics.on].join('|');
  if(!dirty&&staticView===key)return false;
  dirty=false;staticView=key;return true
}
// 图鉴列表「已收集」连点五次开关。只统计持续动画的帧间隔，暂停和切后台不计入。
const diagnostics={on:false,taps:0,at:0,elapsed:0,frames:0,slow:0,peak:0,cpu:0,report:'采样中',errors:0};
function toggleStats(){
  const d=diagnostics,now=performance.now();
  if(now-d.at>1600){d.at=now;d.taps=0}
  if(++d.taps<5)return;
  d.taps=0;d.on=!d.on;d.report='采样中';resetStats();dirty=true
}
function resetStats(){
  const d=diagnostics;
  d.elapsed=d.frames=d.slow=d.peak=d.cpu=0
}
function sampleStats(delta,cost){
  const d=diagnostics;
  if(delta<=0)return;
  d.frames++;d.elapsed+=delta;d.cpu+=cost;d.peak=Math.max(d.peak,delta);
  if(delta>50)d.slow++;
  if(d.elapsed<2000)return;
  const fps=Math.round(1000*d.frames/d.elapsed);
  d.report=fps+' FPS  ·  最慢 '+Math.round(d.peak)+' ms  ·  超 50 ms '+d.slow+' 帧';
  console.info('[套福羊]',S.phase,d.report,'平均脚本耗时 ms',Math.round(d.cpu/d.frames*10)/10,
    '音频加载中',decoding,'音频错误',d.errors,'画布',canvas.width,canvas.height);
  resetStats()
}
function drawStats(){
  const y=H*.31;
  c.save();
  rect(77,y-26,566,88,12,'rgba(16,12,28,.87)');
  textAt(staticView?'性能检测已开启 · 回到庙会开始采样':diagnostics.report,M,y,24,'#fff4c1',null,0,538);
  const sound=ac?'音频已加载 '+Object.keys(bank).length+'/9 · 失败 '+diagnostics.errors:'音频未启动';
  textAt(sound,M,y+34,21,'#d3f6eb',null,0,538);
  c.restore()
}

const inFeed=()=>Host.isFeed(),panelY=()=>hudY();
function dot(x,y,r,color,ry=r){
  c.beginPath();c.ellipse(x,y,r,ry,0,0,tau);c.fillStyle=color;c.fill()
}
function gradient(y,h,...stops){
  const g=c.createLinearGradient(0,y,0,y+h);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g
}
function paint(fill,line,width=1){
  if(fill){c.fillStyle=fill;c.fill()}
  if(line){c.lineWidth=width;c.strokeStyle=line;c.stroke()}
}
function rect(x,y,w,h,r,fill,stroke,width=1){
  r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);
  c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();paint(fill,stroke,width)
}
function line(points,col,width){
  c.beginPath();c.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);paint(null,col,width)
}
function textAt(value,x,y,sz,fill,outline=null,thick=4,max=700,brush=false){
  c.save();
  c.font='900 '+sz+'px '+(brush?'"STKaiti","KaiTi","Kaiti SC",':'')+'"Microsoft YaHei","PingFang SC",sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  if(outline){c.strokeStyle=outline;c.lineWidth=thick;c.strokeText(value,x,y,max)}
  c.fillStyle=fill;c.fillText(value,x,y,max);c.restore()
}
function star(x,y,r,n,fill,stroke=null,angle=0){
  c.beginPath();
  for(let j=0;j<n*2;j++){const a=angle+pi*j/n-pi/2,d=j%2?r*(n===4 ? .28 : .55):r;c.lineTo(x+cos(a)*d,y+sin(a)*d)}
  c.closePath();paint(fill,stroke,2)
}
let nextSpark=2.2;
function firework(x,y,r){
  const col=['#ffe292','#ff9474','#ffdb98','#ffd3ca'][Math.floor(Math.random()*4)];
  // 保持每朵 25 个火星，把相近起始时间的轨迹合并为一条路径。
  const groups=Array.from({length:4},(_,i)=>({col,x,y,t:clock+i/40,points:[]}));
  for(let j=0;j<25;j++){
    const a=j/25*tau+Math.random()*.065,len=r*(j%2?.75:1);
    groups[j%4].points.push({dx:len*cos(a),dy:len*sin(a)})
  }
  sparks.push(...groups)
}
function sky(){
  const now=sceneClock();
  for(let i=sparks.length-1;i>=0;i--){
    const s=sparks[i],t=(now-s.t)/1.55;
    if(t>1){sparks.splice(i,1);continue}if(t<0)continue;
    const q=Math.max(0,t-.13),a=q*(2-q),b=t*(2-t);
    const y0=s.y+q*q*30,y1=s.y+t*t*30;
    c.globalAlpha=.9*(1-t*t);c.strokeStyle=s.col;c.lineWidth=1.9;c.beginPath();
    for(const p of s.points){
      c.moveTo(s.x+a*p.dx,y0+a*p.dy);c.lineTo(s.x+b*p.dx,y1+b*p.dy)
    }
    c.stroke();
    if(t<.86){
      c.fillStyle='#fff5bd';c.beginPath();
      for(const p of s.points){
        const x=s.x+b*p.dx,y=y1+b*p.dy;
        c.moveTo(x+2.3,y);c.arc(x,y,2.3,0,tau)
      }
      c.fill()
    }
  }
  c.globalAlpha=1
}
function puff(x,y,n){
  for(let j=0;j<n;j++)dust.push({x,y,t:clock,dx:Math.random()*100-50,dy:10+Math.random()*26,r:4+Math.random()*9})
}
function burst(x,y,n){
  for(let i=0;i<n;i++){
    const a=Math.random()*tau,v=100+Math.random()*360;
    paper.push({x,y,t:clock,dx:cos(a)*v,dy:-260+sin(a)*v*.64,angle:a,col:['#ffe16a','#fa5732','#fff4a1','#fd8d49'][i%4]})
  }
}
function effects(){
  for(let i=dust.length-1;i>=0;i--){
    const d=dust[i],a=(clock-d.t)/.41;
    if(a>=1){dust.splice(i,1);continue}
    c.globalAlpha=.65*(1-a);dot(d.x+d.dx*a,d.y-d.dy*a,d.r*(1+a),'#ffde9d')
  }
  for(let i=paper.length-1;i>=0;i--){
    const d=paper[i],a=(clock-d.t);
    if(a>=1){paper.splice(i,1);continue}
    c.globalAlpha=clamp(4*(1-a));
    const x=d.x+d.dx*a,y=d.y+d.dy*a+480*a*a;
    if(i%3===0)star(x,y,11,4,d.col,null,a*6);
    else{c.save();c.translate(x,y);c.rotate(a*10+d.angle);rect(-5,-7,10,14,2,d.col);c.restore()}
  }
  for(let i=rings.length-1;i>=0;i--){
    const a=(clock-rings[i].t)/.26;
    if(a>=1){rings.splice(i,1);continue}
    const {x,y}=rings[i];c.globalAlpha=1-a;c.beginPath();c.arc(x,y,15+42*a,0,tau);paint(null,'#fff4b2',5)
  }
  c.globalAlpha=1
}
// 九个姿势在同一张透明图上，裁框与绳结锚点按各自画面定义。
const frames=[
 [49,64,360,294],[448,69,361,308],[868,68,350,306],
 [45,440,345,351,220,702],[458,450,343,341,577,693],[851,449,366,345,994,693],
 [51,840,333,341],[447,858,347,342],[847,855,361,339]
];
const pinkPoses=[
  [71,39,415,440,282,364],[555,46,419,434,705,353],[1024,45,445,438,1207,353],
  [71,534,413,427],[546,545,428,431],[1032,549,438,421]
];
function sprite(id,x,bottom,w,tilt=0,flip=false){
  if(S.target.kind!=='normal')return rarePose(id,x,bottom,w,tilt);
  const {img,box,anchor}=ordinaryFrame(S.target.key,id-3,true);
  const [sx,sy,sw,sh]=box,k=w/sw,h=k*sh;
  c.save();c.translate(x,bottom-h/2);c.rotate(tilt);if(flip)c.scale(-1,1);
  c.drawImage(img,sx,sy,sw,sh,-w/2,-h/2,w,h);
  c.restore();
  if(anchor){
    const u=anchor[0]*k,v=anchor[1]*k;
    return [x+u*cos(tilt)-v*sin(tilt),bottom-h/2+u*sin(tilt)+v*cos(tilt)]
  }
}
function shadow(x,y,w){
  dot(x,y,w*.45,'rgba(68,22,18,.16)',w*.071);dot(x,y,w*.34,'rgba(79,26,17,.22)',w*.044)
}
// x 仍然是原有的匀速运动坐标。将每只羊的左右边界分别投影，让相邻羊自然让位。
// 画面中心的槽宽约 277，最外侧约 80。羊脚下的弧度由同一个槽宽决定。
const frontFrames=[
  [91,58,473,434],[665,77,477,469],
  [82,704,481,449],[677,658,464,501]
];
const pinkStride=[
  [91,57,474,436],[664,74,480,474],[82,704,485,450],[676,658,470,504]
];
function edge(t){return M+76*t+170*Math.tanh(1.36*t)}
function project(world){
  const u=(world-M)/rules.gap;
  const l=edge(u-.5),r=edge(u+.5),w=r-l;
  const focus=clamp((w-76)/201);
  return {x:(l+r)/2,w:w-2,floor:base-(1-focus)*H*.10,focus}
}
function run(a,flee){
  const view=project(a.x),{x,w,floor}=view;
  if(x+w*.55<0 || x-w*.55>W)return;
  const flip=flee&&a.x>S.origin;
  if(a.kind!=='normal')return specialWalk(a,view,flee,flip);
  const p=((sceneClock()+a.step)/(flee ? .285 : a.rate))%1;
  const id=p<.27?0:p<.51?1:p<.74?2:3;
  const jump=Math.max(0,cos(tau*(p-.075)));
  const {img,box}=ordinaryFrame(a.key,id,false);
  const [sx,sy,sw,sh]=box;
  // 让四帧的眼睛平顺起伏，前蹄落地时只在脚下扬尘。
  const h=w*sh/sw;
  const lift=jump*w*.092+(id===0?w*.044:0);
  const y=floor-lift;
  shadow(x,floor,w*(1-.15*jump));
  if(id!==a.last&&id===1)puff(x+(flip?-1:1)*w*.31,floor-2,2);
  a.last=id;
  c.save();c.translate(x,y-h/2);c.rotate(.038*sin(tau*p));
  if(flip)c.scale(-1,1);
  c.drawImage(img,sx,sy,sw,sh,-w/2,-h/2,w,h);
  c.restore()
}
// 红绳绘制使用同一条路径的暗边、绳芯、金线和高光。
function cord(w,shift=0,id=rope){
  const blue=id==='aries';
  c.save();
  if(ropeItem(id)){shopCord(ropeItem(id),w);c.restore();return}
  if(legendCues[id]){shopCord(legendCues[id],w);c.restore();return}
  if(id==='dragon'){
    paint(null,'#083a34',w+4);paint(null,'#ffd769',w+1);
    paint(null,'#007d6e',w*.79);
    c.lineCap='butt';c.setLineDash([w*.85,w*.95]);
    paint(null,'#61f5cc',w*.62);paint(null,'#fff7ad',w*.21);
    c.restore();return
  }
  paint(null,blue?'#45270e':'#5d1c11',w+3.5);paint(null,blue?'#f9ba3e':'#a61a0f',w);
  c.translate(-1,-2);paint(null,blue?'#1740ad':'#ff4f29',w*.65);
  c.lineCap='butt';c.setLineDash([w*.50,w*1.36]);
  paint(null,blue?'#ffec87':'#ffbe46',w*.98);paint(null,blue?'#e6ffff':'#ffe8a0',w*.45);
  c.setLineDash([]);c.restore();
}
function tail(x,y,bend,phaseOffset,thickness=10){
  c.beginPath();c.moveTo(x,y);const length=H+20-y;
  c.bezierCurveTo(x+bend,y+length*.39,M-1.1*bend,H-length*.31,M+9,H+20);
  cord(thickness,phaseOffset);
  if(rope==='yanhua')skyRopeTrail(x,y,bend,length)
}
function tassel(x,y,rot,k,id=rope){
  c.save();c.translate(x,y);c.rotate(rot);c.scale(k,k);
  if(ropeItem(id)){charm(ropeItem(id));c.restore();return}
  if(legendCues[id]){legendCharm(id);c.restore();return}
  if(id==='dragon'){jadeKnot();c.restore();return}
  if(id==='aries'){
    star(0,6,26,5,'#39230b');star(0,6,23,5,'#ffcd49');star(0,6,16,5,'#1747aa');star(0,5,9,4,'#9aefff');c.restore();return
  }
  for(let i=-3;i<=3;i++){
    line([i,7,i*3,43-Math.abs(i)],'#791008',4);
    line([i,7,i*3,41-Math.abs(i)],i%2?'#e63316':'#ff6941',2.6)
  }
  for(let i=0;i<4;i++){
    c.rotate(pi/2); c.beginPath();c.ellipse(0,-10,6,9,0,0,tau);
    paint(null,'#721507',8);paint(null,'#ed3821',4);
  }
  dot(0,0,6,'#ffe286');dot(0,16,6,'#ffbd33');dot(-2,14,2.5,'#fff9a0');c.restore()
}
function lasso(){
  const p=S.phase, t=age(), wind=clock*6.7;
  let x=M+8*cos(wind),y=loopY+6*sin(wind),rx=78,ry=22+7*cos(wind),tilt=.29*sin(wind),
      phaseOffset=-wind*57,swirl=1,bend=45*sin(wind+.6);
  if(p==='throw'){
    const q=clamp(t/rules.flight),f=smooth(q),a=S.castAngle;
    x=M+8*cos(a)*(1-q);y=lerp(loopY+6*sin(a),base-105,f)-sin(pi*q)*76;
    rx=lerp(78,128,q)+32*sin(pi*q);ry=lerp(22+7*cos(a),63,q);tilt=.29*sin(a)*(1-q);
    swirl=1-q;bend=38*sin(a+.6)*(1-q);phaseOffset=wind*25
  }else if(p==='miss'){
    const q=clamp(t/(rules.miss-rules.flight)),f=smooth(q);
    y=lerp(base-105,loopY,f)+sin(pi*q)*16;x=M+f*8*cos(wind);
    rx=lerp(128,78,f)-sin(q*pi)*23;ry=lerp(53,22+7*cos(wind),ease(q));tilt*=f;swirl=q;bend*=f
  }
  // 绳结绕椭圆运动，抛出时收向正中。
  const bearing=pi/2+wind,dx=rx*cos(bearing)*swirl,dy=ry*lerp(1,sin(bearing),swirl);
  const kx=x+cos(tilt)*dx-sin(tilt)*dy,ky=y+sin(tilt)*dx+cos(tilt)*dy;
  tail(kx,ky,bend,phaseOffset);
  dot(x,loopY+73,rx*.88,'rgba(52,22,14,'+(.13*swirl)+')',9);
  c.save();c.translate(x,y);c.rotate(tilt);
  c.beginPath();c.ellipse(0,0,rx,ry,0,0,tau);cord(10,phaseOffset);
  if(rope==='yanhua')skyLoop(rx,ry,wind);
  if(rope==='caishen')caiLoop(rx,ry,wind);
  for(let sign of [1,-1]){
    c.scale(-1,-1);
    for(let i=0;i<2;i++){
      c.globalAlpha=swirl*(.75+.22*cos(wind+sign));c.beginPath();
      const d=i*10;c.moveTo(-rx-d-16,4);c.quadraticCurveTo(-rx-10,-ry-d-14,-rx*.32,-ry-d-11);
      c.quadraticCurveTo(-rx-11,-ry-d-7,-rx-d-16,4);paint('#ffed98')
    }
  }
  c.restore();
  tassel(kx,ky,-.65*sin(bearing)*swirl,.91)
}
function tension(){
  const t=age(),approach=ease(t/.34),effort=Math.max(0,t-.33);
  const bump=Math.max(0,1-(clock-S.tug)/.18),power=(S.power-70)/100;
  const id=t<.32?3:sin(effort*16)<0?4:5;
  const x=lerp(S.entry.x,M,approach)+sin(effort*16)*11+sin(effort*30)*2;
  const bottom=lerp(S.entry.floor,base+H*.012+power*80,approach)+bump*15+sin(effort*24)*3;
  const w=lerp(S.entry.w,346+power*78,approach)+bump*14;
  shadow(x,bottom,w);
  const [kx,ky]=sprite(id,x,bottom,w,sin(effort*16)*.11);
  tail(kx,ky,5*sin(effort*24),t*10-S.taps*13,12);
  if(id===3){
    for(const s of [-1,1])line([x+s*w*.42,bottom-w*.8,x+s*w*.51,bottom-w*.89],'#ffe372',7)
  }else{
    for(const s of [-1,1]){
      for(let i=0;i<2;i++){
        const a=(effort*2+i*.52)%1;
        const dx=x+s*(w*.4+24+a*40),dy=bottom-w*.75-67*sin(pi*a);
        c.save();c.translate(dx,dy);c.rotate(s*.82);c.beginPath();c.moveTo(0,12);
        c.quadraticCurveTo(-15,-7,0,-10);c.quadraticCurveTo(15,-7,0,12);
        paint('#8be5ff','#305881',2);dot(-2,-5,2,'white');c.restore()
      }
    }
    if(Math.floor(effort*7)!==S.lastKick){S.lastKick=Math.floor(effort*7);puff(x-88,bottom,3);puff(x+89,bottom,3)}
  }
}
function resultY(){return Math.min(H*.39,base+H*.039-459)}
function result(){
  const t=age(),win=S.phase==='win';
  if(win){
    const y=base+.039*H-42*sin(clamp(t/.63)*pi);
    shadow(M,base+.044*H,337);sprite(6,M,y,320+sin(pi*clamp(t/.34))*28,.1*sin(t*11));
    for(const s of [-1,1]){star(M+s*169,base-145+s*44,15+sin(11*t+s)*4,4,'#fff395');star(M+s*142,base-178+s*44,6,4,'#fff6c7')}
  }else{
    const x=M-615*ease((t-.45)/.83);
    shadow(x,base+40,271);sprite(t<.36?7:8,x,base+36-16*Math.abs(sin(18*t)),270,.07*sin(t*25));
    if(t<.36)for(let i=0;i<3;i++)star(x+cos(i*tau/3+7*t)*117,base-247+sin(i*tau/3+7*t)*20,13,5,'#ffe265');
  }
}
// HUD and festival sign
const wine='#601811',snow='#fff1bc';
function plaque(x,y,w,h){
  rect(x-w/2,y-h/2+5,w,h,24,'#58100d','#47170c',4);
  rect(x-w/2,y-h/2,w,h,24,gradient(y-h/2,h,'#ffba3a','#ffe493','#ce6920'),'#762205',2);
  rect(x-w/2+5,y-h/2+5,w-10,h-10,20,gradient(y-h/2,h,'#e9441c','#ae1717','#870e13'),'#fff1a5',1.6)
}
function fairSign(){
  const heroY=H*.2365;
  textAt('新春套福羊',M,heroY+2,33,'#681509','#681509',4,161,true);
  textAt('新春套福羊',M,heroY,33,gradient(heroY-14,30,'#ffffbb','#ffd562','#ffad3b'),'#ffda76',.6,161,true);
  const yy=H*.194;
  rect(317,yy-13,86,26,13,'#86251a','#edaa4d',2);textAt('2027',360,yy,21,snow,null,0,75);
  if(yearTaps&&clock-yearStart<=1.6){
    for(let j=0;j<3;j++)rect(M-19+j*15,yy+17,9,9,1,j<yearTaps?'#fff68b':'#7a1714','#ffd983',1)
  }
}
function hudY(){
  const top=Host.snap?.safeArea?.top||0;
  const margin=top*H/(viewRect?.height||H)+44;
  return Math.max(H*.15,Math.min(margin,H*.18));
}
function hud(){
  fairSign();
  const sy=hudY();
  const scoreW=Math.max(121,74+balance().toString().length*18);
  const center=W-30-scoreW/2;
  rect(center-scoreW/2,sy-24,scoreW,52,26,'rgba(54,12,17,.82)','#ffce68',3);
  const z=32+10*Math.max(0,sin(pi*clamp((clock-S.scoreAt)/.35)));
  star(center-scoreW/2+23,sy,z,5,'#762813','#59170d',-.15);
  star(center-scoreW/2+23,sy-2,z-3,5,gradient(sy-z,z*2,'#fff9b5','#ffe151','#ff8d11'),'#ffc45e',-.15);
  textAt(balance(),center+19,sy+3,33,'#ffe6a2',null,0,scoreW-56)
}
function banner(label,y,w,h,sz){
  c.save();c.translate(M,y);
  for(let side of [1,-1]){
    c.save();c.scale(side,1);
    const x=w/2;
    c.beginPath();c.moveTo(x-32,0);c.lineTo(x+29,-h*.36);c.lineTo(x+16,2);
    c.lineTo(x+32,h*.43);c.lineTo(x-13,h*.31);c.closePath();
    paint('#b91d13','#702312',2);c.restore()
  }
  plaque(0,0,w,h);
  for(let side of [-1,1])star(side*(w/2-25),0,8,4,'#ffdb68');
  textAt(label,0,3,sz,'#661008',null,0,w-69,true);
  textAt(label,0,0,sz,snow,'#ffe3a9',.95,w-69,true);
  c.restore()
}
function cross(){
  const x=M+181,y=resultY()-36;
  dot(x,y+3,29,'#561008');dot(x,y,28,'#ffcf6d');dot(x,y,24,'#a51712');
  line([x-9,y-9,x+9,y+9],snow,6);line([x+9,y-9,x-9,y+9],snow,6)
}
function guide(){
  const y=base+34+4*sin(5*clock);
  c.save();c.translate(M,y);c.globalAlpha=.92;
  for(let i=0;i<2;i++){
    line([-18,i*13,0,i*13-10,18,i*13],'#9b431a',8);line([-18,i*13-2,0,i*13-12,18,i*13-2],'#ffda75',5)
  }
  c.restore()
}
function controls(){
  if(Host.isFeed())return;
  if(S.phase==='idle'){
    if(clock-S.missAt<.90){
      textAt('套空啦！',M,base-332-19*(clock-S.missAt),37,'#fff1c9','#6f2b19',6,375,true)
    }
    if(!S.hitCount||clock-S.missAt<1.8||age()>5)actionBanner(clock-S.missAt<1.8?'提前一点抛绳':'点击屏幕抛绳',H*.883+4*sin(4*clock),322,72,39)
  }else if(S.phase==='fight'){
    const y=H*.786, remain=Math.max(0,level().limit-age()),x=104,w=512;
    const fraction=clamp(S.power/100);
    textAt(remain.toFixed(1)+' 秒',M,y-62,38,'#fff3c1','#632113',7);
    rect(x-7,y-34,w+14,71,35,'#f6a633','#611b0e',4);
    rect(x,y-27,w,54,27,'#591a17','#fff3ad',3);
    if(fraction>0)rect(x,y-27,w*fraction,54,27,gradient(y-27,54,'#ffed9d','#ffb936','#ff681c','#b7270f'));
    textAt(Math.min(99,Math.round(S.power))+'%',M,y+1,37,'#fffce3','#7b2515',6);
    textAt('疯狂点击！抓住它！',M,H*.873,43,'#ffea96','#611b12',9,500,true)
  }else if(S.phase==='win'||S.phase==='escaped'){
    const win=S.phase==='win';
    banner(win?wishes[S.wish]:'小羊跑啦！',resultY(),360,89,49);cross();
    if(win){
      const y=base+H*.129;
      star(301,y,31,5,'#ffca32','#813006');
      textAt('+10',397,y+3,63,'#ffdf67','#6c1c0c',9)
    }
  }
}
let viewRect;
function render(){
  drawGame();
  if(Host.isFeed())return;
  if(book.open&&book.replay){drawReplay();return}
  toolsPanel();
  if(book.open)drawBook();
  if(shop.open)drawShop()
}
function drawGame(){
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  if(!inFeed()&&book.open&&book.replay)return;
  background();
  if(S.phase==='blessing'){drawBlessing(S.target.key,age());return}
  nightFair();sky();topPanel();

  const hunt=['idle','throw','miss'].includes(S.phase);
  if(hunt){
    guide();
    flock.forEach(a=>run(a,false));
    lasso()
  }else if(S.phase==='fight'){
    flock.forEach(a=>{if(a!==S.target)run(a,!timeStopped())});
    if(timeStopped())freezeRing();
    tension()
  }
  effects();if(S.phase==='win'||S.phase==='escaped')result();controls()
}
function resize(){
  dirty=true;staticView="";for(const item of layers.values())item.tag=null;
  const r=canvas.getBoundingClientRect();
  viewRect=r;H=W*r.height/r.width;dpr=Math.min(2,window.devicePixelRatio||1,2560/r.height);
  canvas.width=Math.round(r.width*dpr);canvas.height=Math.round(r.height*dpr);
  c.lineJoin=c.lineCap='round';c.imageSmoothingQuality='high';
  base=H*.636;loopY=H*.778;
  if(loaded) render()
}
let prev,raf;
function tick(ms){
  const delta=prev==null?0:ms-prev;prev=ms;
  const measured=diagnostics.on&&!inFeed();
  const start=measured?performance.now():0;
  update(clamp(delta/1000,0,.1));
  if(shouldPaint()){
    render();
    if(measured){
      if(staticView)resetStats();else sampleStats(delta,performance.now()-start);
      drawStats()
    }
  }
  raf=requestAnimationFrame(tick)
}
document.addEventListener('visibilitychange',()=>{
  if(!loaded)return;
  cancelAnimationFrame(raf);prev=null;dirty=true;resetStats();
  if(document.hidden)return;
  else{if(started)audioStart();raf=requestAnimationFrame(tick)}
});
function picture(src){
  return new Promise((ok,fail)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=()=>fail(new Error('素材加载失败'));a.src=src})
}
Promise.all([picture(assets.background),picture(assets.atlas),picture(assets.front),picture(assets.pinkRun),picture(assets.pinkPose),picture(assets.aries),picture(assets.galaxy),picture('assets/album.png'),picture('assets/dragon.png'),picture('assets/dragonsea.jpg'),picture('assets/paper.png'),picture('assets/time.png'),...Object.values(woolAssets).map(picture),...epics.map(e=>picture(e.image))]).then(images=>{
  [scene,atlas,front,pinkRun,pinkPose,aries,galaxy,book.art,dragon,dragonSea,paperRam,timeRam]=images;
  Object.keys(woolAssets).forEach((key,i)=>{woolSheets[key]=images[12+i]});
  images.slice(-epics.length).forEach((atlas,i)=>{
    const e=epics[i];e.atlas=atlas;
    specialFrames[e.key]=e.frames;
  });
  resetFlock();resize();loaded=true;
  firework(274,96,81);if(loadEl)loadEl.remove();window.addEventListener('resize',resize);
  render();raf=requestAnimationFrame(tick);ready();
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
