/* Moving background: a drifting network, packets that hop from node to node, and floating devices. */
(function(){
  var cv=document.getElementById('net');if(!cv)return;
  var g=cv.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches,pts=[],pk=[],dev=[],W,H,mx=-999,my=-999,px=0,py=0;
  try{if(localStorage.getItem('pf_motion')==='off')calm=true}catch(e){}
  var ICONS=['🖥️','🌐','📡','🛠️','🔒','💾','🖨️','🔌','📶'];
  function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);
    var n=Math.min(80,Math.round(W*H/17000));pts=Array.from({length:n},function(){return{x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.45,vy:(Math.random()-.5)*.45}});
    var m=Math.max(5,Math.min(9,Math.round(W/170)));dev=Array.from({length:m},function(_,i){return{i:ICONS[i%ICONS.length],x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*6.28,vr:(Math.random()-.5)*.008,s:20+Math.random()*14,z:.3+Math.random()*.7}});pk=[]}
  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;px=(e.clientX/W-.5);py=(e.clientY/H-.5)});
  function near(i){var p=pts[i],c=[];for(var j=0;j<pts.length;j++){if(j===i)continue;var d=Math.hypot(p.x-pts[j].x,p.y-pts[j].y);if(d<130)c.push(j)}return c.length?c[Math.random()*c.length|0]:-1}
  function draw(){
    g.clearRect(0,0,W,H);var light=document.documentElement.dataset.theme==='light',col=light?'6,125,118':'49,214,200',pc=light?'201,138,0':'255,200,69';
    dev.forEach(function(o){o.x+=o.vx;o.y+=o.vy;o.r+=o.vr;if(o.x<-40)o.x=W+30;if(o.x>W+40)o.x=-30;if(o.y<-40)o.y=H+30;if(o.y>H+40)o.y=-30;
      g.save();g.globalAlpha=light?.16:.2;g.translate(o.x-px*60*o.z,o.y-py*60*o.z);g.rotate(Math.sin(o.r)*.35);g.font=o.s+'px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(o.i,0,0);g.restore()});
    pts.forEach(function(p,i){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      g.fillStyle='rgba('+col+',.6)';g.fillRect(p.x-1.5,p.y-1.5,3,3);
      for(var j=i+1;j<pts.length;j++){var q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){g.strokeStyle='rgba('+col+','+((1-d/120)*.28)+')';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}
      var m=Math.hypot(p.x-mx,p.y-my);if(m<170){g.strokeStyle='rgba(255,200,69,'+((1-m/170)*.6)+')';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(mx,my);g.stroke()}});
    if(!calm){
      if(pk.length<9&&Math.random()<.06){var a=Math.random()*pts.length|0,b=near(a);if(b>-1)pk.push({a:a,b:b,t:0,h:0,max:3+(Math.random()*4|0)})}
      pk=pk.filter(function(k){var A=pts[k.a],B=pts[k.b];k.t+=.035;
        if(k.t>=1){k.h++;var n=near(k.b);if(k.h>=k.max||n<0)return false;k.a=k.b;k.b=n;k.t=0;A=pts[k.a];B=pts[k.b]}
        var x=A.x+(B.x-A.x)*k.t,y=A.y+(B.y-A.y)*k.t;
        g.fillStyle='rgba('+pc+',.95)';g.shadowColor='rgba('+pc+',1)';g.shadowBlur=10;g.beginPath();g.arc(x,y,3,0,6.283);g.fill();g.shadowBlur=0;
        g.strokeStyle='rgba('+pc+',.5)';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x-(B.x-A.x)*.12,y-(B.y-A.y)*.12);g.stroke();g.lineWidth=1;return true})}
    if(!calm)requestAnimationFrame(draw)}
  addEventListener('resize',function(){size();if(calm)draw()});
  size();draw();
})();
