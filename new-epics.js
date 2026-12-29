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
