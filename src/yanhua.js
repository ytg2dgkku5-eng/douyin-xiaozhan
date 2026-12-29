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
