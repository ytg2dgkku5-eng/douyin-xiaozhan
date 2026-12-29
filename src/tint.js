// 其余五色的奔跑图集和按需生成的挣扎、结算帧共用色阶。
const tintRGB=[0,0,0];
function rgbWool(r,g,b){
  tintRGB[0]=r;tintRGB[1]=g;tintRGB[2]=b;return tintRGB
}
function woolTint(key,r,g,sat){
  const depth=Math.min(1,sat/133);
  if(key==='sesame')return rgbWool(r*(1-.87*depth),r*(1-.83*depth),r*(1-.77*depth));
  if(key==='qingtuan')return rgbWool(g+.05*sat,r-.16*sat,Math.max(.05*r,g-.69*sat));
  if(key==='mint')return rgbWool(g-.07*sat,r-(.41-.31*r/255)*sat,g+.64*sat);
  if(key==='chestnut'){
    const d=Math.min(1,sat/145);
    return rgbWool(r*(1-.47*d),g*(1-.53*d),g*(1-.72*d))
  }
  return rgbWool(g+.50*sat,g-.015*sat,r-.03*sat)
}
