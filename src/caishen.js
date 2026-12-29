'use strict';
// 财神羊的坐标原点位于脸颊中央下方。图鉴与场上共用同一套绘制函数。
const caiInk='#572016',caiBrown='#87310b';
function caiPath(points,fill,stroke=caiInk,w=4){
  c.beginPath();c.moveTo(points[0],points[1]);
  for(let i=2;i<points.length;i+=4)c.quadraticCurveTo(points[i],points[i+1],points[i+2],points[i+3]);
  c.closePath();paint(fill,stroke,w)
}
function caiGold(y,h){return gradient(y,h,'#ffffc0','#ffdb45','#ff980b','#ffcb32','#c45005')}
function caiRuby(y,h){return gradient(y,h,'#ff713c','#f0200d','#ba0715','#7a071b')}
function caiOval(x,y,w,h,fill,edge=caiInk,l=4){
  c.beginPath();c.ellipse(x,y,w,h,0,0,tau);paint(fill,edge,l)
}
function yuan(x,y,k,rot=0){
  c.save();c.translate(x,y);c.rotate(rot);c.scale(k,k);
  caiPath([-51,-18,-48,-25,-37,-18,0,-1,37,-18,48,-25,51,-18,42,-2,33,18,0,36,-33,18,-42,-2,-51,-18],caiGold(-19,48));
  caiOval(0,-10,30,21,caiGold(-33,47),caiBrown,3);
  dot(-10,-21,11,'#fffbc3',4);
  caiPath([-47,-17,0,1,47,-17,34,-4,30,12,0,30,-30,12,-34,-4,-47,-17],caiGold(-12,36),'#df6700',2);
  line([-40,-12,-20,-5,0,-3,20,-5,40,-12],'#fff7ad',3);
  star(1,8,8,4,'#fffbc0');c.restore()
}
function caiCoin(x,y,r,a=0,turn=0){
  c.save();c.translate(x,y);c.rotate(a);c.scale(r/20*(.24+.76*Math.abs(cos(turn))),r/20);
  caiOval(0,2,20,20,'#d96303','#943008',2);
  caiOval(0,0,20,20,caiGold(-20,40),'#9d3d07',1.9);
  ring(0,0,14,'#bd6008',2);
  rect(-6,-6,12,12,1,'#842309','#fff493',2);
  c.restore()
}
function caiGem(x,y,r){
  caiOval(x,y,r,r*1.12,caiGold(y-r,r*2),caiBrown,3);
  caiOval(x,y,r*.69,r*.83,gradient(y-r,2*r,'#baffe4','#06c397','#095647','#24d882'),'#804212',2);
  dot(x-r*.21,y-r*.45,.23*r,'#fff')
}
function caiCloud(x,y,w,t){
  c.save();c.translate(x,y);c.scale(w/320,w/320);
  const rim=gradient(-34,78,'#ffe798','#ffb311','#e87707');
  for(const edge of [true,false]){
    for(const [px,py,r] of [[-117,0,36],[-73,-8,49],[97,-5,46],[139,2,24],[35,-4,64],[-22,2,68]]){
      const v=py+3*sin(px+t*5);
      caiOval(px,v,r,r*.68,edge?rim:gradient(v-r*.7,r*1.4,'#ffffe2','#ffeaa1','#ffb723'),edge?'#9b440a':null,6)
    }
  }
  for(const [px,py,r] of [[-105,2,17],[-49,14,20],[68,9,21],[119,-1,14]]){
    c.beginPath();c.arc(px,py,r,.2,pi*1.8);c.arc(px+r*.43,py-r*.28,r*.45,-.6,pi*.98);
    paint(null,'#fff7bb',7)
  }
  c.restore()
}
function caiHat(t){
  for(const s of [-1,1]){
    c.save();c.scale(s,1);c.translate(75,-127);c.rotate(.14*sin(t*6));
    caiPath([0,-7,22,-3,58,-23,96,-41,105,-17,118,17,71,16,26,15,0,8,0,0,0,-7],caiGold(-29,48));
    caiPath([23,0,57,-9,76,-19,98,-25,97,-8,94,13,23,4,22,2,23,0],caiRuby(-21,29),caiBrown,2);
    caiGem(80,-7,8);c.restore()
  }
  caiPath([-94,-103,-88,-191,-26,-196,0,-203,26,-196,88,-191,94,-103,0,-76,-94,-103],caiRuby(-195,106));
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    caiPath([14,-196,43,-164,42,-118,53,-113,54,-125,50,-171,23,-194,17,-198,14,-196],caiGold(-194,84),caiBrown,2);
    dot(59,-150,6,'#ffe277');c.restore()
  }
  caiOval(0,-201,18,15,caiGold(-216,31));dot(-6,-207,6,'#fffcc5',3);
  caiPath([-100,-129,0,-153,100,-129,108,-108,99,-93,0,-107,-99,-93,-108,-107,-100,-129],caiGold(-140,51));
  caiPath([-95,-119,0,-143,95,-119,100,-112,95,-105,0,-122,-95,-105,-100,-112,-95,-119],'#c4161a',null);
  for(const x of [-74,-46,46,74])dot(x,-121+x*x*.0016,5,'#ffea75');
  caiGem(0,-125,25)
}
function caiHead(t,panic,joy,blink){
  const fleece=gradient(-115,124,'#fff','#fff5d7','#dea071');
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    caiPath([78,-47,125,-78,163,-46,151,-2,113,-7,93,-7,78,-47],gradient(-62,58,'#fff2ca','#ffcca0','#f58262'));
    caiPath([98,-31,126,-58,151,-41,130,-9,98,-31],'#f28c7b',null);
    c.restore()
  }
  caiOval(0,-31,118,100,fleece);
  caiOval(0,-22,103,83,gradient(-100,166,'#ef955d','#ffe0bc','#ffdbb5','#ffb07a'));
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    caiOval(106,-75,41,42,caiGold(-114,83));
    c.beginPath();c.arc(109,-73,27,-1.9,.95);c.quadraticCurveTo(91,-34,90,-64);
    c.bezierCurveTo(86,-93,128,-88,114,-68);paint(null,'#a14305',6);
    dot(108,-106,12,'#fffdb3',4);
    c.restore()
  }
  const locks=[[-77,-68,28],[77,-68,28],[43,-77,31],[-43,-77,31],[0,-79,37]];
  for(const edge of [true,false])for(const [x,y,r] of locks)
    caiOval(x,y,r,r*.83,gradient(y-22,50,'white','#fffcf0','#eac39a'),edge?caiInk:null,6);
  c.beginPath();c.arc(-3,-75,14,-.8,3);paint(null,'#dfa575',4);
  caiHat(t);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    dot(69,4,22,'#ff997e',12);dot(68,2,17,'#ff8071',8);dot(77,-1,4,'#fff0cd',2.5);
    c.beginPath();c.moveTo(29,panic?-56:-43);c.quadraticCurveTo(43,panic?-69:-54,57,panic?-51:-42);paint(null,caiInk,6);
    if(joy||blink){
      c.beginPath();c.moveTo(26,-10);c.quadraticCurveTo(42,-35,60,-10);paint(null,'#451815',8)
    }else{
      const h=panic?26:19;
      caiOval(42,-17,panic?19:15,h,gradient(-35,41,'#150f12','#481e17','#9e4e19'),'#451815',3);
      dot(38,-23,7,'#fff');dot(49,-11,3,'#fff9d4')
    }
    c.restore()
  }
  caiOval(0,26,panic?10:joy?23:17,panic?14:joy?21:16,'#9c161c',caiInk,3);
  dot(0,joy?35:31,panic?6:joy?16:12,'#ff807f',joy?9:6);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    caiPath([0,9,9,-2,26,9,46,25,59,8,53,42,21,24,14,18,0,16,0,13,0,9],gradient(2,27,'#74331e','#2a1111'),'#351616',3);
    c.restore()
  }
  caiPath([-11,-2,0,-9,11,-2,12,4,0,9,-12,4,-11,-2],'#a34d34',caiInk,2)
}
function caiScepter(x,y,a){
  c.save();c.translate(x,y);c.rotate(a);
  c.beginPath();c.moveTo(-4,28);c.bezierCurveTo(33,-1,-20,-31,0,-69);
  paint(null,caiBrown,18);paint(null,'#ffb51b',13);paint(null,'#fff8ac',5);
  for(const r of [-1,1,0])caiOval(18*r,-68+(r?0:-9),17,17,caiGold(-92,39),caiBrown,3);
  caiGem(0,-71,15);
  for(let j=-1;j<=1;j++)line([-3,30,-6+j*5,55],'#ec2521',4);
  dot(-3,29,7,'#ffd75a');c.restore()
}
function caiRam(t,pose,raise=0){
  const panic=pose>=4&&pose<=6,joy=pose===7,away=pose===8,side=pose===5?-1:pose===6?1:0;
  const swing=sin(t*5);
  c.save();c.lineCap='round';c.lineJoin='round';
  for(const s of [-1,1]){
    c.save();c.scale(s,1);c.translate(43,184+s*side*5);c.rotate(-.18);
    rect(-27,-29,54,59,18,'#451c23',caiInk,5);rect(-26,16,62,13,6,caiGold(8,18),caiInk,3);c.restore()
  }
  caiPath([-54,21,-90,103,-103,162,0,212,103,162,90,103,54,21,0,1,-54,21],caiRuby(30,154));
  caiPath([-100,150,0,191,100,150,104,157,103,164,0,208,-103,164,-104,157,-100,150],caiGold(150,46),caiBrown,3);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    line([48,32,0,107,39,171],'#ffbd2c',10);
    const lift=s===-1?raise*40:0;
    c.translate(63,98);c.rotate(panic?.44:-.19-lift*.013);
    rect(-18,-33,85,79,27,caiRuby(-39,93),caiInk,4);
    rect(36,-40,31,88,12,caiGold(-40,88),caiInk,3);
    rect(45,-34,12,76,5,'#a80e18');
    c.restore()
  }
  rect(-83,124,166,27,9,'#621832',caiInk,3);
  for(const x of [-64,-41,41,64])rect(x-7,127,14,21,4,'#ffcb4c');
  caiGem(0,141,15);
  c.save();c.translate(0,88);c.rotate(pi/4);rect(-29,-29,58,58,8,'#b00911','#ffe475',4);c.restore();
  textAt('福',0,90,43,'#fff38d',null,0,49,true);
  c.save();c.translate(side*5,-7);c.rotate(away?-.17:side*.08+.031*swing);
  caiHead(t,panic,joy,pose===2||away);c.restore();
  if(panic){
    yuan(0,98,1.42,.06*side);
    for(const s of [-1,1]){
      caiOval(s*60,105,23,24,gradient(83,47,'#ffebc6','#ffac78'));
      line([s*55,100,s*58,108],'#d47a44',3)
    }
  }else{
    const ax=-126-20*raise,ay=87+4*swing-49*raise;
    caiScepter(ax,ay,-.44+.09*swing+.05*raise);
    caiOval(ax+3,ay+3,21,21,gradient(ay-21,44,'#fff3cb','#ffa875'));
    caiOval(114,90,25,20,gradient(70,44,'#fff2ce','#ffae74'));
    yuan(119,65+3*swing,1.1,.14+.07*swing)
  }
  c.restore()
}
// 只为图鉴和战斗按需烘焙一张 3 × 3 动作表。
let caiAtlas;
function caiSheet(){
  if(caiAtlas)return caiAtlas;
  const sheet=makeWoolSheet(3,3,420,450),old=c;
  try{
    c=sheet.getContext('2d');
    for(let i=0;i<9;i++){
      c.save();c.translate(210+i%3*420,225+Math.floor(i/3)*450);
      caiRam(i*.31,i,i===7?1:0);c.restore()
    }
  }finally{c=old}
  return caiAtlas=sheet
}
function caiRide(a,x,floor,w,flee,flip){
  const t=sceneClock()+a.step,dy=sin(t*5),y=floor-w*(.14+.038*dy);
  shadow(x,floor,w*.82);
  c.save();c.translate(x,y);if(flip)c.scale(-1,1);
  if(!flee)for(let j=0;j<5;j++){
    const u=(j/5+t*1.24)%1;
    c.save();c.globalAlpha=1-u;
    const px=w*(.28+u*.52),py=w*(.12*u-.21+.09*sin(t*6+j));
    if(j%3===0)yuan(px,py,w*.00124,u*3);else caiCoin(px,py,w*.052,u*4,u*6);
    c.restore()
  }
  caiCloud(0,0,w*.97,t);
  c.translate(0,-w*.554);c.rotate(.032*dy);
  drawPose('caishen',flee?8:Math.floor(t*4)%4,w,w*450/420);c.restore()
}
function caiTug(w,h,t){
  const light=clamp((S.power-45)/52);
  glow(0,h*.214,w*.354,'255,207,27',.1+.65*light);
  for(let j=0;j<4;j++){
    const u=(t*1.9+j*.25)%1;
    caiCoin((j%2?1:-1)*w*(.23+.25*u),h*(.2-.23*sin(pi*u)+.27*u),w*.039*(1-u),u*3,t*7)
  }
  if(light>.42)twinkle(.1*w,h*.18,(7+6*sin(14*t))*light)
}
function caiLoop(rx,ry,wind){
  for(let j=0;j<5;j++){
    const a=wind*.43+j*tau/5;
    caiCoin(rx*cos(a),ry*sin(a),10.5,a,wind+j);
    if(S.phase==='throw'||S.phase==='miss')twinkle((rx+11)*cos(a),(ry+15)*sin(a)+11,5+3*sin(a+clock*13))
  }
}

// 按真实秒数推进。图鉴回看与首次捕获走相同时间线，动画不触发奖励。
function caiRoof(x,y,k){
  c.save();c.translate(x,y);c.scale(k,k);
  rect(-315,0,630,130,8,'#6e1218','#4e1220',5);
  for(let j=-3;j<=3;j++){
    rect(j*90-32,12,64,84,2,'#ffb529','#9a2815',6);
    for(let i=-2;i<=2;i++)line([j*90+12*i,14,j*90+12*i,97],'#a63115',4);
    for(let i=1;i<4;i++)line([j*90-32,13+19*i,j*90+32,13+19*i],'#a63115',4)
  }
  for(let s of [-1,1]){
    c.save();c.scale(s,1);
    rect(245,12,52,510,6,caiRuby(15,430),'#50131a',5);
    for(let j=0;j<3;j++)rect(241,3+19*j,61,14,4,caiGold(3+19*j,15));
    caiPath([0,-116,111,-132,169,-120,276,-38,355,-73,366,-89,376,-90,373,-47,339,-13,239,5,0,5,0,-56,0,-116],gradient(-126,136,'#592035','#ff9e17','#c24304','#703013'),'#761f16',5);
    for(let i=0;i<20;i++){
      c.beginPath();c.moveTo(9*i,-116);c.quadraticCurveTo(11*i,-65,17.3*i,-13-.00035*i**4);paint(null,'#ffb928',4)
    }
    c.beginPath();c.moveTo(0,-9);c.quadraticCurveTo(310,-2,352,-36);c.lineTo(371,-77);paint(null,'#ffdd62',11);
    c.beginPath();c.moveTo(0,-126);c.quadraticCurveTo(81,-126,158,-126);c.quadraticCurveTo(188,-130,196,-149);paint(null,'#ffc040',11);
    dot(197,-149,10,'#ffe179');ruyi(211,19,-.66);
    c.restore()
  }
  rect(-129,-49,258,95,13,'#6e1512','#ffbf41',7);
  rect(-117,-39,234,75,9,'#3c2530','#ed8e21',3);
  if(k>.8)goldText('财 神 殿',0,-4,49,214);
  else for(let j=-2;j<=2;j++)caiCoin(42*j,-3,15);
  c.restore()
}
let caiPalace;
function caiCourt(){
  if(!caiPalace)caiPalace=makeWoolSheet(1,1,864,Math.ceil(H*1.2));
  const img=caiPalace;
  if(img.sceneHeight!==H){
    img.height=Math.ceil(H*1.2);const old=c;
    try{
      c=img.getContext('2d');c.scale(1.2,1.2);c.lineCap=c.lineJoin='round';
      c.fillStyle=gradient(0,H,'#20133e','#951838','#ffb12d','#dd3a16','#530618');c.fillRect(0,0,W,H);
      glow(M,H*.4,510,'255,225,77',.94);
      for(let i=0;i<128;i++){
        const x=(i*317)%720,y=((i*127)%713)*H/1660;
        dot(x,y,i%3+1,'#ffe9a3')
      }
      for(const s of [-1,1])caiRoof(M+388*s,H*.425,.78);
      caiRoof(M,H*.235,.95);
      for(let j=0;j<8;j++){
        const y=H*.57+j*.046*H;
        rect(0,y,W,H*.046,0,gradient(y,H*.045,'#ffd872','#c75a12','#76111b'));
        rect(M-168-j*22,y,336+j*44,H*.046,0,gradient(y,H*.045,'#ed3f18','#b11610','#8a0814'))
      }
      for(const s of [-1,1]){
        for(let j=0;j<3;j++)ruyi(M+s*(265+j*83),H*(.54+j*.18),s*(1.4+j*.46));
        line([M+s*308,H*.22,M+s*308,H*.314],'#ffc54b',4);skyLamp(M+s*308,H*.314,1.45)
      }
      img.sceneHeight=H
    }finally{c=old}
  }
  c.drawImage(img,0,0,W,H)
}
function caiGate(t){
  const travel=smooth(clamp((t-.84)/1.24)),entry=1-ease(t/.52);
  if(travel===1)return;
  for(const s of [-1,1]){
    c.save();c.translate(M+s*386*(travel+entry),0);c.scale(s,1);
    rect(-1,-4,377,H+8,0,gradient(0,H,'#660819','#cf1a0d','#8e0812','#55031a'),'#5a1217',6);
    rect(22,H*.065,323,H*.87,7,'#9e0d10','#f18519',7);
    for(let j=0;j<6;j++)rect(29+j*52,H*.073,49,H*.854,4,caiRuby(H*.073,H*.86),'#770817',2);
    for(const q of [.09,.79])for(let j=0;j<3;j++){
      const y=H*(q+j*.054);
      for(let i=0;i<5;i++)caiOval(62+60*i,y,13,13,caiGold(y-13,28),'#77190c',3)
    }
    for(let j=0;j<4;j++){
      const y=H*(.274+j*.135);caiOval(298,y,15,15,caiGold(y-14,30),'#74140c',3)
    }
    rect(0,0,16,H,0,caiGold(0,H),'#80220f',2);
    const y=H*.464;
    c.save();c.translate(145,y);
    for(let j=0;j<8;j++){c.rotate(pi/4);caiOval(0,83,36,40,caiGold(46,76),caiBrown,4)}
    caiOval(0,0,93,93,caiGold(-92,184));caiOval(0,0,79,79,'#aa120e','#ffed6b',4);
    c.scale(s,1);textAt('福',0,-7,111,'#ffed87','#701209',5,134,true);
    ring(0,102,56,'#64190a',22);ring(0,102,56,'#ffa51a',16);ring(0,100,56,'#fff08e',6);
    caiOval(0,51,21,20,caiGold(31,42));c.restore();
    c.restore()
  }
  if(t>.54){
    const f=sin(pi*clamp((t-.54)/1.5));
    glow(M,H*.46,345*f+1,'255,248,160',f);
    for(const s of [-1,1]){
      const x=M+s*386*travel;c.fillStyle='rgba(255,250,167,'+(.45*f)+')';c.fillRect(x-3*f,0,6*f,H)
    }
  }
}
function caiFire(x,y,t,r){
  const p=(t%2.1)/1.55;if(p<=0||p>=1)return;
  c.save();c.translate(x,y);c.globalAlpha=sin(p*pi);
  for(let j=0;j<21;j++){
    const a=tau*j/21,d=r*ease(p)*(j%2?.77:1);
    const u=cos(a)*d,v=sin(a)*d;
    line([u*.83,v*.83+40*p*p,u,v+40*p*p],j%3?'#ffe17b':'#ff9774',3);
    dot(u,v+40*p*p,3,'#fffbe3')
  }
  c.restore()
}
function caiScroll(t){
  const q=smooth(clamp((t-3.92)/1.06));
  if(!q)return;
  c.save();c.translate(M,H*.728+28*(1-q));c.scale(1,Math.min(1,H/1430));
  const d=292*q;
  rect(-d,-145,2*d,291,7,caiRuby(-145,291),'#7a0f13',7);
  if(d>19){
    rect(13-d,-133,2*d-26,266,6,gradient(-130,260,'#991014','#cd1b0f','#970716'),'#ffb733',4);
    rect(19-d,-126,2*d-38,252,5,null,'#ed942e',2)
  }
  for(const s of [-1,1]){
    const x=s*d;
    rect(x-14,-167,28,334,8,'#6f1611','#510c10',4);
    rect(x-11,-158,16,316,6,'#c93716');rect(x-7,-154,5,308,2,'#ff8a3c');
    for(const v of [-1,1]){
      rect(x-20,v*153-15,40,30,7,caiGold(v*153-15,30),caiBrown,3);
      caiGem(x,v*173,10)
    }
  }
  if(q>.88){
    c.globalAlpha=ease((t-4.68)/.45);
    for(const s of [-1,1]){line([s*90,-78,s*214,-78],'#ffca58',3);caiCoin(s*224,-78,13)}
    goldText('2027',0,-76,64,160);
    legendCues.caishen.lines.forEach((msg,i)=>{
      const v=ease((t-4.97-.38*i)/.58);
      c.globalAlpha=v;textAt(msg,0,3+i*64+20*(1-v),43,'#fff6be','#741219',3,517,true)
    })
  }
  c.restore()
}
function caiFinale(elapsed){
  // 开门到卷轴文字全部出现由 5.93 秒压到 4.5 秒，之后恢复原来的飘动速度。
  const t=elapsed+1.43*clamp(elapsed/4.5);
  c.save();c.lineCap=c.lineJoin='round';
  if(t<.53)c.drawImage(scene,0,0,W,H);else caiCourt();
  if(t>1.39){
    const p=ease((t-1.39)/1.52),lift=smooth(clamp((t-2.89)/.53)),y=H*.425+(1-p)*96+6*sin(t*3.1);
    if(t>4.65){caiFire(118,H*.128,t-4.65,111);caiFire(615,H*.113,t-4.99,107)}
    if(t>=3)for(let j=0;j<26;j++){
      const u=(t-3-j*.073)%2.08/2.08;
      if(u<=0)continue;
      const x=M+(j%2?1:-1)*(75+((j*83)%263)+39*sin(j+u*6)),py=-42+(H+110)*u*u;
      if(j%5===0)yuan(x,py,.41,j+u*4);else caiCoin(x,py,13+j%10,j+u*6,u*12)
    }
    const k=Math.min(1.12,H*.000711)*(.32+.68*p);
    glow(M,y-52,365*k,'255,232,92',.93);
    c.save();c.translate(M,y);c.scale(k,k);c.globalAlpha=p;
    caiCloud(0,200,420,t);
    caiRam(t,7,lift);
    if(lift>.3)twinkle(-184,-45,12+6*sin(7*t));
    c.restore();
    c.globalAlpha=ease((t-2.09)/.57);
    goldText(legendCues.caishen.title,M,H*.107,Math.min(H*.058,91),413,true);
    c.globalAlpha=1;
    caiScroll(t)
  }
  caiGate(t);closeRare(false,elapsed);c.restore()
}

