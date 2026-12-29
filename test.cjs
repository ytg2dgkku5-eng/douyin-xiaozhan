// 仅测试捕获、回放、出场和福铺。场景手势和渲染由 CLI 模拟器验证。
const fs=require('node:fs'),vm=require('node:vm'), assert=require('node:assert/strict');
process.chdir(__dirname);
const code=['stars','rare','album'].map(name=>fs.readFileSync('web/'+name+'.js','utf8')).join('\n');
const html=fs.readFileSync('新春套福羊-三十一羊如意喜结试玩版.html','utf8');
for(const src of [code,html.split('<script>')[1].split('</script>')[0]]){
  const stub={addEventListener(){},getContext(){return {}},style:{setProperty(){}}};
  const db=new Map();const sandbox={assert,window:stub,document:{...stub,querySelector:()=>stub,body:stub},Host:{isFeed:()=>false},Save:{schedule(){}},dy:{deferFeedReady(){}},localStorage:{getItem(k){return db.get(k)??null},setItem(k,v){db.set(k,v)}},Image:class{},Path2D:class{},console};
  vm.runInNewContext(src+`
  loaded=true;
  assert.equal(entries.length,31);
  assert.equal(pages,10);
  assert.equal(collected(),0);
  openBook();turnPage(-1);
  assert.equal(visibleEntries()[0].key,'block');
  showEntry(30);assert.equal(book.page,9);
  assert.equal(entries[30].clue.join(''),'“2027”');
  replay();assert(!book.replay);
  const box=bookBox();
  bookPress(box.left+528*box.s,box.top+1172*box.s);
  assert(!book.open);assert(!blockPending);
  assert.equal(epics.length,14);
  for (const e of epics)assert.equal(e.frames.length,9);
  assert.equal(entries.slice(16).map(e=>e.key).join(','),'tangyuan,plum,opera,hawthorn,kite,drum,ruyi,xijie,aries,dragon,paper,time,caishen,yanhua,block');
  assert.equal(entries.filter(e=>e.tier==='普通').length,10);
  assert.equal(albumPages[1].map(e=>e.key).join(','),'salt,custard,kumquat,chestnut');

  assert.equal(albumPages[2].map(e=>e.key).join(','),'sesame,qingtuan');
  assert.equal('2027，'+legendCues.caishen.lines.join(''),'2027，愿你财源滚滚来，福气满满在，日日有惊喜，年年有余财！');
  assert.equal(ropes.caishen,'招财进宝绳');
  assert.equal(albumPages[6].map(e=>e.key).join(','),'ruyi,xijie');
  assert.equal(albumPages[7].map(e=>e.key).join(','),'aries,dragon,paper,time');
  let maxGap=0,prevLegend=-1;
  for(let i=0;i<1000;i++){
    const batch=makeSchedule();
    assert.equal(batch.filter(k=>k==='normal').length,65);
    assert.equal(batch.filter(k=>k==='epic').length,31);
    assert.equal(batch.filter(k=>k==='legend').length,4);
    batch.forEach((k,j)=>{if(k==='legend'){
      const pos=i*100+j;maxGap=Math.max(maxGap,pos-prevLegend-1);prevLegend=pos
    }});
  }
  assert.ok(maxGap<=28);
  // 直接检查传给绘制层的帧号。跑动、旁观跑开和套空都只能用红脸。
  for(let i=0;i<100;i++){
    for(const flee of [false,true])assert.ok([0,1,2,3].includes(walkingFrame('opera',i/100,flee)));
  }
  const originalDraw=drawPose,originalContext=c;
  const drawn=[];
  c=new Proxy({},{get:()=>()=>{}});
  drawPose=(key,frame)=>drawn.push(frame);
  specialFrames.opera=epicByKey.opera.frames;
  flock.length=0;
  flock.push({key:'opera',kind:'epic',x:M+110});
  strike();update(.24);assert.equal(S.phase,'miss');update(.4);
  assert.equal(S.phase,'idle');
  flock[0].x=M+rules.speed*rules.flight;
  flock[0].key='opera';flock[0].kind='epic';
  flock.length=1;
  strike();update(.24);assert.equal(S.phase,'fight');
  for(const id of [3,4,5])rarePose(id,M,600,300,0);
  finish(false);assert.equal(S.phase,'escaped');
  for(const id of [7,8])rarePose(id,M,600,300,0);
  assert.equal(drawn.join(','),'4,5,6,4,8');
  assert.equal(S.score,0);assert.equal(catches.opera,undefined);
  assert.equal(greetingFrame('opera',.23),4);
  assert.equal(greetingFrame('opera',.24),7);
  for(let t=.25;t<3.5;t+=.01)assert.equal(greetingFrame('opera',t),7);
  assert.equal(greetingFrame('hawthorn',0),7);
  drawPose=originalDraw;c=originalContext;
  S.phase='idle';S.target=null;flock.length=0;
  schedule.length=returning.length=epicBag.length=0;
  recentSlots.length=recentNormals.length=0;
  const queue=Array.from({length:10000},()=>nextArrival());
  assert.equal(queue.filter(a=>a.kind==='legend').length,400);
  const normalNames=queue.filter(a=>a.kind==='normal').map(a=>a.key);
  assert.equal(normalNames.length,6500);
  for(let i=4;i<normalNames.length;i++)assert.equal(new Set(normalNames.slice(i-4,i+1)).size,5);
  function checkColors(a){
    const colors=a.filter(v=>v.kind==='normal').map(v=>v.key);
    assert.ok(colors.every(Boolean));assert.equal(colors.length,new Set(colors).size)
  }
  for(let i=7;i<queue.length;i++)checkColors(queue.slice(i-7,i+1));
  assert.equal(albumPages.map(a=>a.length).join(','),'4,4,2,4,4,4,2,4,2,1');
  openBook();
  assert.equal(book.index,-1);
  for(let i=0;i<pages;i++){
    book.page=i;
    const b=bookBox();
    for(const [j,e] of visibleEntries().entries()){
      const pos=stampPosition(j);
      bookPress(b.left+pos.x*b.s,b.top+pos.y*b.s);
      assert.equal(entries[book.index].key,e.key);
      assert.equal(book.page,i);
      backBook();
    }
  }
  closeBook();
  const epicNames=queue.filter(a=>a.kind==='epic').map(a=>a.key);

  for(let i=0;i+14<=epicNames.length;i+=14)assert.equal(new Set(epicNames.slice(i,i+14)).size,14);
  const left=schedule.length;
  secretEvents.push({ready:()=>true,take:()=>({kind:'special',key:'stub'})});
  assert.equal(nextArrival().kind,'special');assert.equal(schedule.length,left);secretEvents.pop();
  resetFlock();
  const nextKeys=flock.slice(4).map(a=>a.key).join();
  preserveUpcoming(flock[3]);resetFlock();assert.equal(flock.slice(4).map(a=>a.key).join(),nextKeys);
  for(let i=0;i<1200;i++){
    checkColors(flock);
    if(i%3===0){
      const target=flock.find(a=>Math.abs(a.x-M)<36);
      if(target){preserveUpcoming(target);resetFlock();checkColors(flock)}
    }
    update(.094)
  }
  const top=typeof hudY==='function'?hudY():H*.062;
  const openPanel=()=>press(213,top);
  const panelTap=(x,y)=>press(M+x*shopScale(),H*.535+y*shopScale());
  const equip=id=>{const p=itemPos(collection.findIndex(g=>g.id===id));panelTap(p.x,p.y)};
  const accept=()=>panelTap(confirmX(goods.find(g=>g.id===shop.confirm)),95);
  openPanel();assert.ok(shop.open);assert.equal(rope,'red');
  equip('aries');assert.ok(shop.message.includes('白羊座'));assert.equal(rope,'red');
  equip('dragon');assert.ok(shop.message.includes('青龙羊'));assert.equal(rope,'red');
  for(const id of ['paper','time','caishen','yanhua']){
    equip(id);assert.equal(rope,'red');assert.equal(specialFrames[id].length,9);
    assert.ok(legendCues[id].lines.join('').length>18)
  }
  equip('jade');assert.equal(shop.owned.size,0);assert.ok(shop.message.includes('300'));
  panelTap(264,-465);assert.ok(!shop.open);
  
  assert.equal(queue.some(a=>a.key==='block'),false);
  const sign=()=>press(M,H*.194);
  flock.length=0;returning.length=0;
  sign();sign();clock+=1.8;sign();assert(!blockPending);sign();sign();assert(blockPending);
  const count=schedule.length,egg=nextArrival();assert.equal(schedule.length,count);
  assert.equal(egg.kind,'special');assert.equal(egg.key,'block');assert(!blockPending);
  flock.push({kind:'normal',key:'white',x:M},{...egg,x:M+rules.gap});
  preserveUpcoming(flock[0]);resetFlock();assert.equal(flock[4].key,'block');
  sign();sign();sign();assert(!blockPending);
  flock.length=0;flock.push({...egg,x:M+rules.speed*rules.flight});press(M,900);update(.24);
  assert.equal(S.phase,'fight');finish(false);reset();
  assert.equal(entries.length,31);assert(!catches.block);assert.equal(S.score,0);
  sign();sign();sign();assert.equal(nextArrival().key,'block');
  for(const [i,e] of entries.entries()){
    const kind=i<10?'normal':i<24?'epic':i<30?'legend':'special';
    const n=S.score;
    flock.length=0;
    flock.push({key:e.key,kind,x:M+rules.speed*rules.flight});
    press(M,900);update(.24);
    assert.equal(S.phase,'fight',e.key);
    assert.equal(timeStopped(),e.key==='time');
    for(let k=0; k<29&&S.phase==='fight'; k++){update(1/7);press(M,900)}
    assert.equal(S.phase,i<10?'win':'blessing',e.key);
    assert.equal(S.score,n+({normal:10,epic:50,legend:100,special:10})[kind]);
    assert.equal(catches[e.key],1);
    if(e.key==='kumquat')assert.equal(book.wishes.kumquat,'大吉大利！');
    if(e.key==='chestnut')assert.equal(book.wishes.chestnut,'顺顺利利！');
    if(e.key==='sesame')assert.equal(book.wishes.sesame,'节节高升！');
    if(e.key==='qingtuan')assert.equal(book.wishes.qingtuan,'团团圆圆！');
    if(e.key==='salt')assert.equal(book.wishes.salt,'顺风顺水！');
    if(e.key==='custard')assert.equal(book.wishes.custard,'甜甜蜜蜜！');
    if(legendCues[e.key]){
      assert.equal(availableRopes().includes(e.key),kind!=='special');update(2.2);
      assert.equal(S.phase,'blessing');assert.equal(S.chimed,e.key==='time')
    }
    reset();openBook();assert.equal(visibleEntries().includes(e),true);showEntry(i);replay();
    assert.equal(book.replay,true);closeBook();
    assert.equal(catches[e.key],1);
  }
  assert.equal(collected(),31);
  assert.equal(S.score,1410);
  assert.equal(pages,10);assert.equal(albumPages[9][0].key,'block');
  assert.equal(availableRopes().length,7);
  openPanel();assert.ok(shop.open);const now=clock;update(.1);assert.equal(now,clock);
  for(const id of ['aries','dragon','paper','time','caishen','yanhua','red']){
    equip(id);assert.equal(rope,id);assert.equal(localStorage.getItem('newyear.stars.rope'),id)
  }
  equip('jade');assert.equal(balance(),1410);assert.equal(shop.confirm,'jade');
  panelTap(-confirmX(goods[0]),95);assert.equal(shop.confirm,'');assert.equal(balance(),1410);
  equip('jade');accept();assert.equal(balance(),1110);assert.equal(rope,'jade');
  equip('jade');assert.equal(rope,'jade');equip('red');assert.equal(rope,'red');
  equip('prism');assert.equal(balance(),1110);assert.equal(shop.owned.size,1);
  S.score=6000;localStorage.setItem('newyear.stars.score',String(S.score));
  for(let i=1;i<5;i++){equip(goods[i].id);accept()}
  assert.equal(shop.owned.size,5);assert.equal(balance(),597);
  assert.equal(shop.night,true);assert.equal(availableRopes().length,11);
  shop.owned.clear();restoreShop(JSON.parse(localStorage.getItem(shopKey)));
  assert.equal(balance(),597);assert.equal(shop.night,true);
  equip('night');assert.equal(shop.night,false);assert.equal(balance(),597);
  for(const id of Object.keys(ropes)){
    equip(id);assert.equal(rope,id);assert.equal(balance(),597)
  }
  visitShop(false);assert(!shop.open);openPanel();assert.equal(rope,'prism');
  panelTap(264,-465);assert(!shop.open);
  console.log('PASS: 31 captures + replay, 100000 slots, max drought',maxGap,'11 ropes, night and balance',balance());
  `,sandbox,{timeout:10000})
  vm.runInNewContext(src+`
    assert.equal(rope,'prism');assert.equal(shop.night,false);
    assert.equal(availableRopes().length,11);assert.equal(shop.owned.size,5);
    assert.equal(collected(),31);assert.equal(balance(),597);
  `,{...sandbox},{timeout:5000})
  const retired=new Map([
    ['newyear.stars.catches','{"jiaozi":5,"niangao":6,"phoenix":3,"dragon":2,"block":1}'],
    ['newyear.stars.score','1930'],['newyear.stars.rope','phoenix'],
    ['newyear.stars.shop','{"owned":["jade"],"night":false}']
  ]);
  vm.runInNewContext(src+`
    assert.equal(rope,'red');assert.equal(localStorage.getItem('newyear.stars.rope'),'red');
    assert.equal(collected(),2);assert.equal(pages,10);assert.equal(entries.length,31);
    assert.equal(availableRopes().length,3);assert.equal(balance(),1630);
    assert(!collection.some(g=>g.id==='phoenix'));assert.equal(collection.length,12);
    assert(!entries.some(e=>e.key==='phoenix'));assert(!specialFrames.phoenix);
    if(Save.onMerged){
      Save.onMerged({rope:'dragon',score:2040,catches:{dragon:4},shop:{owned:['jade']},wishes:{}});
      assert.equal(rope,'dragon');
      Save.onMerged({rope:'phoenix',score:2050,catches:{phoenix:5},shop:{owned:['jade']},wishes:{}});
      assert.equal(rope,'red');assert.equal(collected(),2);assert.equal(balance(),1750);
    }
  `,{...sandbox,Save:{schedule(){}},localStorage:{getItem:k=>retired.get(k)??null,setItem:(k,v)=>retired.set(k,v)}},{timeout:5000})
  // 以旧版存档的字段构造一次首次启动，确保购买与装备在进图鉴前已经还原。
  const legacy=new Map([
    ['newyear.stars.catches','{"dragon":2,"salt":1}'],
    ['newyear.stars.score','3650'],
    ['newyear.stars.rope','peach'],
    ['newyear.stars.shop','{"owned":["peach","night"],"night":true}']
  ]);
  vm.runInNewContext(src+`
    assert.equal(rope,'peach');assert.equal(shop.night,true);
    assert.equal(availableRopes().length,3);assert.equal(balance(),1123);
    assert.equal(catches.dragon,2);assert.equal(catches.salt,1);
    assert.equal(shop.owned.size,2);
    loaded=true;press(213,typeof hudY==='function'?hudY():H*.062);assert(shop.open);
    selectGood(collection[2]);assert.equal(rope,'dragon');assert.equal(balance(),1123);
    assert.equal(localStorage.getItem('newyear.stars.rope'),'dragon');
  `,{...sandbox,localStorage:{getItem:k=>legacy.get(k)??null,setItem:(k,v)=>legacy.set(k,v)}},{timeout:5000})
}

