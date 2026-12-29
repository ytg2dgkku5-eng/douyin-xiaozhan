process.chdir(__dirname);
const fs=require('fs'),assert=require("node:assert/strict");
const read=p=>fs.readFileSync(p,'utf8').replace(/\r/g,'');
const web=read('web/stars.js'),spawn=read('src/spawn.js').trim(),html=read('新春套福羊-三十一羊如意喜结试玩版.html');
assert(web.includes(spawn)&&html.includes(spawn));
const fn=new Function(web.slice(web.indexOf('const epics='),web.indexOf('const epicByKey='))+
read('web/album.js').split('// 每个品质')[0]+
'const flock=[],M=360,rules={gap:140},catches={};'+spawn+`
let seed=913841;
Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const totals={},count={normal:0,epic:0,legend:0},hist=[],normal=[];
const clash=a=>{let s=a.filter(x=>x.kind==='normal').map(x=>x.key);return new Set(s).size<s.length};
const N=500000;
for(const missing of [0,1,2,4]){
 entries.forEach((e,i)=>catches[e.key]=i<missing?0:1);
 let pair=0,back=0,reps=0,rep6=0,n=0,close=0;
 for(const e of entries)totals[e.key]=0;
 for(const k of Object.keys(count))count[k]=0;
 for(let i=0;i<N;i++){
   const a=nextArrival();if(a.key==="phoenix")throw Error("已下架角色");totals[a.key]++;count[a.kind]++;
   hist.push(a);if(hist.length>6)hist.shift();
   if(i>=4)reps+=clash(hist.slice(-5));
   if(i>=5)rep6+=clash(hist);
   if(a.kind==='normal'){
     n++;pair+=normal.at(-1)===a.key;back+=normal.at(-2)===a.key;
     close+=normal.includes(a.key);normal.push(a.key);if(normal.length>3)normal.shift();
   }
 }
 if(!totals.yanhua)throw Error("烟花羊未出场");
 if(totals.block!==0)throw Error('彩蛋羊不能随机出场');
 if(!missing&&['sesame','qingtuan'].some(k=>Math.abs(totals[k]/N-.065)>.002))throw Error('新增普通羊出场比例异常');
 if(pair||back||close||reps||rep6||count.normal!==325000||count.epic!==155000||count.legend!==20000)throw Error('出场比例或颜色重复校验未通过');
 console.log({missing,count,pair,aba:back/(n-2),within3:close/n,clash5:reps/(N-4),clash6:rep6/(N-5),rates:entries.slice(0,missing?3:30).map(e=>e.name+' '+(100*totals[e.key]/N).toFixed(3))});
}
entries.forEach(e=>catches[e.key]=1);
let clashReset=0,same=0;
resetFlock();
for(let i=0;i<50000;i++){
 const k=1+Math.floor(Math.random()*3);
 for(let j=0;j<k;j++){flock.shift();flock.push(makeLamb(M+3*rules.gap))}
 preserveUpcoming(flock[3]);resetFlock();
 clashReset+=clash(flock.slice(1,6));same+=flock[3].key===flock[4].key
}
if(clashReset||same)throw Error('重排后出现重复颜色');
console.log({clashReset:clashReset/50000,same:same/50000})
`);fn()

