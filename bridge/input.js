// 信息流的点击、滑动和切页均交给宿主。详情页才接收抛绳和连点。
canvas.addEventListener('pointerdown',e=>{
  if(!Host.isDetail()||!Host.visible||!loaded||document.hidden)return;
  if(e.isPrimary===false||(e.pointerType==='mouse'&&e.button!==0))return;
  const r=canvas.getBoundingClientRect();
  if(!(r.width>0&&r.height>0))return;
  e.preventDefault();
  press((e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height)
});
