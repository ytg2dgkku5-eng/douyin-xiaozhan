// 史诗祝福两侧的小挂饰共用游戏的等分辨率缓存，逐帧只调整位置与角度。
function charmPair(key,t,cy){
  const jade=key==='ruyi',q=ease(t/.48);
  for(const side of [-1,1]){
    c.save();c.globalAlpha=q;
    c.translate(M+side*(263+8*sin(t*3)),cy+(jade?-45:0)+22*sin(t*3+side));
    c.rotate((jade?side*.46:0)+.13*sin(t*4+side));
    c.scale(side*(.6+.4*q),.6+.4*q);
    layer('charm-'+key,0,-56,-94,112,188,()=>{
      c.translate(56,94);
      if(jade){
        c.beginPath();c.moveTo(0,-39);c.bezierCurveTo(-36,11,27,15,-3,60);
        paint(null,'#744316',23);paint(null,'#ffe38b',19);paint(null,'#0c996a',13);paint(null,'#6be9b2',5);
        for(const [x,y,r] of [[-23,-32,20],[23,-32,20],[0,-49,24]]){
          dot(x,y,r+3,'#8a491a');dot(x,y,r+1,'#ffdc72')
        }
        for(const [x,y,r] of [[-23,-32,18],[23,-32,18],[0,-49,22]])dot(x,y,r,'#0ba67b');
        c.beginPath();c.arc(0,-46,11,.2,5.6);paint(null,'#ffeeac',4);
        dot(-6,-62,6,'#d2ffe7',3);dot(-4,58,10,'#ffd974');dot(-4,58,6,'#e5311e')
      }else{
        for(const x of [-13,13]){
          line([x,26,x,61],'#a5151a',6);
          for(let j=-2;j<=2;j++)line([x,54,x+j*4,81-Math.abs(j)],j%2?'#ff6940':'#ce1620',4);
          dot(x,50,7,'#ffcc5e')
        }
        c.translate(0,-14);
        for(let i=0;i<4;i++){
          c.rotate(pi/2);c.beginPath();c.ellipse(0,-29,11,19,0,0,tau);
          paint(null,'#82112a',11);paint(null,'#fc4730',7);paint(null,'#ff9663',2)
        }
        c.rotate(pi/4);
        function strand(x,y,u,v){
          line([x,y,u,v],'#921028',13);line([x,y,u,v],'#ff4826',9);
          line([x-1.2,y-1.2,u-1.2,v-1.2],'#ff9960',2)
        }
        for(const a of [-15,0,15])strand(a,-21,a,21);
        for(const a of [-15,0,15])strand(-21,a,21,a);
        for(const a of [-15,15])strand(a,-6,a,6);
        strand(0,-20,0,-10);strand(0,10,0,20);
        dot(0,0,6,'#ffd970')
      }
    });
    c.restore()
  }
}
