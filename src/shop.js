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
