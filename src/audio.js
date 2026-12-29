// 优先响应抛绳和背景音乐。解码并发上限为 2，暖机后每种音频只保留一个缓冲区。
let ac,bank={},started=false,musicNode,musicGain,fanfare;
let musicLevel=.39,decoding=0,lastPull=-Infinity;
const audioQueue=['swing','music','pull','win','bell','dance','celestial','dragon','snip'];
const bgBoost=1.30,fxBoost=1.16;
function setMusic(v){
  musicLevel=v;
  if(!musicGain)return;
  musicGain.cancelScheduledValues(ac.currentTime);
  musicGain.setTargetAtTime(v*bgBoost,ac.currentTime,.085)
}
function pumpAudio(){
  while(decoding<2&&audioQueue.length){
    const name=audioQueue.shift();
    decoding++;
    Promise.resolve().then(()=>fetch(clips[name])).then(r=>r.arrayBuffer())
      .then(b=>ac.decodeAudioData(b)).then(buf=>{
        bank[name]=buf;
        if(name==='music'&&!musicNode)musicNode=playSound(name,musicLevel);
        else if(name==='swing'&&S.phase==='throw'&&age()<.19)playSound(name,.94)
      }).catch(e=>{
        diagnostics.errors++;console.warn('声音载入失败',name,e.message)
      }).then(()=>{decoding--;pumpAudio()})
  }
}
function audioStart(){
  try{
    if(!ac){
      const AudioAPI=window.AudioContext||window.webkitAudioContext;
      if(!AudioAPI)return;
      ac=new AudioAPI();pumpAudio()
    }
    if(ac.state!=='running')ac.resume().catch(()=>{});
    started=true
  }catch(e){diagnostics.errors++;console.warn('音频不可用',e.message)}
}
function playSound(name,volume=1,rate=1){
  if(!ac||!bank[name])return;
  // 只合并过密的拉绳声。每次点击的力量和点击反馈仍独立计算。
  if(name==='pull'){
    const now=performance.now();
    if(now-lastPull<75)return;
    if(now-lastPull<160)volume*=.8;
    lastPull=now
  }
  const node=ac.createBufferSource(),g=ac.createGain();
  node.buffer=bank[name];node.playbackRate.value=rate;
  node.loop=name==='music';
  if(node.loop)musicGain=g.gain;
  g.gain.value=volume*(node.loop?bgBoost:fxBoost);
  node.connect(g);g.connect(ac.destination);
  node.start();return node
}
