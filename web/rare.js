'use strict';
// 烟花羊的九帧共用同一张按需生成的图集，光迹和烟花另按时间绘制。
const skyColors=['#ff759c','#ffe258','#8afaff','#ffad56','#dda1ff','#7dbeff'];
function skyBloom(x,y,r){
  c.save();c.translate(x,y);
  for(let j=0;j<12;j++){
    c.rotate(pi/6);
    const d=r*(j%2?.76:1);
    line([0,-.27*r,0,-.8*d],skyColors[j%6],r*.091);
    dot(0,-d,r*.10,j%2?'#fff4b7':skyColors[j%6])
  }
  star(0,0,.51*r,6,'#fff8c5','#f29334');c.restore()
}
function skyLamb(frame){
  const ink='#321954',gold='#974318',skin='#7d3834',cream='#fff5cd';
  const run=frame<4||frame===8, bow=frame===7, tug=!run&&!bow;
  const kick=[1,.16,-1,-.2,-.36,-.9,.85,0,1][frame];
  const orb=(x,y,r,h,f,col=ink,b=5)=>caiOval(x,y,r,h,f,col,b);
  const wool=(y,h)=>gradient(y,h,'#b69aff','#8566ff','#5144c6','#2e1c76');
  const puff=(x,y,r)=>{orb(x,y,r,r,wool(y-r,2*r));dot(x-r*.25,y-r*.63,r*.4,'#e6c7ff',r*.124)};
  function hoof(x,y,a,k){
    c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);
    rect(-20,-6,40,61,18,gradient(0,40,cream,'#ffa97b'),skin,4);
    rect(-23,29,46,31,14,gradient(28,30,'#aa5477','#481f46'),ink,4);
    line([-15,31,15,31],'#ffce5a',6);dot(-9,40,7,'#ef9ea2',3);
    c.restore()
  }
  c.save();c.lineJoin=c.lineCap='round';
  c.translate(run?14:0,0);
  // 尾巴、后蹄和披风
  const tx=run?139:126,ty=run?46+12*kick:62;
  puff(tx,ty,39);skyBloom(tx+4,ty-4,32);
  for(const s of [-1,1])hoof(s*64+9,130,s*kick*.65,1.02);
  orb(0,76,119,94,wool(-11,181));
  for(let j=-2;j<=2;j++){
    const a=j*.485;puff(100*sin(a),75+62*cos(a),34)
  }
  for(let j=0;j<9;j++)star(87*sin(j*8),74+51*cos(j*3),j%2?6:10,4,j%2?'#ffd76a':'#7dfaff');
  for(const s of [-1,1]){
    if(bow)hoof(s*65,111,s*2.04,.93);
    else if(tug)hoof(s*98,69,s*(-1.8+.65*kick*s),.93);
    else hoof(s*39,138,-s*kick*.77,.96)
  }
  c.save();c.translate(91,47);c.rotate(kick*.16);
  caiPath([-34,6,17,34,97,-8,94,10,83,21,91,23,104,26,48,66,-33,36],caiRuby(-4,48),gold);
  line([74,9,59,29,74,35],'#ffdd67',5);c.restore();
  orb(0,65,111,39,caiRuby(31,72),gold);
  c.beginPath();c.moveTo(-97,75);c.quadraticCurveTo(0,116,97,75);paint(null,'#ffce48',6);
  // 脸、羊耳和卷角
  c.save();c.translate(run?-27:0,(run?4*kick:0)-36);c.rotate(run?.04*kick:tug?-.067*kick:0);
  orb(0,-16,150,113,wool(-132,230));
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    caiPath([102,-18,156,-54,189,-26,186,24,120,17],cream,skin,5);
    caiPath([124,-10,159,-30,177,-22,161,1,124,6],'#ff9c97',null);
    puff(117,14,35);puff(94,49,33);
    c.restore()
  }
  orb(0,5,119,95,gradient(-86,194,'#f8a977','#ffecc1','#fff0c8','#ffbc89'),skin,5);
  for(const s of [-1,1]){
    c.save();c.scale(s,1);
    dot(77,44,26,'#ff9785',14);
    line([72,38,68,44],'#ffdbb5',3);line([82,38,78,44],'#ffdbb5',3);
    if(bow||frame===5){
      c.beginPath();c.moveTo(28,21);c.quadraticCurveTo(50,-7,75,20);paint(null,ink,10)
    }else{
      orb(52,12,24,32,gradient(-18,62,'#190f40','#38235f','#9260f5'),ink,4);
      dot(44,-2,9,'#fff');star(60,23,10,4,'#ffeb83');dot(46,29,4,'#7dfdff');
      line([70,-6,82,-12],ink,5);
    }
    c.beginPath();c.moveTo(34,-33+(tug?7:0));c.quadraticCurveTo(47,-44,66,-36);paint(null,skin,6);
    // 金角的螺旋亮面
    c.translate(122,-69);c.rotate(.18);
    orb(0,0,54,56,caiGold(-56,112),gold,6);
    for(const [col,l] of [[gold,24],['#ffc435',15],['#fff5a8',5]]){
      c.beginPath();c.moveTo(-34,12);c.bezierCurveTo(-53,-42,24,-56,31,-8);
      c.bezierCurveTo(38,31,-13,36,-10,5);c.quadraticCurveTo(-9,-6,4,-4);paint(null,col,l)
    }
    star(21,-37,16,4,'#fffde6');c.restore()
  }
  if(tug||frame===8)orb(0,55,12,14,'#a52d44',skin,4);
  else{
    caiPath([-23,50,0,56,23,50,18,76,0,76,-17,76,-23,50],'#8e2837',skin,4);
    dot(0,67,12,'#ff8885',6)
  }
  dot(0,35,8,skin,5);
  for(const [x,y,r] of [[-82,-79,39],[86,-81,38],[-52,-108,40],[49,-107,43],[0,-120,45],[-38,-80,36],[41,-80,36],[0,-81,45]]){
    puff(x,y,r)
  }
  for(let j=0;j<13;j++)star(88*sin(j*19),-90+22*sin(j*9),4+j%5,4,j%2?'#ffe798':'#90fbff');
  skyBloom(0,-92,57);
  c.restore();
  orb(run?-16:0,84,20,20,caiGold(63,42),gold,3);star(run?-16:0,84,14,5,'#ce3348');
  c.restore()
}
let skyAtlas;
function skySheet(){
  if(skyAtlas)return skyAtlas;
  const sheet=makeWoolSheet(3,3,440,440),old=c;
  try{
    c=sheet.getContext('2d');
    for(let i=0;i<9;i++){
      c.save();c.translate(220+i%3*440,220+Math.floor(i/3)*440);
      skyLamb(i);c.restore()
    }
  }finally{c=old}
  return skyAtlas=sheet
}

// 一组弧线用同一时钟推进，上升、散开、坠落与回放一致。
function skyBurst(x,y,r,u,i,n=30){
  if(u<0||u>=1)return;
  c.save();c.translate(x,y);
  const f=ease(u),a=c.globalAlpha;
  c.globalAlpha=a*clamp((1-u)*1.9);
  glow(0,0,r*(.38+f*.52),'255,159,109',.46*(1-u));
  for(let j=0;j<n;j++){
    const angle=tau*j/n+i*2.1,dx=r*cos(angle),dy=r*sin(angle);
    const k=.75+.25*cos(j*2.39),col=skyColors[(i+(j%3===0?1:0))%6];
    const q=f*k,fall=r*.28*u*u,px=dx*q,py=dy*q+fall;
    const d=Math.max(.01,q-.26*(1-u));
    line([dx*d,dy*d+fall*.76,px,py],col,2.8);
    if(j%4===0)star(px,py,4+3*sin(11*u+j),4,'#fff4cb');
    else dot(px,py,2.3,'#fffeee');
    if(n>14)dot(px*.59,py*.59+fall*.67,1.9,col)
  }
  c.restore()
}
function skyArrival(a,x,floor,w,flee){
  const t=sceneClock();
  if(!flee&&a.flare!==undefined){
    const f=(t-a.flare)/.88;
    if(f>=0&&f<1){
      c.save();c.globalAlpha=sin(pi*f);
      for(let j=0;j<13;j++){
        const u=f-j*.018;
        star(760-810*u,H*(.105+.183*u),16-j,4,skyColors[j%6])
      }
      c.restore()
    }
  }
  c.save();
  for(let j=0;j<12;j++){
    const f=(j/12+t*1.7)%1;
    c.globalAlpha=1-f;
    star(x+w*(.28+f*.67),floor-w*(.32+.11*sin(7*f+j)+.13*f),w*(.055-.04*f),4,skyColors[j%6])
  }
  c.restore();
  skyBurst(x+w*.28,floor-w*.09,w*.21,(t*2)%1,2,9)
}
function skyTug(kind,w,h){
  const f=age();
  if(S.phase==='escaped'){skyArrival({},0,h*.5,w,true);return}
  if(S.phase!=='fight')return;
  if(kind==='yanhua'){
    skyBurst(0,-h*.46,w*.39,f*1.65,0,18);
    for(const s of [-1,1])skyBurst(w*.41*s,-h*.22,w*.21,(f*1.68+.2*s+1)%1,2+s,12)
  }
  const dt=clock-S.tug;
  if(dt<.24)skyBurst((S.taps%2?1:-1)*.34*w,.22*h,w*(.13+.12*S.power/100),dt/.24,S.taps%6,10);
  if(rope==='yanhua'&&f<.4)skyBurst(0,h*.27,w*.55,f/.4,2,18)
}
function skySilk(){
  const g=c.createLinearGradient(-85,0,85,163);
  for(let i=0;i<=6;i++)g.addColorStop(i/6,skyColors[(i+Math.floor(clock*3))%6]);
  return g
}
function skyLoop(rx,ry,wind){
  for(let j=0;j<8;j++){
    const a=wind*.32+j*pi/4;
    star(rx*cos(a),ry*sin(a),7+4*sin(wind+j),4,j%2?'#ffef92':'#f8fdff')
  }
  if(S.phase==='throw')for(let j=1;j<=9;j++)
    star(38*sin(wind+j*.33),ry+12*j,13-j,4,skyColors[j%6])
}
function skyRopeTrail(x,y,bend,len){
  for(let i=0;i<9;i++){
    const p=1-(clock*.73+i/9)%1,q=1-p;
    const u=x*q*q*q+3*(x+bend)*p*q*q+3*(M-1.1*bend)*p*p*q+(M+9)*p*p*p;
    star(u,y+len*(1.17*p*q*q+2.07*p*p*q+p*p*p),6+3*sin(i+clock*6),4,skyColors[i%6])
  }
}
function skyNight(t){
  c.save();c.globalAlpha=smooth(clamp(t/.5));
  c.fillStyle=gradient(0,H,'#080c31','#262061','#762a88','#f5866b','#211243','#100d31');
  c.fillRect(0,0,W,H);
  for(let i=0;i<86;i++){
    const x=i*167%719,y=H*((i*43)%71)/100;
    if(i%7===0)star(x,y,5+3*sin(t*3+i),4,'#ffe8a2');
    else dot(x,y,1+.8*cos(t*3+i),'#e8dfff')
  }
  for(let j=0;j<2;j++)for(let i=0;i<8;i++){
    const x=i*109-33*j,y=H*(.606+.046*j+.034*cos(i*11+j));
    const wall=j?'#21143e':'#51205b';
    rect(x-58,y,116,H-y,0,wall);
    for(let k=-2;k<=2;k++)rect(x+18*k-5,y+15,9,19,1,k%3?'#ffac52':'#fa625b');
    caiPath([x-77,y-16,x-43,y-6,x,y-63,x+43,y-6,x+77,y-16,x+58,y+8,x,y+7,x-59,y+8,x-77,y-16],wall,'#f39763',2)
  }
  // 屋檐下的河面映出窗灯和夜空。
  const shore=H*.746;
  c.fillStyle=gradient(shore,H-shore,'#573066','#301946','#151136');c.fillRect(0,shore,W,H-shore);
  for(let j=0;j<92;j++){
    const f=(j*37%97)/97,x=45+125*(j%6)+24*sin(t*1.8+j),y=shore+(H-shore)*f;
    const k=4+14*(1-f)*(1+sin(j+t*3));
    line([x-k,y,x+k,y],j%3?'#f5a87547':'#e19aff59',2+2*(1-f))
  }
  for(const s of [-1,1]){
    for(let j=0;j<3;j++){
      const x=M+s*(322-39*j),y=H*(.29+j*.099)+11*sin(t*1.8+j);
      glow(x,y,69,'255,107,57',.65);skyLamp(x,y,.74+.17*(j%2))
    }
  }
  c.restore()
}
function skyFinale(t){
  const art=legendCues.yanhua,scale=Math.min(H/1400,1),cy=H*.445;
  c.save();c.lineCap=c.lineJoin='round';skyNight(t);
  // 烟花在两侧循环，中央留给年份和福字。
  for(let j=0;j<6;j++){
    const f=(t-.37-j*.31)%3.36;
    if(f<0)continue;
    const x=M+(j%2?1:-1)*(190+52*sin(14*j)),y=H*(.21+.115*(j%3));
    if(f<.52){
      const p=f/.52;
      for(let k=0;k<13;k++){
        const u=Math.max(0,p-k*.014);
        dot(M+(x-M)*u,H*.59+(y-H*.59)*u,4.2-k*.26,k?'#ffe18f':'#fff')
      }
    }else skyBurst(x,y,168+39*cos(j), (f-.52)/1.52,j,36)
  }
  if(t>3.62){
    skyBurst(M+204,H*.198,146,((t-3.62)%2.76)/1.69,2,34);
    skyBurst(M-211,H*.328,138,((t-4.62)%2.76)/1.58,4,30)
  }
  if(t<1.55){
    const p=ease(t/1.16),y=H*(.51-.29*p);
    c.save();c.globalAlpha=1-smooth(clamp((t-.87)/.53));
    for(let i=1;i<20;i++)star(M+sin(t*9+i*.52)*i*3,y+i*14,23-i,4,skyColors[i%6]);
    c.translate(M,y);c.rotate(.16*sin(t*6));const w=scale*(337-191*p);
    drawPose('yanhua',1,w,w);c.restore()
  }
  skyBurst(M,H*.231,292,(t-1.08)/1.57,1,52);
  if(t>=1.5){
    const q=smooth(clamp((t-2.43)/.45));
    for(let i=0;i<4;i++){
      const v=ease((t-1.5-i*.085)/.38),x=M+(i-1.5)*(104-58*q),y=H*(.268-.087*q);
      c.save();c.globalAlpha=v;
      skyBurst(x,y,98,(t-1.5-i*.085)/.86,i,15);
      goldText('2027'[i],x,y,(154-83*q)*(.6+.4*v),115-64*q,true);
      if(q<1)for(let j=0;j<5;j++){
        const angle=t*3.2+1.257*j+i;
        star(x+41*cos(angle),y+57*sin(angle),(1-q)*(5+3*cos(angle*4)),4,'#fffcd6')
      }
      c.restore()
    }
  }
  if(t>2.5){
    const p=ease((t-2.5)/.32),q=smooth(clamp((t-3.04)/.55)),y=H*(.344-.08*q);
    skyBurst(M,y,303,(t-2.5)/1.55,1,58);
    c.save();c.translate(M,y);c.globalAlpha=p;
    const k=(1-.71*q)*p*scale;c.scale(k,k);
    c.save();c.rotate(pi/4);
    rect(-96,-96,192,192,17,caiRuby(-96,192),'#ffdc77',6);
    rect(-86,-86,172,172,13,null,'#ffc450',2);c.restore();
    goldText('福',0,1,162,166,true);c.restore()
  }
  if(t>2.94){
    const q=ease((t-2.94)/.56),w=scale*413*(.52+.48*q);
    const y=cy-H*.125*(1-q)+7*sin(3.7*t);
    c.save();c.globalAlpha=q;glow(M,y,w*.69,'255,204,111',.75);
    caiCloud(M,cy+scale*178,433*scale,t);
    c.translate(M,y);c.rotate(.044*sin(3*t));drawPose('yanhua',7,w,w);c.restore();
    for(let j=0;j<10;j++)twinkle(M+220*scale*cos(j*2.4+t*.4),y+182*scale*sin(j*2.4+t*.4),6+5*sin(t*6+j));
  }
  if(t>=3.32){
    const y=H*.742;
    c.save();c.translate(M,y);c.scale(1,scale);
    c.globalAlpha=ease((t-3.32)/.36);
    rect(-305,-139,610,287,36,gradient(-139,287,'#502063','#291650','#170f39'),'#ffc96c',4);
    rect(-294,-128,588,265,30,null,'#bd805b',2);
    rect(-164,-159,328,87,38,gradient(-159,87,'#6d2853','#40174e','#341744'),'#ffcf71',3);
    for(const s of [-1,1])skyBloom(s*206,-114,29);
    goldText(art.title,0,-117,68,342,true);
    art.lines.forEach((msg,i)=>{
      const v=smooth(clamp((t-3.5-.25*i)/.5));
      c.globalAlpha=v;textAt(msg,0,-34+i*61+15*(1-v),46,'#fff4c4','#511236',3,555,true)
    });
    c.restore()
  }
  closeRare(true,t);c.restore()
}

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


// 原创方块羊。用正交投影画长方体，首次见到时一次生成四步跑姿、三种挣扎、拜年和逃跑。
let blockSheet;
function cubeSheet(){
  if(blockSheet)return blockSheet;
  const sheet=document.createElement('canvas');sheet.width=sheet.height=1080;
  const g=sheet.getContext('2d');
  const white=['#fffefa','#fff4db','#cedadf'],snowy=['#f8fcff','#e2ecf2','#9bb6c6'];
  const gold=['#fff28b','#ffbf32','#cc6216'],amber=['#ffe97a','#f28d26','#9e4917'];
  const ink=['#473748','#392638','#271b2b'],pink=['#ffbfaf','#ff8879','#da5551'];
  const scarf=['#83f5cc','#10bca4','#067a7d'],skin=['#fff0ca','#ffdbb7','#e6a177'];
  for(let i=0;i<9;i++){
    const run=i<4||i===8,wave=i===7;
    const a=run?.76:wave?.31:i===5?-.16:.17;
    const ca=cos(a),sa=sin(a);
    function pt(x,y,z){return [x*ca+z*sa,y*.969+(x*sa-z*ca)*.245]}
    function face(points,color,border){
      g.beginPath();g.moveTo(...points[0]);
      for(let j=1;j<points.length;j++)g.lineTo(...points[j]);
      g.closePath();g.fillStyle=color;g.fill();
      g.strokeStyle=border?'#533242':color;g.lineWidth=border?.105:.022;g.stroke()
    }
    function box(x,y,z,w,h,d,col,border=true){
      const u=x+w,v=y+h,b=z+d,s=sa>0?u:x;
      face([pt(x,y,z),pt(u,y,z),pt(u,y,b),pt(x,y,b)],col[0],border);
      face([pt(s,y,z),pt(s,y,b),pt(s,v,b),pt(s,v,z)],col[2],border);
      face([pt(x,y,z),pt(u,y,z),pt(u,v,z),pt(x,v,z)],col[1],border)
    }
    g.save();g.translate(180+i%3*360,180+Math.floor(i/3)*360);g.scale(18.1,18.1);
    g.rotate(i===5?-.13:i===6?.13:wave?-.065:0);
    g.lineJoin='round';
    const step=[1,0,-1,0,0,-.5,.5,0,1][i];
    box(-1,-1,5,2,2,1.7,snowy);
    for(const z of (run?[3.25,-2.35]:[3.25]))for(const side of [-1,1]){
      const off=side*step*(z>0?1:-1);
      const y=3.2-(off>.25||i===1?.85:0),x=side*2.27-.88;
      box(x,y,(run?z:.3)+off,1.76,2.7,1.7,skin);
      box(x-.07,y+2.55,(run?z:.3)+off-.09,1.91,1.26,1.88,ink)
    }
    box(-3.64,-1.86,-2.78,7.28,6.16,8.46,white);
    box(-2.93,-2.6,1.24,6.22,.9,3.42,snowy,false);
    box(3.5,-.72,.42,.54,2.84,3.5,white,false);
    box(-3.86,.24,-3.53,7.72,1.48,2.87,scarf);
    box(1,1.56,-3.63,1.57,1.94,.66,scarf);
    box(-.72,1.64,-4.12,1.5,1.45,.98,gold);
    box(-.39,2.49,-4.16,.73,.24,.05,ink,false);
    box(-4,-5.7,-5.14,8,6.3,4.88,white);
    for(const sign of [-1,1]){
      box(sign*4.37-.92,-3.17,-3.89,1.88,1.28,1.52,skin);
      box(sign*4.37-.56,-2.92,-3.95,1.12,.62,.1,pink,false);
      box(sign*3.35-1.18,-6.48,-3.36,2.36,2.18,2.36,amber);
      box(sign*3.57-.85,-6.1,-3.8,1.7,1.72,.56,gold);
      box(sign*3.58-.39,-5.67,-3.86,.82,.75,.12,amber,false)
    }
    box(-3.2,-4.14,-5.39,6.4,4.29,.47,skin);
    box(-3.75,-5.93,-5.49,7.5,1.89,2.35,white);
    box(-1.55,-6.66,-5.62,3.1,2.98,2.36,white);
    for(const s of [-1,1]){
      const x=s*1.74;
      if(wave||i===5||(i===6&&s<0)){
        box(x-.58,-2.74,-5.56,1.16,.29,.22,ink,false);
        box(x-.31,-3.04,-5.56,.62,.31,.22,ink,false)
      }else{
        box(x-.43,-3.32,-5.54,.88,1.24,.17,ink,false);
        box(x-.31,-3.23,-5.61,.35,.38,.08,white,false)
      }
      box(s*2.48-.47,-1.82,-5.48,.94,.44,.11,pink,false)
    }
    box(-1.04,-2.07,-5.83,2.08,1.5,.54,white);
    box(-.38,-1.96,-5.98,.76,.46,.21,ink,false);
    box(-.26,-1.48,-5.99,.53,i===4?.87:.39,.17,pink,false);
    if(!run)for(const s of [-1,1]){
      const x=wave?s*1.34:s*3.09,y=wave?1.31:1.9+s*(i-5)*.62;
      box(x-.86,y,-4.41,1.72,1.94,1.8,skin);
      box(x-.91,y-.08,-5.35,1.82,1.52,1.18,ink);
      box(x-.75,y+.04,-5.47,1.48,.28,.18,gold,false)
    }
    g.restore()
  }
  blockSheet=sheet;return sheet
}
function extraTrail(key,w,h,p){
  if(key==='drum'){
    const u=p*2%1;
    c.save();c.globalAlpha=1-u;ring(-w*.16,h*.28,w*(.13+.19*u),'#fff2a1',3);c.restore()
  }else if(key==='kite'){
    for(let j=0;j<3;j++){
      c.beginPath();c.moveTo(.29*w,-h*.26+j*6);
      c.quadraticCurveTo(.53*w,-h*(.13+.11*sin(p*tau+j)),.71*w,h*(-.3+.07*cos(tau*p+j)));
      paint(null,['#fff8b5','#f1541b','#32ddab'][j],w*.012)
    }
  }else if(key==='block'){
    for(let j=0;j<4;j++){
      const u=(j*.25+p)%1,x=w*(.24+.54*u),y=h*(.1+u*.19+.08*sin(tau*u+j));
      c.save();c.globalAlpha=1-u;
      rect(x,y,w*.055,w*.055,0,j%2?'#76ffbd':'#ffe373');
      c.restore()
    }
  }
}
function extraGifts(key,t,cy){
  if(key!=='kite'&&key!=='drum')return;
  for(const s of [-1,1]){
    c.save();c.translate(M+s*249,cy);c.scale(s,1);
    if(key==='kite'){
      for(let j=0;j<3;j++){
        const u=(t*.29+j/3+s*.1+1)%1;
        c.save();c.translate(22*sin(7*u+j),H*(.23-.45*u));c.rotate(.44*sin(7*u+j));
        c.globalAlpha=sin(pi*u);
        c.beginPath();c.moveTo(0,47);c.bezierCurveTo(26,92,-48,111,9,155);paint(null,'#fff8c7',3);
        for(const side of [-1,1]){
          c.scale(-1,1);c.beginPath();c.moveTo(0,-40);c.lineTo(34,-6);c.lineTo(0,48);c.closePath();
          paint(side>0?'#10b68f':'#f4422c','#ffd563',3)
        }
        star(0,-5,12,4,'#fff2a2');c.restore()
      }
    }else{
      const q=(t*2.4+(s+1)*.25)%1;
      c.translate(0,36*sin(t*5+s));c.rotate(.21*s);
      c.globalAlpha=1-q;ring(0,0,59+90*q,'#fff2a3',7*(1-q));c.globalAlpha=1;
      dot(0,0,62,'#9a1119');dot(0,0,55,'#ffa21c');dot(0,0,49,'#fff4ce');
      blossom(0,0,37);
      for(let j=0;j<12;j++)dot(56*cos(j*pi/6),56*sin(j*pi/6),4,'#fffacd');
      const yy=-26-67*Math.sin(q*pi);
      line([43,-157,6,yy],'#efb83f',11);dot(6,yy,18,'#d52315');dot(1,yy-5,6,'#ff9f41')
    }
    c.restore()
  }
}
function blockLand(t,y,r){
  c.fillStyle=gradient(0,H,'#186e93','#60dfd8','#fff6a3','#117870','#073251');c.fillRect(0,0,W,H);
  for(let j=0;j<8;j++){
    const x=((125*j+t*21)%940)-140,h=H*(.12+.058*j);
    c.fillStyle='#fffee5aa';c.fillRect(x,h,122,21);c.fillRect(x+27,h-24,54,25);
    if(j%2)c.fillRect(x+41,h-39,20,17)
  }
  for(let j=0;j<38;j++){
    const x=j*20,b=H*.68-Math.round((Math.abs(x-M)*.39+35*sin(j*61))/20)*20;
    c.fillStyle='#3c9785';c.fillRect(x,b,21,H-b);c.fillStyle='#9cdd72';c.fillRect(x,b,21,20)
  }
  c.fillStyle=gradient(.56*H,H*.32,'#03424600','#024344','#062d48');c.fillRect(0,H*.56,W,H*.44);
  const w=r*.32;
  for(let row=0;row<3;row++)for(let col=0;col<5;col++){
    const u=ease((t-.053*(col+row*2))/.48),x=M+(col-2)*w+(row-.5)*w*.42;
    const b=y+r*.6+row*w*.24+(1-u)*320;
    c.save();c.translate(x,b);c.globalAlpha=u;
    c.fillStyle='#834b32';c.fillRect(-w*.5,0,w,w*.6);
    c.fillStyle='#59a340';c.fillRect(-w*.5,0,w,w*.19);
    c.beginPath();c.moveTo(-w*.5,0);c.lineTo(-w*.92,-w*.24);c.lineTo(.08*w,-.24*w);c.lineTo(.5*w,0);c.closePath();paint(col%2?'#a8e353':'#cbf374');
    c.beginPath();c.moveTo(-w*.5,0);c.lineTo(-w*.5,w*.6);c.lineTo(-.92*w,.36*w);c.lineTo(-.92*w,-.24*w);c.closePath();paint('#456c35');
    c.restore()
  }
  for(let i=0;i<30;i++){
    const u=(t*.21+i*.381)%1;
    c.save();c.globalAlpha=sin(u*pi);c.fillStyle=['#feeb67','#fff','#25bf91'][i%3];
    c.fillRect(M+(i%2?-1:1)*(200+80*sin(t+i)),H*(.67-u*.46),13,13);c.restore()
  }
}
function blockFinale(t){
  const key='block',art=legendCues[key],r=Math.min(286,H*.197),y=H*.416;
  c.save();
  blockLand(t,y,r);
  const q=ease((t-.42)/.91),box=specialFrames[key][7];
  const w=r*1.72*(.55+.45*q);
  c.save();c.globalAlpha=q;c.translate(M,y-(1-q)*r+sin(t*3)*9);
  c.rotate(.05*sin(4*t));drawPose(key,7,w,w*box[3]/box[2]);c.restore();
  rect(M-205,H*.154-54,410,108,3,'#094458','#f9f5a1',6);
  textAt(art.title,M,H*.154,76,'#fffad2','#194036',5,375,true);
  const yr=H*.704;
  c.globalAlpha=ease((t-1.01)/.5);
  for(const s of [-1,1]){
    line([M+s*104,yr,M+s*218,yr],'#ffdd87',3);
    rect(M+s*220-9,yr-9,18,18,1,'#ffec7e')
  }
  goldText('2027',M,yr,64,177,true);
  art.lines.forEach((msg,i)=>{
    const v=ease((t-1.28-i*.32)/.64);c.globalAlpha=v;
    textAt(msg,M+7,H*(.768+.06*i)+16*(1-v),Math.min(51,hudY()-64),'#fff4c3','#023345',6,615,true)
  });
  c.globalAlpha=1;closeRare(true,t);c.restore()
}

// 两个传说共享字幕的排布，回放使用同一条动画时间线。
const midnight=1.8;
const legendCues={
  yanhua:{id:'yanhua',clip:'celestial',colors:['#321149','#7e3dd6','#64faff'],title:'烟花盛世',lines:['愿你所念皆星河，','所盼皆如愿，所行皆坦途，','人生如烟花般绚烂！']},
  caishen:{id:'caishen',clip:'dragon',colors:['#731515','#d61414','#ffc421'],title:'财神送福',lines:['愿你财源滚滚来，福气满满在，','日日有惊喜，年年有余财！']},
  block:{id:'block',clip:'win',title:'方块奇遇',lines:['愿你把每一天的小快乐，','一块一块搭成大幸福！']},
  paper:{id:'paper',clip:'snip',colors:['#750b21','#e61731','#fff1cd'],title:'剪纸迎春',lines:['愿你窗上有花，家里有笑，','想念的人都在身旁！']},
  time:{id:'time',clip:'bell',colors:['#472204','#b96809','#82ffed'],title:'岁岁如愿',lines:['愿你在钟声里许下的心愿，','都在好时光里一一实现！']}
};
function timeStopped(){return S.phase==='fight'&&S.target?.key==='time'&&age()<.86}
function sceneClock(){return timeStopped()?S.began:clock}
function ring(x,y,r,col,w){
  c.beginPath();c.arc(x,y,r,0,tau);paint(null,col,w)
}
function blossom(x,y,r,red='#c1131f',cut='#ffe9c2'){
  c.save();c.translate(x,y);c.scale(r/32,r/32);
  for(let i=0;i<5;i++){
    c.rotate(tau/5);
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-27,-15,-11,-37,0,-29);
    c.bezierCurveTo(11,-37,27,-15,0,0);paint(red);
    dot(0,-17,3.5,cut,8)
  }
  dot(0,0,8,'#ffcd53');dot(0,0,4,red);c.restore()
}
function legendCharm(id){
  if(id==='yanhua'){skyBloom(0,0,28);return}
  if(id==='caishen'){
    for(let j=-2;j<=2;j++)line([0,15,5*j,39-Math.abs(j)*3],j%2?'#ffe782':'#d91412',4);
    yuan(0,2,.56);return
  }
  if(id==='paper'){
    for(const s of [-1,1]){line([s*2,11,s*9,35],'#780709',7);line([s*2,11,s*9,35],'#ffb03d',3)}
    c.save();c.rotate(pi/4);rect(-20,-20,40,40,3,'#ffe294','#9a1711',3);c.restore();
    blossom(0,0,21);return
  }
  line([0,-22,0,-30],'#ffd465',8);dot(0,0,25,'#744000');dot(0,0,22,'#ffe184');
  dot(0,0,18,'#074249');line([-9,-4,0,0,5,-13],'#ffdb74',4);dot(0,0,3,'#fff9cf')
}
function clockFace(r,turn,compact){
  c.save();c.scale(r/300,r/300);
  dot(0,0,299,'#052731');ring(0,0,295,'#a95a13',10);ring(0,0,298,'#fff3aa',4);
  ring(0,0,283,'#eaa045',5);ring(0,0,219,'#eaa045',4);
  dot(0,0,215,gradient(-215,430,'#164a51','#071e34','#16525c'));
  for(let j=0;j<(compact?12:60);j++){
    const big=compact||j%5===0;
    c.rotate(tau/(compact?12:60));line([0,-280,0,big?-259:-270],big?'#fff4b4':'#d2ae77',big?6:2)
  }
  if(!compact){
    for(let j=1;j<=12;j++){
      const a=j*tau/12;textAt(['','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'][j],240*sin(a),-240*cos(a),32,'#ffdf94',null,0,73)
    }
    for(let j=0;j<24;j++){c.rotate(pi/12);star(0,-201,j%2?5:10,4,'#ffd887')}
  }
  for(const [angle,len,w] of [[turn/12,151,16],[turn,216,10]]){
    c.save();c.rotate(angle);line([0,37,0,-len],'#96500f',w+5);
    line([0,37,0,-len],'#ffe196',w);star(0,-len,18,4,'#fff0aa');c.restore()
  }
  dot(0,0,19,'#d0871a');dot(0,0,12,'#fff0b2');c.restore()
}
function legendWalk(key,w,h,p,i){
  if(key==='paper'){
    for(let j=0;j<3;j++){
      const q=(p+j/3)%1;
      c.save();c.globalAlpha=.86*(1-q);c.translate(w*(.31+.36*q),h*(.25+.12*sin(q*tau+j)));c.rotate(q*4);
      blossom(0,0,w*.07);c.restore()
    }
    // 只有跃起转身时才露出纸边，落地前恢复正面。
    const fold=clamp(1-Math.abs(p-.55)/.115);
    c.scale(1-.95*fold,1);return
  }
  for(let j=2;j>=1;j--){
    c.save();c.translate(w*.145*j,-h*.033*j);c.globalAlpha=j===1?.26:.12;
    drawPose(key,(i+4-j)%4,w,h);c.restore()
  }
  c.save();c.translate(.065*w,-.135*h);clockFace(w*.525,-tau*p,true);c.restore()
}
function freezeRing(){
  const u=age()/.86;
  c.save();c.fillStyle='rgba(4,37,58,.33)';c.fillRect(0,0,W,H);
  c.translate(M,base-166);c.globalAlpha=.75*clamp((1-u)*5);
  const r=184+100*ease(u);
  ring(0,0,r,'#ffde8e',3);ring(0,0,r+9,'#8de6de',2);
  for(let i=0;i<36;i++){c.rotate(tau/36);line([0,-r,0,-r+(i%3?9:26)],'#ffefaf',i%3?2:6)}
  c.restore()
}
function foldRam(w,h,i,t){
  // 分四片沿交替折痕收起，再从中心打开。
  const f=clamp(Math.min(t/.19,(.56-t)/.23)),k=1-.89*f;
  const [x,y,sw,sh]=specialFrames.paper[i];
  for(let j=0;j<4;j++){
    c.save();c.translate((j-2)*w*k/4,0);c.transform(k,(j%2?1:-1)*f*.32,0,1,0,0);
    c.drawImage(paperRam,x+sw*j/4,y,sw/4,sh,0,-h/2,w/4,h);
    if(f>.1){c.globalAlpha=f*f;c.fillStyle=j%2?'#a10a17':'#ed2c22';c.fillRect(0,-h/2,w/4+1,h)}
    c.restore()
  }
}
// 红纸纹样由十二个重复的镂空花瓣拼成。
function paperRosette(t){
  const red='#bd1021',cut='#fff1ca';
  dot(0,0,302,red);dot(0,0,294,cut);
  ring(0,0,287,red,4);ring(0,0,208,red,13);ring(0,0,194,red,3);
  for(let j=0;j<12;j++){
    c.rotate(pi/6);
    c.beginPath();c.moveTo(0,-204);c.bezierCurveTo(-66,-213,-75,-279,0,-299);
    c.bezierCurveTo(75,-279,66,-213,0,-204);paint(red);
    for(const s of [-1,1]){
      c.save();c.translate(s*37,-238);c.rotate(s*.5);
      dot(0,0,5,cut,16);c.restore();
      line([s*36,-226,s*50,-211,s*65,-234],red,6)
    }
    blossom(0,-254,32,cut,red);
    star(0,-219,7,4,cut);c.save();c.rotate(pi/12);
    star(0,-265,14,4,red);dot(0,-282,4,red);c.restore()
  }
  for(let j=0;j<8;j++){
    c.rotate(pi/4);
    c.beginPath();c.moveTo(0,-96);c.quadraticCurveTo(-100,-146,0,-196);
    c.quadraticCurveTo(100,-146,0,-96);paint('#ffbc80')
  }
  glow(0,0,206,'255,246,185',.96)
}
function cutting(t){
  const q=clamp(t/1.1);
  c.save();c.translate(0,18);c.rotate(-.7+q*.9);
  const w=175-90*ease(q*3);
  for(let i=3;i>=0;i--){
    c.save();c.rotate(-.03*i);
    rect(-w+i*4,-151+i*5,2*w,292,3,i%2?'#9d0513':'#e92a22','#ffae4c',3);
    c.restore()
  }
  for(let i=0;i<4;i++)if(q>(i+1)*.18)star(w-6,-98+60*i,25,4,'#fff1ca');
  const y=-168+q*327;
  c.translate(w+38,y);c.rotate(-.45);
  for(const s of [-1,1]){
    c.save();c.rotate(s*(.06+.32*Math.abs(sin(12*q))));
    line([0,44,0,-82],'#79350d',13);line([0,44,0,-82],'#ffd570',8);
    ring(0,58,17,'#ad5b0a',10);ring(0,58,17,'#ffe687',5);c.restore()
  }
  dot(0,0,9,'#993d12');dot(0,0,5,'#fff0ac');c.restore()
}
function paperScene(t,r,y){
  c.fillStyle=gradient(0,H,'#ffc17e','#fff4d8','#ffeec6','#ffc37b');c.fillRect(0,0,W,H);
  for(let s of [-1,1]){
    c.save();c.translate(M,0);c.scale(s,1);
    for(let x of [314,343,351])line([x,0,x,H],'#aa1b20',x===314?5:3);
    for(let i=-1;i<H/60;i++)line([315,i*60,342,i*60+23,315,i*60+60],'#c63325',4);
    for(let x of [140,253,289]){
      const h=H*(x===140?.077:x===253?.152:.228);
      line([x,0,x,h],'#9e0a18',3);blossom(x,h,26)
    }
    c.restore()
  }
  c.save();c.translate(M,y);c.scale(r/302,r/302);
  if(t<1.12)cutting(t);
  else{
    const open=ease((t-1.12)/.88);
    c.save();c.scale(.06+.94*open,.54+.46*open);paperRosette(t);c.restore()
  }
  c.restore();
  for(let j=0;j<24;j++){
    const u=(t*.21+j*.618)%1;
    c.save();c.translate(M+((j%2?1:-1)*(253+52*cos(j*17+t))),H*(u*.83));
    c.rotate(j+t);c.globalAlpha=.7*sin(pi*u);rect(-6,-11,12,22,1,j%3?'#d42013':'#ffa51b');c.restore()
  }
}
function clockFireworks(t){
  if(t<0)return;
  for(let i=0;i<6;i++){
    const u=((t-.16*(i%3))%2.5)/1.62;
    if(u<=0||u>=1)continue;
    const x=M+(i%2?-1:1)*[246,275,187][i>>1],y=H*[.26,.55,.09][i>>1];
    c.save();c.translate(x,y+85*u*u);c.globalAlpha=1-u*u;
    const radius=(120+i*12)*(1-(1-u)**3);
    for(let j=0;j<22;j++){
      c.rotate(tau/22);const p=radius*(j%2?.69:1);
      line([0,p*(.75+.24*u),0,p],['#ffb43e','#72ffe9','#ff7150'][i%3],3);
      dot(0,p,3,'#fffbd7')
    }
    c.restore()
  }
}
function clockScene(t,r,y){
  const elapsed=t-midnight;
  c.fillStyle=gradient(0,H,'#06132c','#0a4549','#061729','#071326');c.fillRect(0,0,W,H);
  for(let i=0;i<65;i++){
    const u=(i*.3819+t*.035)%1;
    const x=(i*133.7)%W;
    dot(x,(1-u)*H,1.3+i%3,'#ffdf94');
    if(i%11===0)twinkle(x,(1-u)*H,5+3*sin(3*t+i))
  }
  c.save();c.translate(M,y);
  glow(0,0,r*1.6,'255,159,20',.47);
  const turn=-pi*.49*(1-clamp(t/midnight));
  clockFace(r,turn,false);
  if(elapsed<0){
    dot(0,0,r*.34,'#07192d');ring(0,0,r*.34,'#ecc576',3);
    const scale=1+.16*(1-(t%.6)/.6);
    goldText(String(Math.max(1,3-Math.floor(t/.6))),0,0,r*.48*scale,r*.51,true)
  }else{
    glow(0,0,r*1.14,'255,223,119',.85);
    if(elapsed<.9){
      c.globalAlpha=1-elapsed/.9;
      ring(0,0,r*(.7+elapsed),'#fff0a3',8);glow(0,0,520,'255,233,127',.95)
    }
  }
  c.restore();clockFireworks(elapsed)
}
function newBlessing(key,t){
  const art=legendCues[key],red=key==='paper';
  const r=Math.min(296,H*.208),cy=H*.424,start=red?1.51:midnight;
  c.save();
  if(red)paperScene(t,r,cy);else clockScene(t,r,cy);
  const u=ease((t-start)/.67);
  if(u>0){
    const box=specialFrames[key][7],h=r*1.21*(.45+.55*u);
    c.save();c.translate(M,cy+(1-u)*57+sin(t*3)*6);c.globalAlpha=u;
    dot(0,r*.591,r*.39,red?'#94261540':'#0239436e',12);
    drawPose(key,7,h*box[2]/box[3],h);
    for(let j=0;j<6;j++)twinkle(r*.61*cos(j*2.4+t*.7),r*.62*sin(j*2.4+t*.7),10+7*sin(t*4+j));
    c.restore()
  }
  const ty=H*.154;
  if(red){
    plaque(M,ty,378,Math.min(113,H*.087));goldText(art.title,M,ty,Math.min(77,H*.060),335)
  }else goldText(art.title,M,ty,Math.min(86,H*.066),424,true);
  const yy=H*.693;
  c.globalAlpha=ease((t-start-.12)/.48);
  for(let s of [-1,1]){
    line([M+s*112,yy,M+s*221,yy],red?'#c52a1f':'#efca79',3);
    if(red)blossom(M+s*224,yy,17);else twinkle(M+s*224,yy,13)
  }
  if(red)textAt('2027',M,yy,66,'#b11313',null,0,185,true);
  else goldText('2027',M,yy,66,185,true);
  art.lines.forEach((msg,i)=>{
    const q=ease((t-start-.34-.34*i)/.67);
    c.globalAlpha=q;
    const y=H*(.758+i*.061)+20*(1-q),sz=Math.min(51,H*.043);
    if(red)textAt(msg,M+8,y,sz,'#8b1814',null,0,596,true);
    else goldText(msg,M+8,y,sz,620,true)
  });
  c.globalAlpha=1;closeRare(!red,t);c.restore()
}

function flower(x,y,r,outer,center){
  c.save();c.translate(x,y);
  for(let i=0;i<5;i++){
    c.rotate(tau/5);dot(0,-r*.55,r*.45,outer);
    line([0,-r*.12,0,-r*.5],center,Math.max(1,r*.06));
  }
  dot(0,0,r*.26,'#ffce46');dot(-r*.07,-r*.05,r*.1,'#fff3ab');c.restore()
}
function springTrail(key,w,h,p){
  c.save();
  for(let i=0;i<3;i++){
    const t=(p*.999+i/3)%1;
    c.save();c.globalAlpha=.85*sin(pi*t);
    if(key==='tangyuan'){
      c.translate(w*(.19+.12*i+.04*sin(tau*t)),h*(-.42-.20*t));
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.09*w,-.03*h,.08*w,-.08*h,0,-.12*h);paint(null,'#fff9ec',w*.018)
    }else{
      c.translate(w*(.2+.49*t),h*(-.32+.62*t+.09*sin(tau*t+i)));c.rotate(tau*t+i);
      dot(0,0,w*.028,'#ff719c',w*.05)
    }
    c.restore()
  }
  c.restore()
}
function springGifts(key,t,cy){
  for(let side of [-1,1]){
    for(let j=0;j<5;j++){
      const u=(t*.29+.20*j+(side>0?.09:0))%1,angle=tau*u+1.8*j;
      c.save();c.translate(M+side*(254+44*sin(angle)),cy+(u-.5)*H*.455);
      c.globalAlpha=clamp(t*2.6)*clamp(6*Math.min(u,1-u));
      if(key==='plum'){
        c.rotate(angle);flower(0,0,20+9*sin(3*angle),'#de1641','#ffb3bd');
        dot(44,36,8,'#ff95ae',15)
      }else{
        c.rotate(.29*sin(2*angle));
        dot(0,0,26,'#8e5340');dot(0,0,24,j%2?'#ffd1dc':'#fff4df');
        dot(-6,-14,9,'#ffffffaa',4);
        for(const s of [-1,1]){
          dot(s*10,-2,2.5,'#582b24',3.4);dot(s*15,5,4,'#ff96a0',2.8)
        }
        c.beginPath();c.arc(0,2,5,.25,pi-.25);paint(null,'#73231c',2.5)
      }
      c.restore()
    }
  }
}

// 史诗祝福两侧的小挂饰共用游戏的等分辨率缓存，逐帧只调整位置与角度。
function charmPair(key,t,cy){
  const jade=key==='ruyi',q=ease(t/.48);
  for(const side of [-1,1]){
    c.save();c.globalAlpha=q;
    c.translate(M+side*(263+8*sin(t*3)),cy+(jade?-45:0)+22*sin(t*3+side));
    c.rotate((jade?side*.46:0)+.13*sin(t*4+side));
    c.scale(side*(.6+.4*q),.6+.4*q);
    layer('charm-'+key,0,-56,-94,112,188,()=>{
      c.translate(56,94);
      if(jade){
        c.beginPath();c.moveTo(0,-39);c.bezierCurveTo(-36,11,27,15,-3,60);
        paint(null,'#744316',23);paint(null,'#ffe38b',19);paint(null,'#0c996a',13);paint(null,'#6be9b2',5);
        for(const [x,y,r] of [[-23,-32,20],[23,-32,20],[0,-49,24]]){
          dot(x,y,r+3,'#8a491a');dot(x,y,r+1,'#ffdc72')
        }
        for(const [x,y,r] of [[-23,-32,18],[23,-32,18],[0,-49,22]])dot(x,y,r,'#0ba67b');
        c.beginPath();c.arc(0,-46,11,.2,5.6);paint(null,'#ffeeac',4);
        dot(-6,-62,6,'#d2ffe7',3);dot(-4,58,10,'#ffd974');dot(-4,58,6,'#e5311e')
      }else{
        for(const x of [-13,13]){
          line([x,26,x,61],'#a5151a',6);
          for(let j=-2;j<=2;j++)line([x,54,x+j*4,81-Math.abs(j)],j%2?'#ff6940':'#ce1620',4);
          dot(x,50,7,'#ffcc5e')
        }
        c.translate(0,-14);
        for(let i=0;i<4;i++){
          c.rotate(pi/2);c.beginPath();c.ellipse(0,-29,11,19,0,0,tau);
          paint(null,'#82112a',11);paint(null,'#fc4730',7);paint(null,'#ff9663',2)
        }
        c.rotate(pi/4);
        function strand(x,y,u,v){
          line([x,y,u,v],'#921028',13);line([x,y,u,v],'#ff4826',9);
          line([x-1.2,y-1.2,u-1.2,v-1.2],'#ff9960',2)
        }
        for(const a of [-15,0,15])strand(a,-21,a,21);
        for(const a of [-15,0,15])strand(-21,a,21,a);
        for(const a of [-15,15])strand(a,-6,a,6);
        strand(0,-20,0,-10);strand(0,10,0,20);
        dot(0,0,6,'#ffd970')
      }
    });
    c.restore()
  }
}

// 套中时红扇迅速离开，祝福时蓝扇横扫，在遮住脸的那一帧换成金脸。
function maskFan(w,h,t,won){
  const q=won?2*t-1:t;
  const r=Math.min(w*.50,h*.46);
  c.save();c.translate(-.085*w+q*w*.78,h*.18);
  c.rotate(q*1.19);
  c.globalAlpha=clamp((1-Math.abs(q))*2.5);
  const a=-pi*.5-1.08;
  for(let j=0;j<12;j++){
    const begin=a+j*.18;
    c.beginPath();c.moveTo(0,0);c.arc(0,0,r,begin,begin+.183);c.closePath();
    paint(won?(j%2?'#1b3c9a':'#0b2361'):(j%2?'#ee3325':'#a10e1d'),'#ffcb56',1.7);
    star(r*.79*cos(begin+.09),r*.79*sin(begin+.09),r*.052,4,'#fff09c')
  }
  c.beginPath();c.arc(0,0,r,a,a+2.16);paint(null,'#ffe389',5);
  dot(0,0,10,'#ffbf30');dot(0,0,6,'#9a310c');
  c.restore()
}
function candyShower(t,cy){
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const u=(t*.26+i/3+(side+1)*.08)%1;
    c.save();
    c.globalAlpha=clamp(7*Math.min(u,1-u))*clamp(3*t);
    c.translate(M+side*(250+42*sin(tau*u+i)),cy+(u-.5)*H*.47);
    c.rotate(side*(.35+.2*sin(t*3+i)));
    line([0,-44,0,65],'#9c450f',7);line([0,-44,0,65],'#ffda79',4);
    for(const y of [24,-5,-34]){
      dot(0,y,17,'#8e160d');dot(0,y-2,15,'#f83b27');
      dot(-3,y-6,10,'#ff653c');dot(-5,y-9,5,'#fff6d8',3)
    }
    star(12,-44,11,4,'#fff5aa');c.restore()
  }
}
function epicTrail(key,w,h,p){
  if(key==='ruyi'||key==='xijie'){
    const jade=key==='ruyi',u=(p+.28)%1;
    const x=w*(jade?.02:-.16),y=h*(jade?.09:.22);
    star(x,y,w*(.024+.034*sin(pi*u)),4,jade?'#dbffea':'#ffe79b',null,.3*u);
    return
  }
  extraTrail(key,w,h,p);
  if(key==='hawthorn'){
    const u=(p+.3)%1;
    twinkle(w*(.18+u*.14),h*(-.17-.22*u),w*(.022+.045*sin(pi*u)));return
  }
  if(key==='plum'||key==='tangyuan')return springTrail(key,w,h,p);
  if(key!=='yuanbao'&&key!=='firecracker')return;
  c.save();
  if(key==='yuanbao'){
    for(let i=0;i<2;i++){
      const u=(p+i*.5)%1;
      const r=w*(.036+.05*sin(pi*u));
      const x=w*(.025+i*.31),y=-h*(.37+u*.15);
      star(x,y,r,4,'#fff198',null,u*.37);
      star(x,y,r*.62,4,'#ffffff',null,u*.37);
    }
  }else{
    for(let i=0;i<4;i++){
      const u=(p+i*.25)%1;
      c.save();c.translate(w*(.35+u*.30),h*(.08+.28*u+.09*sin(tau*u+i)));
      c.rotate(u*7+i);c.globalAlpha=1-u*u;
      c.fillStyle=i%2?'#ffd65b':'#f53621';
      c.fillRect(-w*.025,-w*.012,w*.05,w*.024);c.restore();
    }
  }
  c.restore();
}
function epicGifts(key,t,cy){
  if(key==='ruyi'||key==='xijie')return charmPair(key,t,cy);
  extraGifts(key,t,cy);
  if(key==='hawthorn')return candyShower(t,cy);
  if(key==='plum'||key==='tangyuan')return springGifts(key,t,cy);
  if(key!=='yuanbao'&&key!=='firecracker')return;
  const coins=key==='yuanbao';
  c.save();
  for(const side of [-1,1]){
    for(let j=0;j<(coins?4:16);j++){
      const u=(t*(coins?.49:.69)+j*(coins?.25:.0625)+(side>0?.13:0))%1;
      const a=tau*u+j*8+side;
      c.save();
      c.translate(M+side*(249+58*sin(a)),cy+(u-.5)*H*.456);
      c.globalAlpha=clamp(t*2.6)*clamp(6*Math.min(u,1-u));
      if(coins){
        c.rotate(.35*sin(a));
        c.scale(.32+.68*Math.abs(cos(a*1.5)),1);
        dot(0,2,23,'#bd540c');dot(0,0,22,'#ffe180');
        dot(0,0,18,'#e89316');dot(0,0,15,'#ffcc37');
        rect(-6,-6,12,12,1,'#09634e','#ffed91',2);
        star(-13,-12,7,4,'#fffdda')
      }else{
        c.rotate(a*1.7);
        const col=['#f33c23','#ffc542','#9d0f0a','#ff8673'][j%4];
        rect(-6,-12,12,24,2,col,'#ffce66',1.4);
        c.fillStyle='#fff2a3';c.fillRect(-5,-9,10,3);
      }
      c.restore();
    }
  }
  c.restore();
}

'use strict';
// 前四帧行走，第五至七帧挣扎，最后两帧分别为祝福和逃脱。
const specialFrames={
  yanhua:Array.from({length:9},(_,i)=>[i%3*440,Math.floor(i/3)*440,440,440]),
  caishen:Array.from({length:9},(_,i)=>[i%3*420,Math.floor(i/3)*450,420,450]),
  block:Array.from({length:9},(_,i)=>[i%3*360,Math.floor(i/3)*360,360,360]),
  paper:[[53, 25, 326, 361], [471, 25, 322, 358], [867, 25, 335, 352], [53, 433, 320, 365], [447, 430, 356, 369], [872, 428, 352, 372], [27, 841, 354, 378], [453, 844, 341, 377], [851, 862, 378, 333]],time:[[53, 27, 317, 360], [464, 27, 313, 345], [863, 27, 337, 354], [52, 430, 317, 358], [447, 428, 353, 358], [875, 430, 349, 357], [21, 828, 341, 391], [434, 829, 353, 387], [850, 850, 383, 331]],
  dragon:[[10,4,398,355],[413,6,390,364],[814,21,414,354],[9,409,399,365],[438,411,330,370],[810,426,421,352],[10,812,401,405],[441,808,356,414],[807,818,432,370]],
  aries:[[67,24,301,353],[478,24,297,353],[879,24,313,353],[67,416,293,365],[461,415,327,362],[865,413,341,371],[46,807,336,396],[433,804,388,409],[862,836,363,319]],
};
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
  if(!flee)epicTrail(a.key,w,h,p);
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
  const y=hudY();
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
  if(lit)textAt(label,0,0,sz,fill,'rgba(255,176,64,.22)',sz*.14,max,true);
  textAt(label,0,sz*.045,sz,'#82390d','#501e07',sz*.045,max,true);
  textAt(label,0,0,sz,fill,'#ffdc79',sz*.018,max,true);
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
  epicGifts(key,t,cy);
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
  for(const r of [232,241,294,302])circle(r,r===302?3:1.6,'#ffe294');
  for(let j=0;j<12;j++){
    const a=j*tau/12;
    g.save();g.rotate(a+pi/12);
    g.beginPath();g.moveTo(0,-242);g.lineTo(0,-294);g.lineWidth=2;g.strokeStyle='#ffdc88';g.stroke();g.restore();
    g.save();g.translate(267*sin(a),-267*cos(a));g.scale(j?1.18:1.46,j?1.18:1.46);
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
  const yy=hudY()+8-25*(1-title);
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
  const yy=hudY()+22-30*(1-title);
  goldText('星辰赐福',M,yy,Math.min(127,H*.091),547,true);
  twinkle(M,hudY()-64,15);
  for(let s of [-1,1])line([M+s*26,hudY()-64,M+s*111,hudY()-64],'#edbb64',1.5);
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
