/* Volt Light background: clean circuit-board traces (straight runs + 45-degree bends) with glowing pads,
   current pulses running along every trace, lightning arcs between pads, and a spark where you tap or touch.
   Works with mouse and touch. */
(function(){
  var cv=document.getElementById('net');if(!cv)return;
  var g=cv.getContext('2d');
  var soft=false; /* soft: gentle current only, no lightning */
  var lite=((navigator.hardwareConcurrency||8)<=4)||((navigator.deviceMemory||8)<=4); /* weak machine: same look, cheaper drawing */
  var off=false;try{off=localStorage.getItem('pf_motion')==='off'||!!(window.KT&&KT.motion&&KT.motion.rm)}catch(e){}
  var W=0,H=0,mobile=false,traces=[],pads=[],pulses=[],bolts=[],flashes=[],devs=[];
  var mx=-999,my=-999,px=0,py=0,nextBolt=0,lastTap=0,raf=0,prev=0;
  var ICONS=[];
  function rnd(a,b){return a+Math.random()*(b-a)}
  function ri(a,b){return Math.floor(rnd(a,b+1))}
  function dark(){return document.documentElement.dataset.theme==='dark'}
  /* every colour comes from the CSS variables in :root (css/base.css) */
  var PAL=null;
  function hexRgb(h){h=(h||'').trim().replace('#','');if(h.length===3)h=h.replace(/./g,'$&$&');var n=parseInt(h,16);return isNaN(n)?[37,99,235]:[n>>16&255,n>>8&255,n&255]}
  function pal(){if(PAL)return PAL;var cs=getComputedStyle(document.documentElement),v=function(n){return cs.getPropertyValue(n).trim()};
    PAL={trace:v('--net-trace'),pad:v('--net-pad'),padLine:v('--net-pad-line'),hot:v('--net-hot'),white:v('--white'),rgb:hexRgb(v('--net-hot'))};
    PAL.a=function(al){return 'rgba('+PAL.rgb[0]+','+PAL.rgb[1]+','+PAL.rgb[2]+','+al+')'};return PAL}
  new MutationObserver(function(){PAL=null}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

  /* one trace: starts at an edge, runs across with straight pieces and 45-degree bends, like the concept */
  function makeTrace(startX,y,dir,u){
    var pts=[[startX,y]],x=startX,lim=dir>0?W+u*2:-u*2,guard=0;
    while((dir>0?x<lim:x>lim)&&guard++<40){
      x+=dir*u*ri(2,7);pts.push([x,y]);
      var k=Math.random();
      if(k<.62){var d=ri(1,3)*(Math.random()<.5?-1:1);y=Math.max(u,Math.min(H-u,y+d*u));x+=dir*Math.abs(d)*u;pts.push([x,y])}
      else if(k<.8){y=Math.max(u,Math.min(H-u,y+ri(2,5)*u*(Math.random()<.5?-1:1)));pts.push([x,y])}
    }
    return pts}
  function lengths(pts){var L=[0];for(var i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));return L}
  function at(t,d){var L=t.len,p=t.pts,lo=0,hi=L.length-1;d=Math.max(0,Math.min(L[hi],d));
    while(hi-lo>1){var m=(lo+hi)>>1;if(L[m]<=d)lo=m;else hi=m}
    var seg=(L[hi]-L[lo])||1,k=(d-L[lo])/seg;return[p[lo][0]+(p[hi][0]-p[lo][0])*k,p[lo][1]+(p[hi][1]-p[lo][1])*k]}

  function build(){
    mobile=innerWidth<700;
    var d=lite?1:Math.min(devicePixelRatio||1,mobile?1.5:2);
    W=innerWidth;H=innerHeight;cv.width=Math.round(W*d);cv.height=Math.round(H*d);g.setTransform(d,0,0,d,0,0);
    var u=mobile?26:38,n=Math.max(4,Math.round(H/(mobile?120:112)));
    traces=[];pads=[];pulses=[];bolts=[];flashes=[];
    for(var i=0;i<n;i++){
      var dir=i%2?-1:1,y=u*2+(H-u*4)*(i+Math.random()*.6)/n,pts=makeTrace(dir>0?-u:W+u,y,dir,u);
      var t={pts:pts,len:lengths(pts)};t.total=t.len[t.len.length-1];traces.push(t);
      for(var j=1;j<pts.length-1;j++)if(Math.random()<.38&&pts[j][0]>10&&pts[j][0]<W-10)pads.push({x:pts[j][0],y:pts[j][1],z:rnd(.4,1),glow:0});
      var np=mobile?1:ri(1,2);for(var q=0;q<np;q++)pulses.push({t:t,d:-rnd(0,t.total),sp:rnd(mobile?150:170,mobile?240:280)*(soft?.5:1),len:rnd(60,110),hue:Math.random()<.35?1:0})}
    /* a few vertical traces coming up from the bottom */
    var nv=mobile?1:2;for(i=0;i<nv;i++){var vx=u*ri(3,Math.floor(W/u)-3),pts2=[[vx,H+u]],yy=H+u;
      while(yy>-u){yy-=u*ri(2,6);pts2.push([vx,yy]);if(Math.random()<.6){var dx=ri(1,2)*(Math.random()<.5?-1:1);vx+=dx*u;yy-=Math.abs(dx)*u;pts2.push([vx,yy])}}
      var tv={pts:pts2,len:lengths(pts2)};tv.total=tv.len[tv.len.length-1];traces.push(tv);
      for(j=1;j<pts2.length-1;j++)if(Math.random()<.3)pads.push({x:pts2[j][0],y:pts2[j][1],z:rnd(.4,1),glow:0});
      pulses.push({t:tv,d:-rnd(0,tv.total),sp:rnd(150,240)*(soft?.5:1),len:rnd(60,100),hue:Math.random()<.5?1:0})}
    var m=0;devs=[];for(i=0;i<m;i++)devs.push({i:ICONS[i%ICONS.length],x:rnd(0,W),y:rnd(0,H),vx:rnd(-.25,.25),vy:rnd(-.25,.25),r:rnd(0,6.28),vr:rnd(-.006,.006),s:rnd(22,32),z:rnd(.3,1)})}

  /* jagged bolt between two points (midpoint displacement) */
  function jag(x1,y1,x2,y2,amp,depth){
    if(depth===0)return[[x1,y1],[x2,y2]];
    var mx_=(x1+x2)/2+rnd(-amp,amp),my_=(y1+y2)/2+rnd(-amp,amp);
    var a=jag(x1,y1,mx_,my_,amp/2,depth-1),b=jag(mx_,my_,x2,y2,amp/2,depth-1);
    return a.concat(b.slice(1))}
  function bolt(x1,y1,x2,y2,life){
    var len=Math.hypot(x2-x1,y2-y1),pts=jag(x1,y1,x2,y2,Math.min(34,len*.16),4),br=[];
    if(len>90){for(var k=0;k<2;k++){var s=pts[Math.random()*(pts.length-4)+2|0],ang=Math.atan2(y2-y1,x2-x1)+rnd(-.9,.9),l=len*rnd(.18,.34);
      br.push(jag(s[0],s[1],s[0]+Math.cos(ang)*l,s[1]+Math.sin(ang)*l,l*.2,3))}}
    bolts.push({p:pts,br:br,t:0,life:life||320,seed:Math.random()});
    flashes.push({x:x1,y:y1,t:0});flashes.push({x:x2,y:y2,t:0})}
  function randomBolt(){
    if(pads.length<2)return;
    var a=pads[Math.random()*pads.length|0],best=[],lim=mobile?230:320;
    pads.forEach(function(n){var d=Math.hypot(n.x-a.x,n.y-a.y);if(d>110&&d<lim)best.push(n)});
    if(best.length){var b=best[Math.random()*best.length|0];a.glow=1;b.glow=1;bolt(a.x,a.y,b.x,b.y)}}
  function nearest(x,y){var b=null,bd=1e9;pads.forEach(function(n){var d=Math.hypot(n.x-x,n.y-y);if(d<bd){bd=d;b=n}});return b}

  addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;px=e.clientX/W-.5;py=e.clientY/H-.5},{passive:true});
  addEventListener('pointerleave',function(){mx=-999;my=-999});
  addEventListener('pointerdown',function(e){
    if(off||soft)return;var now=performance.now();if(now-lastTap<350)return;lastTap=now;
    var n=nearest(e.clientX,e.clientY);if(n&&Math.hypot(n.x-e.clientX,n.y-e.clientY)<280){n.glow=1;bolt(n.x,n.y,e.clientX,e.clientY,360)}},{passive:true});

  function paint(ts){
    var dt=Math.min(50,ts-prev||16);prev=ts;var dk=dark();
    g.clearRect(0,0,W,H);
    var P=pal(),trace=P.trace,padFill=P.pad,padStroke=P.padLine;
    /* faint floating devices */
    devs.forEach(function(o){if(!off&&!soft){o.x+=o.vx;o.y+=o.vy;o.r+=o.vr}if(o.x<-40)o.x=W+30;if(o.x>W+40)o.x=-30;if(o.y<-40)o.y=H+30;if(o.y>H+40)o.y=-30;
      g.save();g.globalAlpha=dk?.15:.11;g.translate(o.x-px*50*o.z,o.y-py*50*o.z);g.rotate(Math.sin(o.r)*.35);g.font=o.s+'px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(o.i,0,0);g.restore()});
    var ox=-px*10,oy=-py*10;
    /* traces */
    g.lineWidth=2;g.lineJoin='round';g.lineCap='round';g.strokeStyle=trace;g.beginPath();
    traces.forEach(function(t){t.pts.forEach(function(p,i){i?g.lineTo(p[0]+ox,p[1]+oy):g.moveTo(p[0]+ox,p[1]+oy)})});g.stroke();
    /* pads (they light up when a bolt or pulse touches them, or when the pointer is near) */
    pads.forEach(function(n){
      var near=mx>-900&&!off?Math.max(0,1-Math.hypot(n.x-mx,n.y-my)/150):0;n.glow=Math.max(near,n.glow*.94);
      g.fillStyle=padFill;g.strokeStyle=n.glow>.05?P.hot:padStroke;g.lineWidth=2;
      if(n.glow>.05){g.shadowColor=P.hot;g.shadowBlur=14*n.glow}
      g.beginPath();g.arc(n.x+ox,n.y+oy,5.5+n.glow*2,0,6.283);g.fill();g.stroke();g.shadowBlur=0});
    if(!off){
      /* current pulses */
      pulses.forEach(function(k){
        k.d+=k.sp*dt/1000;
        if(k.d>k.t.total+k.len){k.d=-rnd(0,k.t.total*.5);k.hue=Math.random()<.35?1:0}
        if(k.d<0)return;
        var head=at(k.t,k.d),tail=at(k.t,k.d-k.len),c1=P.hot,c2=P.a(0);
        var gr=g.createLinearGradient(tail[0]+ox,tail[1]+oy,head[0]+ox,head[1]+oy);gr.addColorStop(0,c2);gr.addColorStop(1,c1);
        /* draw the tail along the real polyline so it follows bends */
        var d0=Math.max(0,k.d-k.len),d1=Math.min(k.t.total,k.d);g.strokeStyle=gr;g.lineWidth=3.2;g.shadowColor=c1;g.shadowBlur=8;g.beginPath();
        var a0=at(k.t,d0);g.moveTo(a0[0]+ox,a0[1]+oy);
        for(var i=1;i<k.t.len.length;i++){if(k.t.len[i]>d0&&k.t.len[i]<d1)g.lineTo(k.t.pts[i][0]+ox,k.t.pts[i][1]+oy)}
        var a1=at(k.t,d1);g.lineTo(a1[0]+ox,a1[1]+oy);g.stroke();g.shadowBlur=0;
        /* light the pad the pulse is passing */
        pads.forEach(function(n){if(Math.abs(n.x-head[0])<8&&Math.abs(n.y-head[1])<8)n.glow=1})});
      /* lightning */
      if(!soft){
        if(ts>nextBolt){randomBolt();nextBolt=ts+rnd(mobile?2600:1800,mobile?5200:4200)}
        bolts=bolts.filter(function(b){
          b.t+=dt;if(b.t>b.life)return false;var k=b.t/b.life,fl=(Math.sin(b.t*.09+b.seed*9)>-.25)?1:.25,al=(1-k)*fl;
          function stroke(pts,w,col,blur){g.strokeStyle=col;g.lineWidth=w;g.shadowColor=col;g.shadowBlur=blur;g.lineJoin='round';g.lineCap='round';g.beginPath();pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])});g.stroke()}
          g.globalAlpha=al;
          stroke(b.p,7,P.a(.3),18);
          stroke(b.p,3,P.hot,8);
          stroke(b.p,1.4,P.white,0);
          b.br.forEach(function(p){stroke(p,2,P.hot,6);stroke(p,.9,P.white,0)});
          g.shadowBlur=0;g.globalAlpha=1;return true});
        flashes=flashes.filter(function(f){f.t+=dt;if(f.t>360)return false;var k=f.t/360;g.globalAlpha=(1-k)*.7;g.strokeStyle=P.hot;g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,4+k*26,0,6.283);g.stroke();g.globalAlpha=1;return true})}
    }
  }
  var fr=0,ft=0;
  function slow(){if(lite)return;lite=true;try{Object.defineProperty(g,'shadowBlur',{set:function(){},get:function(){return 0}})}catch(e){}build()}
  function loop(ts){raf=0;if(document.hidden)return;
    if(lite&&ts-prev<30){raf=requestAnimationFrame(loop);return}
    var t0=performance.now();paint(ts);
    if(!lite&&++fr<=90){ft+=performance.now()-t0;if(fr===90&&ft/90>9)slow()}
    if(!off)raf=requestAnimationFrame(loop)}
  function start(){if(!raf)raf=requestAnimationFrame(loop)}
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&!off){prev=performance.now();start()}});
  var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){build();if(off)paint(performance.now())},180)});
  new MutationObserver(function(){if(off)paint(performance.now())}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  if(lite){try{Object.defineProperty(g,'shadowBlur',{set:function(){},get:function(){return 0}})}catch(e){}}
  build();nextBolt=performance.now()+1500;if(off)paint(performance.now());else start();
})();
