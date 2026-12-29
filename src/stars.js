'use strict';
// 页面和单文件版共用同一套逻辑。时间以秒为单位，坐标以 720 宽竖屏为基准。
const canvas=document.querySelector('canvas');
let c=canvas.getContext('2d',{alpha:false});
const live=document.querySelector('#live'), load=document.querySelector('#load');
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
const assets={background:'assets/fair.png',atlas:'assets/lamb.png',front:'assets/front.png',pinkRun:'assets/pinkrun.png',pinkPose:'assets/pinkpose.png',aries:'assets/aries.png',galaxy:'assets/galaxy.png'};
document.body.style.setProperty('--fair','url("'+assets.background+'")');
const clips={music:'assets/fair.mp3',swing:'assets/swing.mp3',pull:'assets/pull.mp3',win:'assets/win.mp3',dance:'source-audio/music-3.5s-f4158c1d7341.wav',celestial:'source-audio/music-6.4s-18f810f8aa5d.wav'};
let H=1280,dpr=1,base=0,loopY=0,scene,atlas,front,pinkRun,pinkPose,aries,galaxy,clock=0,loaded=false;
const wishes=['喜气洋洋！','羊年大吉！','福气满满！','一帆风顺！','三羊开泰！','好事成双！','万事顺遂！','平安喜乐！','心想事成！','天天好运！','笑口常开！','新年快乐！','顺风顺水！','甜甜蜜蜜！','大吉大利！','顺顺利利！','节节高升！','团团圆圆！'];
const S={phase:'idle',began:0,score:0,target:null,power:70,tug:-2,taps:0,wish:-1,tries:0,hitCount:0,missAt:-4,
         castAngle:0,delay:0,scoreAt:-2};
try{S.score=clamp(parseInt(localStorage.getItem('newyear.stars.score'),10)||0,0,99999990)}catch{}
const flock=[], sparks=[], dust=[], paper=[], rings=[];
// SPAWN_MODULE
// SHOP_MODULE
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
clips.snip='art/snip.wav';clips.bell='art/bell.wav';
clips.dragon='source-audio/music-6.4s-3abbdcf6ece9.wav';
try{
  catches=JSON.parse(localStorage.getItem(savedKey))||{};
  const preferred=localStorage.getItem('newyear.stars.rope')||(localStorage.getItem('newyear.stars.blue')==='1'?'aries':'red');
  restoreRope(preferred);
}catch{}
function phase(p,words=''){S.phase=p;S.began=clock;live.textContent=words}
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
function tell(msg){notice=msg;noticeAt=clock;live.textContent=msg}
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
  if(!loaded || document.hidden)return;
  dirty=true;audioStart();
  if(shop.open){pressShop(x,y);return}
  if(!book.open&&canThrow()&&Math.hypot(x-213,y-H*.062)<53){visitShop(true);return}
  if(book.open){bookPress(x,y);return}
  if(S.phase!=='blessing'&&Math.abs(x-78)<64&&Math.abs(y-H*.062)<47){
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
canvas.addEventListener('pointerdown',e=>{
  e.preventDefault();if(e.button!==0 || e.isPrimary===false)return;
  const r=canvas.getBoundingClientRect();
  press((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)
});
window.addEventListener('keydown',e=>{
  if(e.repeat||!loaded)return;
  dirty=true;
  if(shop.open){if(e.code==='Escape')backShop();return}
  if(e.code==='KeyB'&&S.phase!=='blessing'){
    if(book.open)closeBook();else openBook();
    return
  }
  if(book.open){
    if(e.code==='Escape')backBook();
    if(e.code==='ArrowLeft'||e.code==='ArrowRight')turnPage(e.code==='ArrowLeft'?-1:1);
    return
  }
  if(e.code==='Escape'&&S.phase==='blessing'&&age()>.4)reset();
  if((e.code==='Space'||e.code==='Enter')&&!e.repeat){e.preventDefault();press(M,H*.80)}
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
// AUDIO_MODULE
// PERFORMANCE_MODULE
const inFeed=()=>false,panelY=()=>H*.062;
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
    c.lineCap='butt';c.setLineDash([w*.85,w*.95]);c.lineDashOffset=shift;
    paint(null,'#61f5cc',w*.62);paint(null,'#fff7ad',w*.21);
    c.restore();return
  }
  paint(null,blue?'#45270e':'#5d1c11',w+3.5);paint(null,blue?'#f9ba3e':'#a61a0f',w);
  c.translate(-1,-2);paint(null,blue?'#1740ad':'#ff4f29',w*.65);
  c.lineCap='butt';c.setLineDash([w*.50,w*1.36]);c.lineDashOffset=shift;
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
function hud(){
  fairSign();
  const sy=H*.062;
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
    c.save();c.clip();
    c.fillStyle=gradient(y-27,54,'#ffed9d','#ffb936','#ff681c','#b7270f');
    c.fillRect(x,y-27,w*fraction,54);
    c.restore();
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
function render(){
  drawGame();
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
  H=W*r.height/r.width;dpr=Math.min(2.5,window.devicePixelRatio||1,2560/r.height);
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
  if(document.hidden){if(ac)ac.suspend().catch(()=>{})}
  else{if(started)audioStart();raf=requestAnimationFrame(tick)}
});
function picture(src){
  return new Promise((ok,fail)=>{const a=new Image();a.onload=()=>ok(a);a.onerror=()=>fail(new Error('素材加载失败'));a.src=src})
}
Promise.all([picture(assets.background),picture(assets.atlas),picture(assets.front),picture(assets.pinkRun),picture(assets.pinkPose),picture(assets.aries),picture(assets.galaxy),picture('assets/album.png'),picture('assets/dragon.png'),picture('assets/dragonsea.png'),picture('art/paper.png'),picture('art/time.png'),...Object.values(woolAssets).map(picture),...epics.map(e=>picture(e.image))]).then(images=>{
  [scene,atlas,front,pinkRun,pinkPose,aries,galaxy,book.art,dragon,dragonSea,paperRam,timeRam]=images;
  Object.keys(woolAssets).forEach((key,i)=>{woolSheets[key]=images[12+i]});
  images.slice(-epics.length).forEach((atlas,i)=>{
    const e=epics[i];e.atlas=atlas;
    specialFrames[e.key]=e.frames||atlasFrames(atlas,e.name);
  });
  resetFlock();resize();loaded=true;
  firework(274,96,81);load.remove();window.addEventListener('resize',resize);
  render();raf=requestAnimationFrame(tick)
}).catch(e=>{load.textContent='图片未能载入，请重新打开试玩版';console.error(e)})
