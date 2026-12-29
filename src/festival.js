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
    textAt(msg,M+7,H*(.768+.06*i)+16*(1-v),Math.min(51,H*.041),'#fff4c3','#023345',6,615,true)
  });
  c.globalAlpha=1;closeRare(true,t);c.restore()
}
