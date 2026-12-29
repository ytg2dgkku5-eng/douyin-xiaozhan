function flower(x,y,r,outer,center){
  c.save();c.translate(x,y);
  for(let i=0;i<5;i++){
    c.rotate(tau/5);dot(0,-r*.55,r*.45,outer);
    line([0,-r*.12,0,-r*.5],center,Math.max(1,r*.06));
  }
  dot(0,0,r*.26,'#ffce46');dot(-r*.07,-r*.05,r*.1,'#fff3ab');c.restore()
}
function springTrail(key,w,h,p){
  c.save();
  for(let i=0;i<3;i++){
    const t=(p*.999+i/3)%1;
    c.save();c.globalAlpha=.85*sin(pi*t);
    if(key==='tangyuan'){
      c.translate(w*(.19+.12*i+.04*sin(tau*t)),h*(-.42-.20*t));
      c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-.09*w,-.03*h,.08*w,-.08*h,0,-.12*h);paint(null,'#fff9ec',w*.018)
    }else{
      c.translate(w*(.2+.49*t),h*(-.32+.62*t+.09*sin(tau*t+i)));c.rotate(tau*t+i);
      dot(0,0,w*.028,'#ff719c',w*.05)
    }
    c.restore()
  }
  c.restore()
}
function springGifts(key,t,cy){
  for(let side of [-1,1]){
    for(let j=0;j<5;j++){
      const u=(t*.29+.20*j+(side>0?.09:0))%1,angle=tau*u+1.8*j;
      c.save();c.translate(M+side*(254+44*sin(angle)),cy+(u-.5)*H*.455);
      c.globalAlpha=clamp(t*2.6)*clamp(6*Math.min(u,1-u));
      if(key==='plum'){
        c.rotate(angle);flower(0,0,20+9*sin(3*angle),'#de1641','#ffb3bd');
        dot(44,36,8,'#ff95ae',15)
      }else{
        c.rotate(.29*sin(2*angle));
        dot(0,0,26,'#8e5340');dot(0,0,24,j%2?'#ffd1dc':'#fff4df');
        dot(-6,-14,9,'#ffffffaa',4);
        for(const s of [-1,1]){
          dot(s*10,-2,2.5,'#582b24',3.4);dot(s*15,5,4,'#ff96a0',2.8)
        }
        c.beginPath();c.arc(0,2,5,.25,pi-.25);paint(null,'#73231c',2.5)
      }
      c.restore()
    }
  }
}
