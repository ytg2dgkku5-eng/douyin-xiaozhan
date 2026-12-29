'use strict';
// 前四帧行走，第五至七帧挣扎，最后两帧分别为祝福和逃脱。
const specialFrames={
  yanhua:Array.from({length:9},(_,i)=>[i%3*440,Math.floor(i/3)*440,440,440]),
  caishen:Array.from({length:9},(_,i)=>[i%3*420,Math.floor(i/3)*450,420,450]),
  block:Array.from({length:9},(_,i)=>[i%3*360,Math.floor(i/3)*360,360,360]),
  paper:FRAMES_paper,time:FRAMES_time,
  dragon:[[10,4,398,355],[413,6,390,364],[814,21,414,354],[9,409,399,365],[438,411,330,370],[810,426,421,352],[10,812,401,405],[441,808,356,414],[807,818,432,370]],
  aries:[[67,24,301,353],[478,24,297,353],[879,24,313,353],[67,416,293,365],[461,415,327,362],[865,413,341,371],[46,807,336,396],[433,804,388,409],[862,836,363,319]],
};
// 透明九宫格只在载入时测量一次，每个格子保留三像素软边。
function atlasFrames(img,name){
  const w=img.naturalWidth,h=img.naturalHeight;
  const tmp=document.createElement('canvas');tmp.width=w;tmp.height=h;
  const ctx=tmp.getContext('2d');ctx.drawImage(img,0,0);
  const data=ctx.getImageData(0,0,w,h).data;
  const grid=Array.from({length:9},(_,i)=>{
    const col=i%3,row=Math.floor(i/3);
    const l=Math.round(col*w/3),r=Math.round((col+1)*w/3);
    const t=Math.round(row*h/3),b=Math.round((row+1)*h/3);
    let x0=r,y0=b,x1=l,y1=t;
    for(let y=t;y<b;y++)for(let x=l;x<r;x++){
      if(data[(y*w+x)*4+3]<96)continue;
      if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
    }
    if(x0>=x1||y0>=y1)throw Error(name+' 缺少第 '+(i+1)+' 帧');
    x0=Math.max(l,x0-3);y0=Math.max(t,y0-3);
    return [x0,y0,Math.min(r,x1+4)-x0,Math.min(b,y1+4)-y0]
  });
  tmp.width=tmp.height=1;
  return grid
}
function specialAtlas(key){if(key==='yanhua')return skySheet();if(key==='caishen')return caiSheet();if(key==='block')return cubeSheet();return key==='paper'?paperRam:key==='time'?timeRam:key==='dragon'?dragon:key==='aries'?aries:epicByKey[key].atlas}
function drawPose(kind,i,w,h,t=age()){
  c.drawImage(specialAtlas(kind),...specialFrames[kind][i],-w/2,-h/2,w,h)
}
function glow(x,y,r,rgb,a=1){
  const g=c.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,'rgba('+rgb+','+a+')');g.addColorStop(1,'rgba('+rgb+',0)');
  dot(x,y,r,g)
}
function twinkle(x,y,r){
  glow(x,y,r*2.7,'255,174,49',.55);
  star(x,y,r,4,'#ffda71');star(x,y,r*.68,4,'#ffffef');
}
// 变脸羊的 0–3 帧都是红脸，4–6 和 8 为蓝脸，只有 7 是金脸。
// 其他羊被套住时，路过的变脸羊即使跑开也不能使用蓝脸逃脱帧。
function walkingFrame(key,p,flee){
  if(flee&&key!=='opera')return 8;
  return p<.31?0:p<.44?1:p<.73?2:3
}
function greetingFrame(key,t){
  return key==='opera'&&t<.24?4:7
}
function specialWalk(a,{x,w,floor},flee,flip){
  if(a.key==='yanhua')skyArrival(a,x,floor,w,flee);
  if(a.key==='caishen')return caiRide(a,x,floor,w,flee,flip);
  const cosmic=a.key==='aries',jade=a.key==='dragon';
  const p=((sceneClock()+a.step)/(flee?.3:cosmic?.86:jade?.74:.55))%1;
  const i=walkingFrame(a.key,p,flee);
  const box=specialFrames[a.key][i];
  const h=cosmic?w*(flee?.91:1.084):Math.min(w*box[3]/box[2],w*1.19);
  if(!cosmic)w=h*box[2]/box[3];
  const jump=a.key==='kite'?.11+.08*sin(tau*p):jade?.135+.042*sin(tau*p):cosmic?.066+.025*sin(tau*p):.063*Math.max(0,cos(tau*p));
  const gy=floor-w*jump;
  shadow(x,floor,w*.86);
  if(jade&&!flee)skyCloud(x,floor-w*.067,w*.87,p);
  c.save();c.translate(x,gy-h/2);if(flip)c.scale(-1,1);
  c.rotate((cosmic?.023:.044)*sin(p*tau));
  if(cosmic){
    for(let j=0;j<5;j++){
      const u=(p*2+j*.2)%1;
      c.globalAlpha=1-u;
      twinkle(w*(.34+.39*u),h*(.32+.06*sin(6*u)),w*(.018+(1-u)*.012))
    }
    c.globalAlpha=1;
    for(let j=0;j<2;j++){
      const q=(p*2+j*.5)%1;
      twinkle(w*(-.33+q*.6),h*.50,w*.069*sin(pi*q))
    }
  }
  if(!flee&&(a.key==='time'||a.key==='paper'))legendWalk(a.key,w,h,p,i);
  drawPose(a.key,i,w,h,p);
  if(cosmic)twinkle(.25*w,-.426*h,w*(.017+.023*(1+sin(clock*5))));
  c.restore();
}
function rarePose(id,x,bottom,w,tilt){
  const kind=S.target.key,i=id===7?4:id===8?8:id+1;
  const frame=specialFrames[kind][i];
  const h=Math.min(w*frame[3]/frame[2],H*.328);
  w=h*frame[2]/frame[3];
  const angle=tilt+(i===5?-.055:i===6?.055:0);
  c.save();c.translate(x,bottom-h/2);c.rotate(angle);
  if(kind==='paper'&&S.phase==='fight'&&age()<.56)foldRam(w,h,i,age());
  else drawPose(kind,i,w,h);
  if(kind==='yanhua'||rope==='yanhua')skyTug(kind,w,h);
  if(kind==='caishen'&&S.phase==='fight')caiTug(w,h,age());
  if(kind==='opera'&&S.phase==='fight'&&age()<.21)maskFan(w,h,age()/.21,false);
  // 绳子锁在羊身上，与肩膀方向一致，避开面部。
  if(id<=5){
    const [ax,ay]=kind==='caishen'?[0,.317]:kind==='block'?[0,.14]:kind==='dragon'?[[0,.30],[-.11,.29],[.13,.27]][i-4]:epicByKey[kind]?.anchors?.[i-4]||[[0,-.06,.07][i-4],kind==='aries'?.244:.277];
    const dx=w*ax,dy=h*ay;
    const r=w*.232;
    c.beginPath();c.moveTo(dx-r,dy-18);c.bezierCurveTo(dx-r,dy+3,dx+r,dy+3,dx+r,dy-18);cord(10);
    tassel(dx,dy,-angle,.68)
    c.restore();
    return [x+dx*cos(angle)-dy*sin(angle),bottom-h/2+dx*sin(angle)+dy*cos(angle)]
  }
  c.restore();
}
function skinControl(){
  const y=H*.062;
  c.save();c.translate(213,y);
  dot(0,4,43,'#501e0c');dot(0,0,43,'#732612');
  dot(0,0,41,gradient(-41,82,'#fff5ae','#ffb43a','#ffe199'));
  dot(0,0,37,gradient(-37,74,'#165655','#0b303c'));
  c.scale(.82,.82);ropeSample(rope);c.restore();
  if(clock-noticeAt<2.4){
    c.save();c.globalAlpha=clamp((2.4-clock+noticeAt)*3);
    rect(122,y+53,476,56,28,'#231832ec','#f4d18c',2);
    textAt(notice,M,y+82,28,'#fff2b4');c.restore()
  }
}
function closeRare(night,t){
  if(t<.4)return;
  c.save();c.globalAlpha=clamp((t-.4)*4);c.translate(M,H*.922);
  dot(0,0,38,'#381c19aa');dot(0,-2,37,'#ffd069');dot(0,-2,34,night?'#061945':'#991810');
  c.beginPath();c.arc(0,-2,30,0,tau);paint(null,'#f9cf7b',1.5);
  line([-11,-13,11,9],snow,5.5);line([-11,9,11,-13],snow,5.5);
  c.restore()
}
function goldText(label,x,y,sz,max,lit=false){
  c.save();c.translate(x,y);
  const fill=gradient(-sz*.54,sz*1.06,'#fbb342','#fffdd7','#ffe68f','#ffb633','#fff4a3');
  if(lit){c.shadowColor='#f9841990';c.shadowBlur=8*dpr}
  textAt(label,0,sz*.045,sz,'#82390d','#501e07',sz*.045,max,true);
  c.shadowBlur=0;textAt(label,0,0,sz,fill,'#ffdc79',sz*.018,max,true);
  c.restore()
}
function ruyi(x,y,k){
  c.save();c.translate(x,y);c.scale(k,Math.abs(k));
  c.beginPath();c.moveTo(0,15);c.bezierCurveTo(-43,-15,-75,35,-96,2);
  c.bezierCurveTo(-113,-26,-80,-32,-77,-22);c.bezierCurveTo(-66,-68,-8,-58,-18,-20);
  c.bezierCurveTo(-22,4,-55,1,-51,-15);c.bezierCurveTo(-49,-25,-36,-19,-39,-13);
  c.bezierCurveTo(-24,-29,-51,-37,-61,-18);c.bezierCurveTo(-72,9,-11,-15,0,15);
  paint(gradient(-52,72,'#fff398','#ffb331','#ffdf79'),'#ab5017',2);c.restore()
}
function festival(t,key){
  const pose=greetingFrame(key,t);
  const e=epicByKey[key],box=specialFrames[key][pose];
  c.fillStyle='rgba(36,7,21,.22)';c.fillRect(0,0,W,H);sky();
  const y=H*.226,p=ease(t/.58),u=ease((t-.42)/.52);
  c.save();c.translate(M,y-50*(1-p));c.scale(.4+.6*p,1);c.globalAlpha=p;
  for(let s of [-1,1]){
    c.save();c.scale(s,1);c.beginPath();c.moveTo(160,-25);c.lineTo(263,-7);c.lineTo(226,26);c.lineTo(250,69);c.lineTo(156,43);c.closePath();
    paint('#a4130b','#ffbb3c',4);c.restore()
  }
  plaque(0,0,414,109);goldText(e.title,0,1,76,344);
  ruyi(-119,-46,.69);ruyi(119,-46,-.69);c.restore();
  const w=Math.min(458,Math.min(455,H*.337)*box[2]/box[3])*(.71+.29*p+.044*sin(t*5));
  const h=w*box[3]/box[2],cy=H*.477-11*sin(5*t);
  shadow(M,H*.661,w);
  glow(M,cy,w*.94,'255,182,38',.55);
  for(let s of [-1,1]){
    if(key!=='ruyi'&&key!=='xijie')ruyi(M+s*168,cy+12*sin(4*t),-s*.98);
    for(let i=0;i<7;i++)twinkle(M+s*(215+sin(i*341+2*t)*67),cy-168+53*i+14*sin(5*t+i),7+6*sin(i*4+t*6))
  }
  c.save();c.translate(M,cy);c.rotate(.055*sin(7*t));
  drawPose(key,pose,w,h,t);
  if(key==='opera'&&t<.48)maskFan(w,h,t/.48,true);
  c.restore();
  c.save();c.translate(M,H*.761);c.globalAlpha=u;c.scale(.09+.91*u,1);
  const sh=Math.min(186,H*.146);
  rect(-278,-sh/2,556,sh,4,gradient(-sh/2,sh,'#a00908','#cd1612','#94090b'),'#ffcf59',5);
  rect(-267,-sh/2+8,534,sh-16,1,null,'#ffba48',2);
  for(const s of [-1,1]){
    const x=274*s;
    rect(x-19,-sh/2-15,38,sh+30,12,'#841c0d','#68200a',3);
    rect(x-11,-sh/2,12,sh,4,'#cb371a');
    for(let j of [-1,1])rect(x-22,j*(sh/2+4)-13,44,26,10,gradient(j*(sh/2+4)-13,26,'#ffe283','#c36403','#ffb02b'),'#652006',3)
  }
  if(u>.93){
    const sz=sh*.334;
    goldText(e.blessing[0],9,-sh*.176,sz,475);
    goldText(e.blessing[1],8,sh*.179,sz,439);
  }
  c.restore();closeRare(false,t)
}

// 星盘使用矢量符号，手机上不依赖 emoji 字体。
const glyphs=[
'M0 14V0 C0 -19 -18 -17 -12 -4 M0 0 C0 -19 18 -17 12 -4',
'M-13 -13 Q0 1 13 -13 M0 -6a10 10 0 1 1 -.1 0',
'M-12 -13Q0 -9 12 -13 M-12 13Q0 9 12 13 M-6 -11V11M6 -11V11',
'M14 -6C5 -15 -14 -12 -14 -3a5 5 0 1 0 5 -6 M-14 6C-5 15 14 12 14 3a5 5 0 1 0 -5 6',
'M-6 0a6 6 0 1 0 1 0C-14 -19 14 -18 8 -3Q2 19 14 9',
'M-15 -11Q-11 -15 -11 -6V9M-11 -8Q-4 -18 -4 -7V9M-4 -8Q4 -18 4 -7V4Q4 12 14 13M1 13Q15 6 13 -4Q12 -10 5 -2',
'M-14 4H-5A9 9 0 1 1 5 4H14 M-14 11H14',
'M-15 -11Q-11 -15 -11 -6V9M-11 -8Q-4 -18 -4 -7V9M-4 -8Q4 -18 4 -7V4Q4 13 15 7L10 6 M15 7L12 12',
'M-12 12L12 -12H1 M12 -12V0 M-11 -2L2 11',
'M-15 -10Q-11 -15 -10 -8L-7 7Q-3 -20 2 -11Q5 -6 5 6A5 5 0 1 0 9 0Q4 0 0 13',
'M-14 -3L-6 -9L-3 -4L4 -9L7 -4L14 -9M-14 8L-6 2L-3 7L4 2L7 7L14 2',
'M-10 -13Q1 0 -10 13 M10 -13Q-1 0 10 13M-12 0H12'
].map(s=>new Path2D(s));
let dial;
function makeDial(){
  dial=document.createElement('canvas');dial.width=dial.height=1440;
  const g=dial.getContext('2d');
  g.translate(720,720);g.scale(2,2);g.lineCap='round';g.lineJoin='round';
  function circle(r,width,color){g.beginPath();g.arc(0,0,r,0,tau);g.lineWidth=width;g.strokeStyle=color;g.stroke()}
  circle(267,46,'#152052aa');
  g.shadowBlur=12;g.shadowColor='#ff9218';
  for(const r of [232,241,294,302])circle(r,r===302?3:1.6,'#ffe294');
  g.shadowBlur=0;
  for(let j=0;j<12;j++){
    const a=j*tau/12;
    g.save();g.rotate(a+pi/12);
    g.beginPath();g.moveTo(0,-242);g.lineTo(0,-294);g.lineWidth=2;g.strokeStyle='#ffdc88';g.stroke();g.restore();
    g.save();g.translate(267*sin(a),-267*cos(a));g.scale(j?1.18:1.46,j?1.18:1.46);
    if(!j){g.shadowBlur=26;g.shadowColor='#ffb135'}
    g.strokeStyle=j?'#ffdd87':'#ffffd7';g.lineWidth=2.8;g.stroke(glyphs[j]);g.restore()
  }
}
function drawBlessing(key,t){
  if(key==='yanhua')skyFinale(t);
  else if(key==='caishen')caiFinale(t);
  else if(key==='block')blockFinale(t);
  else if(legendCues[key])newBlessing(key,t);
  else if(key==='aries')celestial(t);
  else if(key==='dragon')dragonBlessing(t);
  else festival(t,key)
}
function jadeKnot(){
  for(const s of [-1,1]){
    c.save();c.scale(s,1);ruyi(2,6,.285);c.restore()
  }
  dot(0,19,6,'#ffcf58');dot(0,28,4,'#7dfce0');
  dot(0,0,17,'#774117');dot(0,0,15,'#ffe785');
  dot(0,0,12,gradient(-12,23,'#92ffed','#04a581','#004446'));
  dot(-3,-4,4,'#fff');
}
function skyCloud(x,y,w,p){
  c.save();c.translate(x,y);c.scale(w/200,w/200);
  c.beginPath();c.moveTo(-88,2);
  c.bezierCurveTo(-97,-7,-79,-16,-68,-10);
  c.bezierCurveTo(-63,-24,-38,-24,-31,-10);
  c.bezierCurveTo(-18,-28,8,-20,14,-8);
  c.bezierCurveTo(44,-1,67,-19,104,-12+6*sin(p*tau));
  c.bezierCurveTo(66,-5,61,13,19,10);
  c.bezierCurveTo(-8,24,-34,11,-48,15);
  c.bezierCurveTo(-68,22,-102,17,-88,2);
  paint(gradient(-22,38,'#fffbed','#c6ffed','#41bca2'),'#ffcf62',2.5);
  for(const [a,b,r] of [[-67,4,11],[-15,-2,14],[35,1,8]]){
    c.beginPath();c.arc(a,b,r,.32,5.7);paint(null,'#fffcce',3.2);
  }
  for(let j=0;j<3;j++){
    const u=(j/3+p)%1;
    c.globalAlpha=1-u;twinkle(38+84*u,-10-17*u-7*sin(j*3+u*pi),6*(1-u))
  }
  c.restore()
}
function dragonBlessing(t){
  const rise=ease(t/1.36),fog=1-rise,come=ease((t-.62)/.96);
  c.save();
  c.fillStyle='#003b41';c.fillRect(0,0,W,H);
  // 以日轮为中心适配竖屏，保留上方龙首和下方云台。
  const bh=H*(1+.06*fog),bw=Math.max(W,bh*.5625);
  c.drawImage(dragonSea,M-bw/2,H*.43-bh*.43+H*.18*fog,bw,bh);
  c.fillStyle=gradient(0,H*.18,'#002e3b98','#003c4100');c.fillRect(0,0,W,H*.18);
  c.fillStyle=gradient(H*.595,H*.405,'#00353600','#003730b5','#002a2fdf','#003a3cab');
  c.fillRect(0,H*.595,W,H*.405);
  for(let i=0;i<42;i++){
    const u=(i*.618+t*(.07+.01*(i%5)))%1;
    const x=M+cos(i*2.4)*314+sin(t+4*i)*25;
    c.globalAlpha=.85*sin(pi*u);
    dot(x,H*(1-u),1.7+i%3,'#fff4a3');
    if(i%5===1)twinkle(x,H*(1-u),5+3*sin(6*u))
  }
  c.globalAlpha=1;
  if(fog>.002){
    c.save();c.globalAlpha=fog;c.fillStyle=gradient(0,H,'#015458','#c9fff3','#057877');c.fillRect(0,0,W,H);
    for(let i=0;i<5;i++)skyCloud(M+(i%2?-1:1)*rise*920,H*(.25+.12*i),1160,t);
    c.restore()
  }
  const h=Math.min(424,H*.285)*(.78+.22*come),w=h*356/414;
  const feet=H*.604+14*(1-come)+6*sin(3*t);
  c.save();c.globalAlpha=come;c.translate(M,feet-h/2+(1-come)*156);
  glow(0,0,h*.86,'255,244,163',.68);
  dot(0,h*.49,w*.29,'#b1793138',12);
  drawPose('dragon',7,w,h);
  c.restore();
  for(let i=0;i<16;i++){
    const u=(i/16+t*.22)%1,theta=t*1.1+i*2.4;
    c.globalAlpha=come*sin(pi*u);
    twinkle(M+(w*.54+62*u)*cos(theta),feet-u*h*1.1,4+5*sin(pi*u))
  }
  const title=ease((t-1.03)/.7);c.globalAlpha=title;
  const yy=H*.065-25*(1-title);
  goldText('青龙献瑞',M,yy,Math.min(H*.065,96),435,true);
  for(const s of [-1,1])twinkle(M+230*s,yy,12);
  const yr=H*.693;
  c.globalAlpha=ease((t-1.48)/.64);
  for(const s of [-1,1]){
    line([M+s*104,yr,M+s*211,yr],'#ffe499',2);
    twinkle(M+s*213,yr,10)
  }
  goldText('2027',M,yr,Math.min(64,H*.047),182,true);
  ['愿你乘风而起，','扶摇直上九万里！'].forEach((msg,i)=>{
    const q=ease((t-1.77-.36*i)/.73);
    c.globalAlpha=q;
    const y=H*(.758+.064*i)+(1-q)*22;
    textAt(msg,M+8,y+3,Math.min(H*.047,62),'#003536','#003536',8,588,true);
    goldText(msg,M+8,y,Math.min(H*.047,62),588)
  });
  c.globalAlpha=1;closeRare(true,t);c.restore()
}
function celestial(t=age()){
  if(!dial)makeDial();
  const f=smooth(clamp(t/.72)),open=ease((t-.32)/1.54),rise=ease((t-.45)/1.9);
  c.save();c.globalAlpha=f;c.drawImage(galaxy,0,0,W,H);c.restore();
  const R=Math.min(323,H*.241),y=H*.413;
  if(f<1)glow(M,y,520,'255,222,135',.83*sin(pi*f));
  c.save();c.globalAlpha=f;
  for(let i=0;i<32;i++){
    const xx=(i*109.1)%720,yy=H*((.64*i+.017*i*i)%1);
    if(yy<H*.715)twinkle(xx,yy,1+2*(1+sin(t*2.6+4*i)))
  }
  for(let i=0;i<2;i++){
    const q=(t*.23+i*.63)%1;
    if(q>.29)continue;
    const x=765-q*1430-i*399,yy=q*890-32;
    const grad=c.createLinearGradient(x,yy,x+132,yy-82);grad.addColorStop(0,'#fff8af');grad.addColorStop(1,'#ffca4800');
    line([x,yy,x+132,yy-82],grad,2.4);twinkle(x,yy,5)
  }
  c.restore();
  c.save();c.translate(M,y);c.scale(R/302,R/302);
  c.save();c.globalAlpha=open;c.rotate(-1.95*(1-open));const k=.25+.75*open;c.scale(k,k);
  c.drawImage(dial,-360,-360,720,720);
  for(let j=0;j<4;j++){twinkle(0,-302,20);c.rotate(pi/2)}
  c.restore();
  c.save();c.rotate(t*.073);c.globalAlpha=open*.84;
  for(let j=0;j<120;j++){c.rotate(tau/120);line([0,-231,0,j%5===0?-217:-226],'#ffd476',1.2)}
  c.restore();
  c.save();c.globalAlpha=open;
  glow(0,0,231,'255,187,75',.32);
  const pts=[[-107,-157],[23,-188],[86,-177],[110,-154]];
  pts.forEach(([x,yy],i)=>{
    const p=clamp((t-1.1-i*.15)*4);
    if(i){const [a,b]=pts[i-1];line([a,b,lerp(a,x,p),lerp(b,yy,p)],'#ffe890',2)}
    if(p>0)twinkle(x,yy,p*(10+3*sin(i+3*t)))
  });
  c.save();c.translate(0,206);c.scale(1,.12);glow(0,0,167,'255,186,69',.95);glow(0,0,92,'255,255,206',1);
  for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,103+16*i,t+i*2,t+i*2+4.1);paint(null,'#ffd16d',3)}
  c.restore();c.restore();
  const h=265+rise*94,cy=lerp(134,17,rise)+sin(t*2.3)*5;
  c.save();c.translate(0,cy);c.rotate(.026*sin(t*2.1));
  drawPose('aries',7,h*388/409,h);
  if(t>1.35){twinkle(-85,-12,9+7*sin(t*4));twinkle(46,-132,7+4*cos(t*4))}
  c.restore();
  for(let i=0;i<19;i++){
    const u=(t*.53+i/19)%1,q=clamp((t-1.35)*.63);
    const d=183+u*48;
    c.globalAlpha=q*(1-u);
    twinkle(cos(i*31+t*.4)*d,sin(i*31+t*.4)*d+14,3+(i%5))
  }
  c.restore();
  const title=ease((t-1.67)/.78);
  c.save();c.globalAlpha=title;
  const yy=H*.108-30*(1-title);
  goldText('星辰赐福',M,yy,Math.min(127,H*.091),547,true);
  twinkle(M,H*.041,15);
  for(let s of [-1,1])line([M+s*26,H*.041,M+s*111,H*.041],'#edbb64',1.5);
  c.restore();
  const year=H*.71;
  c.save();c.globalAlpha=ease((t-2.18)/.6);
  c.font='bold 66px Georgia,serif';c.textBaseline='middle';c.textAlign='center';
  c.fillStyle=gradient(year-37,72,'#ffcd57','#fffad6','#ffba49');c.fillText('2027',M,year);
  for(let s of [-1,1]){twinkle(M+s*124,year,14);line([M+s*145,year,M+s*214,year],'#fbd479',1.8)}
  c.restore();
  ['愿你如星辰般闪耀，','奔赴属于自己的光芒！'].forEach((msg,i)=>{
    const q=ease((t-2.52-i*.4)/.83);
    c.save();c.globalAlpha=q;
    goldText(msg,M+5,H*(.774+.061*i)+(1-q)*18,Math.min(56,H*.046),626,true);c.restore()
  });
  closeRare(true,t)
}
