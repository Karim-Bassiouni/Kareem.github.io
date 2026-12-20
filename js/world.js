/* The world layer (v7): scenes for Kareem (sleep, tea, breakfast, work, football, dance), the 5-minute announcements
   (salawat, motivation, a laugh), the controls, and the helpers other scripts call. The characters themselves live in cast.js. */
(function(){
  var KT=window.KT=window.KT||{},W=KT.world={hidden:false,busy:false};
  var C=null,R=null,layer=null,sets=[],G=6;
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  if(ls('pf_motion')==='off')calm=true;
  var mode=ls('pf_world')||'all',chatOpen=false;
  function rnd(a){return a[Math.random()*a.length|0]}
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  Object.defineProperty(W,'pause',{get:function(){return C?C.paused:false},set:function(v){if(C)C.paused=!!v}});

  var css='.kws{position:absolute;bottom:'+G+'px;pointer-events:none}.kws svg{display:block;width:100%;height:100%;overflow:visible}'+
  '.kwf{position:absolute;font-size:26px;pointer-events:none;z-index:6;line-height:1}'+
  '.kwz{position:absolute;font:800 20px Tahoma,sans-serif;color:#cfe3ff;text-shadow:0 2px 6px #0008;pointer-events:none;z-index:6;animation:kwz 2.6s ease-out infinite;opacity:0}'+
  '@keyframes kwz{0%{opacity:0;transform:translate(0,0) scale(.6)}15%{opacity:1}100%{opacity:0;transform:translate(26px,-58px) scale(1.5) rotate(12deg)}}'+
  '.kwbell{animation:kwbell .12s linear infinite alternate}@keyframes kwbell{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}'+
  '.kwsteam{position:absolute;width:6px;height:22px;border-radius:6px;background:linear-gradient(#fff9,#fff0);pointer-events:none;z-index:6;animation:kwst 1.8s ease-in infinite;opacity:0}'+
  '@keyframes kwst{0%{opacity:0;transform:translateY(8px) scaleX(.8)}30%{opacity:.8}100%{opacity:0;transform:translateY(-26px) scaleX(1.4) skewX(18deg)}}'+
  '.kwpuff{position:absolute;font-size:44px;pointer-events:none;z-index:6;animation:kwpuff .8s ease-out forwards}@keyframes kwpuff{from{transform:scale(.3);opacity:1}to{transform:scale(1.6) translateY(-14px);opacity:0}}'+
  '#kwctl{position:fixed;left:12px;top:12px;z-index:43;border-radius:20px;border:2px solid var(--line);background:var(--bg2);color:var(--ink);font:600 13px "IBM Plex Sans Arabic",Tahoma,sans-serif;padding:3px 12px;cursor:pointer;opacity:.85}'+
  '#kwmenu{position:fixed;left:12px;top:48px;z-index:43;background:var(--bg2);color:var(--ink);border:2px solid var(--cyan);border-radius:16px;padding:8px;display:none;flex-direction:column;gap:6px;direction:rtl;box-shadow:0 12px 30px #0006}#kwmenu.on{display:flex}'+
  '#kwmenu button{font:13px "IBM Plex Sans Arabic",Tahoma,sans-serif;text-align:start;padding:5px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}#kwmenu button[aria-pressed="true"]{border-color:var(--yellow)}'+
  '@media print{#kwctl,#kwmenu{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.append(st);

  var MOT=['إنت قدّها يا كريم! 💪','كل يوم خطوة، وهتوصل 🚀','الـ CCNA مش صعبة، إنت اللي مصمم 😎','النهارده لاب واحد بس، وكفاية!','استمر، مستقبلك قريب ✨','التعب دلوقتي والراحة بعدين 🔥','أنا فخور بيك 🥹','كمّل ومتوقفش، إنت ماشي صح!','محدش بيبدأ كبير، كلنا بدأنا بـ ping 😄'];
  var LAU=['هههههه 😂','ههههه إيه ده! 🤣','ابتسم، الدنيا أحلى 😄','هاها! اضحك معايا 😆'];
  var TIP=['نصيحة: اكتب ملاحظة بعد كل لاب 📝','نصيحة: كرّر الأسئلة اللي بتغلط فيها 🔁','جرّب الأمر بنفسك قبل ما تشوف الحل 💡','اشرب مية 💧','قوم اتحرك 5 دقايق 🚶','مراجعة صغيرة كل يوم أحسن من يوم طويل واحد'];

  /* ---------- helpers for the scenes ---------- */
  function puff(x,y,e){var p=document.createElement('div');p.className='kwpuff';p.textContent=e||'💨';p.style.left=(x-22)+'px';p.style.bottom=y+'px';layer.append(p);setTimeout(function(){p.remove()},850)}
  function fly(emoji,x,y,kf,dur,cb){var f=document.createElement('div');f.className='kwf';f.textContent=emoji;f.style.left=x+'px';f.style.bottom=y+'px';layer.append(f);var an=f.animate(kf,{duration:dur,easing:'ease-in-out',fill:'forwards'});an.finished.then(function(){f.remove();cb&&cb()},function(){f.remove()});return f}
  var uid=0;
  function mkSet(svg,w,h,cx,z){
    var e=document.createElement('div');e.className='kws';e.style.width=w+'px';e.style.height=h+'px';e.style.left=(cx-w/2)+'px';e.style.zIndex=z==='b'?1:3;e.innerHTML=svg;e.style.transform='translateY(115%)';
    if(W.hidden)e.style.display='none';layer.append(e);var o={el:e,cx:cx,w:w,h:h};sets.push(o);
    o.rise=function(){var an=e.animate([{transform:'translateY(115%)'},{transform:'translateY(-5%)',offset:.72},{transform:'translateY(0)'}],{duration:700,easing:'ease-out',fill:'forwards'});return an.finished.then(function(){e.style.transform=o.final||'none';an.cancel()},function(){})};
    o.sink=function(){var an=e.animate([{transform:'translateY(0)'},{transform:'translateY(-4%)',offset:.2},{transform:'translateY(115%)'}],{duration:600,easing:'ease-in',fill:'forwards'});return an.finished.then(function(){o.kill()},function(){o.kill()})};
    o.kill=function(){e.remove();sets=sets.filter(function(s){return s!==o})};return o}
  function bedSVG(){return '<svg viewBox="0 0 300 100"><rect x="0" y="6" width="15" height="92" rx="6" fill="#7a4a2b"/><rect x="285" y="46" width="15" height="52" rx="5" fill="#7a4a2b"/><rect x="8" y="62" width="284" height="14" rx="3" fill="#8d5a34"/><rect x="10" y="76" width="12" height="22" fill="#6b3f24"/><rect x="278" y="76" width="12" height="22" fill="#6b3f24"/><rect x="14" y="40" width="272" height="26" rx="10" fill="#e9eff8" stroke="#bccae0" stroke-width="2"/><rect x="16" y="58" width="268" height="8" rx="4" fill="#cfdcf0"/><ellipse cx="48" cy="35" rx="31" ry="12" fill="#fff" stroke="#cdd6e6" stroke-width="2"/></svg>'}
  function blanketSVG(){return '<svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0,100 L0,36 Q0,10 14,8 Q50,0 86,8 Q100,10 100,36 L100,100 Z" fill="#2f8aa6" stroke="#1d5f75" stroke-width="1.6" vector-effect="non-scaling-stroke"/><path d="M0,38 Q50,30 100,38 M0,66 Q50,60 100,66" stroke="#7fd0e6" stroke-width="3" fill="none" vector-effect="non-scaling-stroke"/></svg>'}
  function tableSVG(kind){var id='kwp'+(uid++),items='';
    if(kind==='tea')items='<ellipse cx="156" cy="0" rx="21" ry="3.5" fill="#fff" stroke="#c9d2de"/><path d="M144,-27 L168,-27 L165,-2 L147,-2 Z" fill="#d9ecf5" fill-opacity=".55" stroke="#8fb0c4" stroke-width="1.6"/><path d="M146,-20 L166,-20 L164.6,-3 L147.4,-3 Z" fill="#a8480f"/><path d="M168,-22 q9,2 0,13" fill="none" stroke="#8fb0c4" stroke-width="2"/><ellipse cx="70" cy="-9" rx="17" ry="10" fill="#c9a24a"/><rect x="60" y="-24" width="20" height="8" rx="3" fill="#b88a2f"/><path d="M86,-12 q14,-2 12,-14" fill="none" stroke="#b88a2f" stroke-width="3"/><rect x="104" y="-8" width="10" height="8" fill="#fff" stroke="#c9d2de"/>';
    if(kind==='eat')items='<ellipse cx="110" cy="0" rx="48" ry="6" fill="#fff" stroke="#c9d2de"/><ellipse cx="92" cy="-6" rx="20" ry="9" fill="#6b4423"/><circle cx="126" cy="-7" r="7" fill="#9a6a2a"/><circle cx="140" cy="-8" r="7" fill="#8c5d22"/><ellipse cx="116" cy="-3" rx="16" ry="5" fill="#e8c78a"/><rect x="170" y="-20" width="14" height="20" rx="3" fill="#d9ecf5" fill-opacity=".6" stroke="#8fb0c4"/>';
    if(kind==='work')items='<rect x="40" y="-3" width="140" height="5" rx="2" fill="#7e8794"/><rect x="48" y="-38" width="124" height="36" rx="5" fill="#a9b3c2" stroke="#6f7a89" stroke-width="2"/><circle cx="110" cy="-20" r="7" fill="#fff" opacity=".85"/><rect x="196" y="-14" width="14" height="14" rx="2" fill="#e4572e"/>';
    return '<svg viewBox="0 -56 220 136"><defs><pattern id="'+id+'" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#e8f0f6"/><rect width="8" height="8" fill="#d6483a"/><rect x="8" y="8" width="8" height="8" fill="#d6483a"/></pattern></defs><path d="M12,8 L208,8 L214,77 Q196,80 178,77 Q160,80 142,77 Q124,80 106,77 Q88,80 70,77 Q52,80 34,77 Q20,79 6,77 Z" fill="url(#'+id+')" stroke="#8a2f26" stroke-width="1.5"/><rect x="2" y="0" width="216" height="10" rx="4" fill="#c9884f" stroke="#8d5a34" stroke-width="2"/>'+items+'</svg>'}
  function chairSVG(){return '<svg viewBox="0 0 100 120"><rect x="8" y="0" width="9" height="120" rx="3" fill="#8d5a34"/><rect x="83" y="0" width="9" height="120" rx="3" fill="#8d5a34"/><rect x="8" y="10" width="84" height="12" rx="3" fill="#a46b3f"/><rect x="8" y="42" width="84" height="12" rx="3" fill="#a46b3f"/><rect x="8" y="74" width="84" height="12" rx="3" fill="#a46b3f"/></svg>'}
  function screenSVG(){return '<svg viewBox="0 0 150 130"><g stroke="#23465c" stroke-width="2.5"><path d="M4,6 L50,10 L50,130 L4,130 Z" fill="#3d6f8f"/><path d="M50,10 L100,6 L100,130 L50,130 Z" fill="#5a93b4"/><path d="M100,6 L146,10 L146,130 L100,130 Z" fill="#3d6f8f"/></g><g fill="none" stroke="#f3d27a" stroke-width="2"><path d="M12,40 q16,-14 30,0 M12,64 q16,-14 30,0 M60,40 q16,-14 30,0 M60,64 q16,-14 30,0 M108,40 q16,-14 30,0 M108,64 q16,-14 30,0"/></g><rect x="2" y="2" width="146" height="8" rx="3" fill="#7a4a2b"/></svg>'}
  function zzz(cx,by){var t=[];for(var i=0;i<3;i++){(function(i){var z=document.createElement('div');z.className='kwz';z.textContent='Z';z.style.left=cx+'px';z.style.bottom=by+'px';z.style.animationDelay=(i*.85)+'s';z.style.fontSize=(15+i*4)+'px';layer.append(z);t.push(z)})(i)}return function(){t.forEach(function(z){z.remove()})}}

  /* ---------- scenes ---------- */
  function sayR(t,ms){C.say(R,t,ms)}
  function begin(){W.busy=true;R.busy=true}
  function end(){W.busy=false;R.busy=false;R.sceneW=0;R.up_.style.transform='';R.bd.style.translate='';C.scene(R,false);sets.slice().forEach(function(s){s.kill()})}
  function walkTo(x){return C.walk(R,x,false,true)}
  function toScene(){C.stopWalk(R);C.scene(R,true)}
  function sitDown(d){return R.bd.animate([{translate:'0 0'},{translate:'0 '+d+'px'}],{duration:520,easing:'ease-out',fill:'forwards'}).finished.then(function(){R.bd.style.translate='0 '+d+'px'})}
  function standUp(){R.bd.getAnimations().forEach(function(a){a.cancel()});return R.bd.animate([{translate:R.bd.style.translate||'0 0'},{translate:'0 -6px',offset:.55},{translate:'0 0'}],{duration:520,easing:'ease-out'}).finished.then(function(){R.bd.style.translate=''})}
  function mouthY(){return R.mouthY}

  function tableScene(kind){
    var h=R.H,tw=h*1.25,cx=clamp(innerWidth*(.3+Math.random()*.4),tw/2+10,innerWidth-tw/2-10);
    var chair=mkSet(chairSVG(),h*.6,h*.76,cx,'b'),tab=mkSet(tableSVG(kind),tw,tw*136/220,cx,'f');
    var tabTop=tab.h*(80/136),drop=h*.2;R.sceneW=tw*.62;
    function bx(sx){return cx-tw/2+sx/220*tw}
    function by(sy){return R.H-(tabTop-sy/220*tw)-drop}   /* svg y (up is negative) -> container px (seat drop included) */
    C.clear(cx,tw*.7,R);chair.rise();tab.rise();
    var side=R.x<cx?-1:1;
    return walkTo(cx+side*tw*.75).then(function(){C.face(R,-side);return sleep(300)}).then(function(){return walkTo(cx)}).then(function(){
      toScene();C.face(R,1);sayR(kind==='tea'?'☕ هعمل كوباية شاي مظبوطة...':kind==='eat'?'🍳 فطار فول وطعمية، أحلى حاجة!':'💻 شوية شغل على اللاب...',2800);return sleep(900)})
    .then(function(){C.setJ(R,{hl:-30,hr:-30,kl:60,kr:60},300);return sitDown(drop)}).then(function(){
      var tmp=[];
      if(kind==='tea'){
        var gx=bx(156),gy=tabTop+tw*.06;
        [0,1].forEach(function(i){var s=document.createElement('div');s.className='kwsteam';s.style.left=(gx-8+i*14)+'px';s.style.bottom=(G+tabTop+tw*.12)+'px';s.style.animationDelay=(i*.7)+'s';layer.append(s);tmp.push(s)});
        var cp=[];for(var i=0;i<8;i++){var t=i/8*Math.PI*2;cp.push([gx-R.x+Math.cos(t)*tw*.025,by(-14)+Math.sin(t)*tw*.012])}
        C.reach(R,'r',cp[0][0],cp[0][1],400).then(function(){C.reachLoop(R,'r',cp,620)});
        C.reach(R,'l',bx(80)-R.x,by(-4),400);
        sayR('بقلّب السكر... تك تك تك 🥄',2600);
        var ting=setInterval(function(){puff(gx+8,G+tabTop+tw*.2,'✨')},900);
        return sleep(3400).then(function(){clearInterval(ting);R.loops.forEach(function(a){a.cancel()});R.loops=[];
          var cup=document.createElement('div');cup.className='kwf';cup.textContent='☕';cup.style.fontSize=(h*.16)+'px';cup.style.left=(gx-12)+'px';cup.style.bottom=(G+tabTop+4)+'px';layer.append(cup);tmp.push(cup);
          var mx=R.mouthY,toX=R.x+10-(gx-12),toY=-(R.H-R.mouthY-drop-(G+tabTop));
          C.reach(R,'r',gx-R.x,by(-8),250);
          return sleep(260).then(function(){C.reach(R,'r',10,R.mouthY-drop+4,520);return cup.animate([{transform:'translate(0,0)'},{transform:'translate('+toX+'px,'+(-(R.H-R.mouthY-drop-tabTop-G)-6)+'px)'}],{duration:520,easing:'ease-in-out',fill:'forwards'}).finished})})
        .then(function(){sayR('الله! الشاي مظبوط 😋',2400);return sleep(2600)}).then(function(){tmp.forEach(function(s){s.remove()})})}
      if(kind==='eat'){
        var pts=[[bx(110)-R.x,by(-8)],[0+8,R.mouthY-drop+6]],k=0;
        C.reachLoop(R,'r',[pts[0],[pts[0][0],pts[0][1]-h*.08],pts[1],pts[1],pts[0]],1500);
        var iv=setInterval(function(){k++;fly(['🥙','🍞','🧆','🍳'][k%4],R.x+12,G+(R.H-R.mouthY+drop)-4,[{transform:'translate(0,0) scale(.3)',opacity:1},{transform:'translate(14px,-18px) scale(1)',opacity:0}],600)},1500);
        sayR('ممم... طعمية سخنة! 😋',2800);
        return sleep(4600).then(function(){clearInterval(iv);sayR('الحمد لله 🤲',2200);return sleep(2400)})}
      /* work */
      var kx=bx(110)-R.x,ky=by(-6);
      C.reachLoop(R,'l',[[kx-18,ky],[kx-10,ky-4],[kx-24,ky-2]],420);C.reachLoop(R,'r',[[kx+18,ky-3],[kx+26,ky],[kx+10,ky-2]],360);
      var iv2=setInterval(function(){fly(rnd(['⌨️','💡','🖥️','✅']),bx(110)+(Math.random()*tw*.3-tw*.15),G+tabTop+tw*.18,[{transform:'translateY(0)',opacity:1},{transform:'translateY(-34px)',opacity:0}],900)},650);
      sayR('كتبت أمر جديد... ping شغّال ✅',3000);
      return sleep(4400).then(function(){clearInterval(iv2)})
    }).then(function(){C.setJ(R,{},0);R.loops.forEach(function(a){a.cancel()});R.loops=[];return C.setJ(R,{hl:0,hr:0,kl:0,kr:0,sl:0,sr:0,el:0,er:0,wl:0,wr:0},300)}).then(function(){return standUp()}).then(function(){
      return sleep(300)}).then(function(){var away=cx>innerWidth/2?cx-tw*.8:cx+tw*.8;C.stopWalk(R);return walkTo(away)}).then(function(){return Promise.all([tab.sink(),chair.sink()])})}

  function sleepScene(){
    var h=R.H,bw=h*1.55,bh=h*.5,bl=clamp(innerWidth*(.12+Math.random()*.5),8,innerWidth-bw-14),surf=bh*.6,cxb=bl+bw*.52;
    var bed=mkSet(bedSVG(),bw,bh,bl+bw/2,'b'),bl_=mkSet(blanketSVG(),h*.9,h*.48,bl+h*.39+h*.45,'f');
    bl_.el.style.left=(bl+h*.62)+'px';bl_.el.style.bottom=(G+bh*.17)+'px';bl_.el.style.transformOrigin='0 100%';
    var FL='scale(1,.38)',up='rotate(-34deg) scale(1,.5)';bl_.final=FL;R.sceneW=bw*.5;
    C.clear(bl+bw/2,bw*.75,R);bed.rise();bl_.rise();
    var lieY=h*.38-surf,orig=(h*.55)+'px';R.up_.style.transformOrigin='0 '+orig;
    function lie(y,r){return 'translateY('+y+'px) rotate('+r+'deg)'}
    return walkTo(bl+bw+h*.25).then(function(){toScene();C.face(R,-1);sayR('تعبت... هنام شوية 😴',2400);return sleep(1500)}).then(function(){
      bl_.el.style.transform=FL;var up1=bl_.el.animate([{transform:FL},{transform:up}],{duration:650,easing:'ease-out',fill:'forwards'});
      C.reach(R,'l',-h*.1,R.H*.55,400);return up1.finished}).then(function(){
      return walkTo(bl+bw*.78)}).then(function(){toScene();C.face(R,-1);C.setJ(R,{hl:-20,hr:-20,kl:50,kr:50,sl:30,sr:-30},300);
      return R.up_.animate([{transform:'none'},{transform:lie(-(surf+h*.45),-20),offset:.45},{transform:lie(-(surf+h*.3),-70),offset:.8},{transform:lie(lieY,-90)}],{duration:1200,easing:'ease-in-out',fill:'forwards'}).finished}).then(function(){
      R.up_.style.transform=lie(lieY,-90);R.up_.getAnimations().forEach(function(a){a.cancel()});
      C.setJ(R,{hl:0,hr:0,kl:0,kr:0,sl:10,sr:-10,el:-10,er:10},400);
      var dn=bl_.el.animate([{transform:up},{transform:'rotate(4deg) scale(1,1)',offset:.7},{transform:'none'}],{duration:800,easing:'ease-in',fill:'forwards'});return dn.finished.then(function(){bl_.el.style.transform='none';dn.cancel()})}).then(function(){
      var br=bl_.el.animate([{transform:'scale(1,1)'},{transform:'scale(1,1.045)'}],{duration:1500,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});
      var kz=zzz(bl+h*.35,G+surf+h*.3);
      return sleep(6500).then(function(){
        var al=document.createElement('div');al.className='kwf kwbell';al.textContent='⏰';al.style.left=(bl+bw*.9)+'px';al.style.bottom=(G+bh+h*.1)+'px';al.style.fontSize='34px';layer.append(al);
        kz();return sleep(1800).then(function(){al.remove();br.cancel()})})}).then(function(){
      bl_.el.animate([{transform:'none'},{transform:up}],{duration:600,easing:'ease-out',fill:'forwards'});
      return R.up_.animate([{transform:lie(lieY,-90)},{transform:lie(-(surf+h*.15),-30),offset:.6},{transform:lie(-(surf+h*.2),-6)}],{duration:900,easing:'ease-out',fill:'forwards'}).finished.then(function(){
        sayR('🥱 صباح الخير يا جماعة!',2600);C.setJ(R,{sl:150,sr:-150},400);return sleep(1600)})}).then(function(){
      return R.up_.animate([{transform:lie(-(surf+h*.2),-6)},{transform:lie(-(surf+h*.5),0),offset:.4},{transform:'none'}],{duration:700,easing:'ease-in',fill:'forwards'}).finished}).then(function(){
      R.up_.getAnimations().forEach(function(a){a.cancel()});R.up_.style.transform='';C.setJ(R,{sl:0,sr:0,hl:0,hr:0,kl:0,kr:0,el:0,er:0},300);bl_.el.animate([{transform:up},{transform:FL}],{duration:500,fill:'forwards'});return sleep(700)}).then(function(){
      return Promise.all([bed.sink(),bl_.sink()])})}

  function playScene(){
    var h=R.H,b=document.createElement('div');b.className='kwf';b.textContent='⚽';b.style.fontSize=(h*.17)+'px';
    var x0=clamp(innerWidth*.35,h,innerWidth*.5),bx=x0+h*.7;b.style.left=(bx-10)+'px';b.style.bottom=G+'px';layer.append(b);C.clear(bx,h*1.6,R);
    function arc(to,peak,bounces){var kf=[],n=26;for(var i=0;i<=n;i++){var k=i/n,y=Math.abs(Math.sin(k*Math.PI*bounces))*peak*(1-k*.8);kf.push({transform:'translate('+(to*k)+'px,'+(-y)+'px) rotate('+(k*720)+'deg)'})}return kf}
    function kick(){return C.setJ(R,{hr:-62,kr:8,ar:-6,sl:-14,sr:14,el:-10},170).then(function(){return sleep(80)}).then(function(){var p=C.setJ(R,{hr:0,kr:0,ar:0,sl:0,sr:0,el:0},300);return sleep(10)})}
    function shoot(to){var dist=to-bx;return kick().then(function(){var an=b.animate(arc(dist,h*.5,3),{duration:1800,easing:'cubic-bezier(.2,.6,.4,1)',fill:'forwards'});return an.finished.then(function(){bx=to;b.style.left=(bx-10)+'px';an.cancel()})})}
    function toBall(){var side=R.x<bx?-1:1;return walkTo(bx+side*h*.34).then(function(){toScene();C.face(R,R.x<bx?1:-1);return sleep(120)})}
    return walkTo(x0-h*.4).then(function(){sayR('⚽ تعالوا نلعب كورة!',2400);return toBall()}).then(function(){
      return shoot(clamp(bx+innerWidth*.26,h,innerWidth-h))}).then(function(){C.stopWalk(R);return toBall()}).then(function(){return shoot(clamp(bx-innerWidth*.2,h,innerWidth-h))}).then(function(){
      C.stopWalk(R);C.scene(R,true);sayR('جووول! 🥅',2600);puff(R.x,h*.7,'🎉');b.remove();C.cheer(R);return sleep(2800)})}
  function danceScene(){
    sayR('يلا نرقص! 🎉',2000);var all=C.crew().filter(function(a){return !a.dead&&!a.sleeping});
    C.stopWalk(R);C.scene(R,true);
    all.forEach(function(a){if(a!==R){a.goal=null;if(a.goalRes){a.goalRes();a.goalRes=null}C.dance(a,4200)}});
    C.dance(R,4200);return sleep(4600)}
  function thinkScene(){C.stopWalk(R);C.scene(R,true);C.reach(R,'r',R.H*.02,R.mouthY+8,500);sayR(rnd(TIP),4200);return sleep(4700)}
  function signScene(){C.stopWalk(R);C.scene(R,true);C.cheer(R);sayR(rnd(MOT),4200);return sleep(4800)}
  function wander(){return C.walk(R,C.pickSpot(R)||R.x,false,true)}
  var SCENES={tea:function(){return tableScene('tea')},eat:function(){return tableScene('eat')},work:function(){return tableScene('work')},sleep:sleepScene,dress:danceScene,dance:danceScene,play:playScene,think:thinkScene,sign:signScene,wander:wander};
  W.scene=function(n){if(!R||!SCENES[n]||W.busy)return Promise.resolve();return run(n)};
  function run(n){begin();R.sceneName=n;
    return Promise.resolve().then(SCENES[n]).catch(function(e){console.log('SCENEERR',n,e&&e.stack||e)}).then(function(){R.sceneName=null;end()})}

  var bag=[];
  function routine(){
    if(calm)return;
    (function next(){
      if(W.pause||W.hidden||chatOpen||document.hidden||W.busy||R.hold||mode==='off'&&false){setTimeout(next,2500);return}
      if(!bag.length)bag=['wander','tea','sign','eat','dance','work','think','play','sleep'].sort(function(){return Math.random()-.5});
      var n=bag.shift();
      run(n).then(function(){return sleep(1500+Math.random()*3000)}).then(function(){setTimeout(next,6000+Math.random()*9000)})})()}

  /* ---------- announcements: one of the crew says salawat, motivation or a laugh about every 5 minutes ---------- */
  var INTERVAL=300000,seq=['sal','mot','sal','lau','sal','tip'],tick=0;
  function text(kind){return rnd(kind==='sal'?C.SAL:kind==='mot'?MOT:kind==='lau'?LAU:TIP)}
  function visit(kind){if(!C)return Promise.resolve();ls('kt_lastpop',String(Date.now()));var a=C.announce(text(kind));if(a&&kind==='lau')C.dance(a,1500);return Promise.resolve()}
  W.visit=visit;
  function loop(){
    if(calm)return;
    function due(){var last=+ls('kt_lastpop')||0;return last?Math.max(INTERVAL-(Date.now()-last),20000):45000}
    (function arm(){setTimeout(function(){
      if(mode==='off'||document.hidden||chatOpen||C.paused||W.busy&&false){arm();return}
      tick++;visit(mode==='sal'?'sal':seq[tick%seq.length]);arm()},due())})()}

  /* ---------- controls ---------- */
  function controls(){
    var b=document.createElement('button');b.id='kwctl';b.type='button';b.textContent='🎭';b.title='المفاجآت';b.setAttribute('aria-label','إعدادات الشخصيات');document.body.append(b);
    var m=document.createElement('div');m.id='kwmenu';m.innerHTML='<button data-m="all">كل المفاجآت (صلاة وتحفيز وضحك)</button><button data-m="sal">صلاة على النبي بس ﷺ</button><button data-m="off">هادي: من غير مفاجآت</button>';document.body.append(m);
    function mark(){m.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.m===mode)})}
    b.onclick=function(){m.classList.toggle('on');mark()};
    m.onclick=function(e){var t=e.target.closest('button');if(!t)return;mode=t.dataset.m;ls('pf_world',mode);mark();m.classList.remove('on');
      if(R)C.say(R,mode==='off'?'تمام، هقعد هادي 🤫':mode==='sal'?'ﷺ حاضر':'يلا نبسط الدنيا! 🎉',2600)}}

  /* ---------- API for the other scripts ---------- */
  W.say=function(t,ms){if(R&&!W.hidden)C.say(R,t,ms)};
  W.react=function(kind,t,ms){if(!R||W.hidden)return;
    if(kind==='success'||kind==='cheer'){if(!W.busy)C.cheer(R);puff(R.x,R.H*.8,'🎉')}else if(kind==='fail'){if(!W.busy)C.hop(R,R.H*.06)}else if(kind==='hello'){if(!W.busy)C.wave(R)}else if(!W.busy)C.hop(R,R.H*.08);
    if(t)C.say(R,t,ms||3600)};
  W.pos=function(){return R?R.x:0};
  W.hide=function(on){W.hidden=!!on;if(C)C.hide(on);sets.forEach(function(s){s.el.style.display=on?'none':''})};
  W.play=function(c){if(!R)return;if(c==='jump'||c==='spin')C.hop(R);else if(c==='laugh')C.dance(R,1200)};
  W.setChat=function(o){chatOpen=o};
  W.attach=function(c){C=c;R=C.hero;layer=C.layerEl();if(!R)return;
    R.mouthY=R.H*.14;controls();if(W.hidden)C.hide(true);
    if(!calm){setTimeout(routine,9000);loop()}};
})();
