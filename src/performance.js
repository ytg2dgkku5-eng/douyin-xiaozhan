// 按当前屏幕像素尺寸建立缓存。仅缓存静态图层，活动区域保持原有帧率。
const layers=new Map();
function layer(id,tag,x,y,w,h,draw){
  let item=layers.get(id);
  if(!item){
    item={sheet:document.createElement('canvas'),tag:null};layers.set(id,item)
  }
  const sheet=item.sheet,sx=canvas.width/W,sy=canvas.height/H;
  if(item.tag!==tag){
    const width=Math.ceil(w*sx),height=Math.ceil(h*sy);
    if(sheet.width!==width)sheet.width=width;
    if(sheet.height!==height)sheet.height=height;
    const main=c;
    try{
      c=sheet.getContext('2d');
      c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,width,height);c.save();
      c.setTransform(sx,0,0,sy,0,0);c.lineJoin=c.lineCap='round';c.imageSmoothingQuality='high';
      draw();item.tag=tag
    }finally{if(c)c.restore();c=main}
  }
  c.drawImage(sheet,x,y,sheet.width/sx,sheet.height/sy)
}
function background(){
  layer('fair',0,0,0,W,H,()=>c.drawImage(scene,0,0,W,H))
}
function topPanel(){
  const taps=clock-yearStart<=1.6?yearTaps:0;
  if(clock-S.scoreAt<.36){hud();return}
  layer('hud',balance()+'|'+taps+'|'+panelY(),0,0,W,H*.25+36,hud)
}
function toolsPanel(){
  if(S.phase==='blessing')return;
  const idle=canThrow();
  if(idle&&clock-noticeAt<2.4){bookButton();skinControl();return}
  const effect=rope==='prism'?Math.floor(clock*5)%7:rope==='yanhua'?Math.floor(clock*3)%6:0;
  const y=panelY(),top=Math.floor((y-58)*canvas.height/H)*H/canvas.height;
  const tag=[y,idle,book.fresh.size,rope,effect].join('|');
  layer('buttons',tag,0,top,280,118,()=>{
    c.translate(0,-top);bookButton();if(idle)skinControl()
  })
}
function actionBanner(label,y,w,h,sz){
  const width=w+84,height=h+28;
  layer('cta',label+'|'+w,M-width/2,y-height/2,width,height,()=>{
    c.translate(width/2-M,0);banner(label,height/2,w,h,sz)
  })
}
// 先绘制一次静止的页面。输入、切场景、云端合并或尺寸改变会使页面失效。
let staticView='',dirty=true;
function shouldPaint(){
  const frozen=shop.open||(book.open&&!book.replay&&S.phase==='idle');
  if(!frozen){staticView='';return true}
  const key=[inFeed(),panelY(),shop.open,shop.message,shop.confirm,shop.night,rope,
    book.page,book.index,book.tag,balance(),diagnostics.on].join('|');
  if(!dirty&&staticView===key)return false;
  dirty=false;staticView=key;return true
}
// 图鉴列表「已收集」连点五次开关。只统计持续动画的帧间隔，暂停和切后台不计入。
const diagnostics={on:false,taps:0,at:0,elapsed:0,frames:0,slow:0,peak:0,cpu:0,report:'采样中',errors:0};
function toggleStats(){
  const d=diagnostics,now=performance.now();
  if(now-d.at>1600){d.at=now;d.taps=0}
  if(++d.taps<5)return;
  d.taps=0;d.on=!d.on;d.report='采样中';resetStats();dirty=true
}
function resetStats(){
  const d=diagnostics;
  d.elapsed=d.frames=d.slow=d.peak=d.cpu=0
}
function sampleStats(delta,cost){
  const d=diagnostics;
  if(delta<=0)return;
  d.frames++;d.elapsed+=delta;d.cpu+=cost;d.peak=Math.max(d.peak,delta);
  if(delta>50)d.slow++;
  if(d.elapsed<2000)return;
  const fps=Math.round(1000*d.frames/d.elapsed);
  d.report=fps+' FPS  ·  最慢 '+Math.round(d.peak)+' ms  ·  超 50 ms '+d.slow+' 帧';
  console.info('[套福羊]',S.phase,d.report,'平均脚本耗时 ms',Math.round(d.cpu/d.frames*10)/10,
    '音频加载中',decoding,'音频错误',d.errors,'画布',canvas.width,canvas.height);
  resetStats()
}
function drawStats(){
  const y=H*.31;
  c.save();
  rect(77,y-26,566,88,12,'rgba(16,12,28,.87)');
  textAt(staticView?'性能检测已开启 · 回到庙会开始采样':diagnostics.report,M,y,24,'#fff4c1',null,0,538);
  const sound=ac?'音频已加载 '+Object.keys(bank).length+'/9 · 失败 '+diagnostics.errors:'音频未启动';
  textAt(sound,M,y+34,21,'#d3f6eb',null,0,538);
  c.restore()
}
