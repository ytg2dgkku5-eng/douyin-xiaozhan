'use strict';
// 所有奔跑帧直接取图。三种高亮色的姿态也在构建时生成，完全绕开宿主像素读写。
const woolAssets=WOOL_ASSETS,woolSheets={},woolFrames=new Map();
let poseSheet,poseOwner;
function makeWoolSheet(cols,rows,cw,ch){
  const sheet=document.createElement('canvas');
  sheet.width=cols*cw;sheet.height=rows*ch;
  return sheet
}
function ordinaryFrame(key,index,pose){
  const token=key+':'+(pose?'p':'r')+index;
  if(woolFrames.has(token))return woolFrames.get(token);
  const white=key==='white';
  const [x,y,w,h,ax,ay]=pose?(white?frames[index+3]:pinkPoses[index]):
      (white?frontFrames[index]:pinkStride[index]);
  const frame={img:pose?(white?atlas:pinkPose):(white?front:pinkRun),
    box:[x,y,w,h],anchor:ax?[ax-x-w/2,ay-y-h/2]:null};
  if(woolAssets[key]){
    const dx=1+(pose?(index%3)*448:index*488);
    const dy=1+(pose?Math.floor(index/3)*444:0);
    if(!pose||key==='salt'||key==='custard'||key==='kumquat'){
      frame.img=woolSheets[key];frame.box=[dx,dy+(pose?508:0),w,h]
    }else{
      if(!poseSheet){
        poseSheet=makeWoolSheet(3,2,448,444)
      }
      if(poseOwner!==key){
        if(poseOwner)for(let j=0;j<6;j++)woolFrames.delete(poseOwner+':p'+j);
        poseOwner=key
      }
      const ctx=poseSheet.getContext('2d',{willReadFrequently:true});
      ctx.clearRect(dx,dy,w,h);ctx.drawImage(pinkPose,x,y,w,h,dx,dy,w,h);
      const pixels=ctx.getImageData(dx,dy,w,h),d=pixels.data;
      const byte=v=>Math.max(0,Math.min(255,Math.round(v)));
      for(let i=0;i<d.length;i+=4){
        const r=d[i],g=d[i+1],b=d[i+2],sat=r-g;
        if(!d[i+3]||b<=g||sat<4)continue;
        const mix=Math.min(1,(b-g)/Math.max(4,sat*.112));
        const rgb=woolTint(key,r,g,sat);
        d[i]=byte(r+mix*(rgb[0]-r));d[i+1]=byte(g+mix*(rgb[1]-g));d[i+2]=byte(b+mix*(rgb[2]-b))
      }
      ctx.putImageData(pixels,dx,dy);
      frame.img=poseSheet;frame.box=[dx,dy,w,h]
    }
  }
  woolFrames.set(token,frame);return frame
}
