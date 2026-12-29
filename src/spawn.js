// 每 100 个正常出场位为一轮。每 25 位中段有 1 只传说，相邻传说之间至多 28 只。
let uid=0;
const schedule=[],returning=[],lastSeen={},epicBag=[];
const recentNormals=[],recentSlots=[];
function makeSchedule(){
  const deck=[],short=Math.floor(Math.random()*4);
  for(let part=0;part<4;part++){
    const segment=Array(25).fill('normal'),count=part===short?7:8;
    segment[10+Math.floor(Math.random()*5)]='legend';
    for(let j=0;j<count;j++){
      const slots=[];
      for(let k=Math.floor(j*25/count);k<Math.floor((j+1)*25/count);k++)
        if(segment[k]==='normal')slots.push(k);
      segment[slots[Math.floor(Math.random()*slots.length)]]='epic'
    }
    deck.push(...segment)
  }
  return deck
}
function chooseKey(kind){
  const tier={normal:'普通',epic:'史诗',legend:'传说'}[kind];
  let keys=entries.filter(e=>e.tier===tier).map(e=>e.key);
  if(kind==='normal'){
    // 同时避开最近四种普通羊和同屏七个相邻位置，后者包含其他品质。
    keys=keys.filter(k=>!recentNormals.includes(k)&&!recentSlots.includes(k))
  }else{
    if(kind==='epic'){
      if(!epicBag.length)epicBag.push(...keys);
      keys=epicBag.slice()
    }
    if(keys.length>1&&(kind==='epic'||keys.every(k=>!!catches[k])||keys.every(k=>!catches[k])))
      keys=keys.filter(k=>k!==lastSeen[kind])
  }
  const weights=keys.map(k=>catches[k]?1:1.5);
  let r=Math.random()*weights.reduce((n,w)=>n+w,0);
  const key=keys.find((k,i)=>(r-=weights[i])<0)||keys[0];
  if(kind==='epic')epicBag.splice(epicBag.indexOf(key),1);
  if(kind==='normal'){
    recentNormals.push(key);
    if(recentNormals.length>4)recentNormals.shift()
  }
  recentSlots.push(key);
  if(recentSlots.length>7)recentSlots.shift();
  lastSeen[kind]=key;
  return key
}
// 彩蛋条件单独判断，不消耗常规出场位，不参与防重复的历史计数。
let yearTaps=0,yearStart=-10,blockPending=false;
function tapYear(){
  if(blockPending||flock.some(a=>a.key==='block')||returning.some(a=>a.key==='block'))return;
  if(!yearTaps||clock-yearStart>1.6){yearStart=clock;yearTaps=0}
  if(++yearTaps<3)return;
  yearTaps=0;blockPending=true;
  tell('叮！有只特别的小羊从右边来了');playSound('win',.62)
}
const secretEvents=[{ready:()=>blockPending,take:()=>{
  blockPending=false;return {key:'block',kind:'special'}
}}];
function nextArrival(){
  for(const event of secretEvents){
    if(event.ready())return event.take()
  }
  return nextRegular()
}
function nextRegular(){
  if(returning.length)return returning.shift();
  if(!schedule.length)schedule.push(...makeSchedule());
  const kind=schedule.shift();
  return {kind,key:chooseKey(kind)}
}
function makeLamb(x,a=nextArrival()){
  return {...a,x,id:++uid,step:Math.random()*.53,rate:.53+Math.random()*.055}
}
function resetFlock(){
  // 先排右侧，预看之后四位，再倒序填充左侧陪衬。预看只入队一次，不消耗/重抽原有队列。
  flock.length=0;
  for(let i=1;i<=3;i++)flock.push(makeLamb(M+i*rules.gap));
  const upcoming=Array.from({length:4},nextRegular);
  returning.unshift(...upcoming);
  const neighbors=[...flock,...upcoming].map(a=>a.key);
  const colors=entries.filter(e=>e.tier==='普通').map(e=>e.key);
  for(let i=0;i>=-3;i--){
    const pool=colors.filter(k=>!neighbors.includes(k));
    const key=pool[Math.floor(Math.random()*pool.length)];
    flock.unshift(makeLamb(M+i*rules.gap,{kind:'normal',key}));
    neighbors.unshift(key);neighbors.pop()
  }
}
function preserveUpcoming(target){
  const ahead=flock.filter(a=>a.x>target.x).map(({key,kind})=>({key,kind}));
  returning.unshift(...ahead)
}
