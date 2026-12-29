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
