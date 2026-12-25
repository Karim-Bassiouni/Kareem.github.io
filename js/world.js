/* The cartoon world: Kareem lives at the bottom of every page (sleeps, makes tea, eats, changes clothes, works, plays),
   and visitors of his pop out of random places with salawat, motivation and laughs. Sprites come from the character sheets. */
(function(){
  var KT=window.KT=window.KT||{},W=KT.world={hidden:false};
  var calm=false;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  if(ls('pf_motion')==='off')calm=true;
  var page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  var mobile=function(){return innerWidth<700};
  var H=function(){return mobile()?112:158};
  var BASE='assets/kw/';
  var ALL=['o1','o2','o3','o4','o5','o6','p1','p2','p3','p4','p5','p6','s11','s12','s13','s14','s15'];
  var ASPECT={o1:.545,o2:.498,o3:.505,o4:.471,o5:.464,o6:.624,p1:.807,p2:.593,p3:.583,p4:.595,p5:.788,p6:.724,s11:.452,s12:.469,s13:.588,s14:.295,s15:.352};
  ALL.forEach(function(n){var i=new Image();i.src=BASE+n+'.webp'});
  function rnd(a){return a[Math.random()*a.length|0]}
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}

  var css='#kw{position:fixed;inset:0;z-index:39;pointer-events:none;overflow:hidden}'+
  '.kwa{position:absolute;left:0;top:0;pointer-events:none;will-change:transform,left,top;direction:rtl}'+
  '.kwa img{display:block;height:var(--h,150px);width:auto;pointer-events:auto;cursor:pointer;filter:drop-shadow(0 8px 8px color-mix(in srgb,var(--shade) 40%,transparent));user-select:none;-webkit-user-drag:none;transform-origin:50% 100%}'+
  '.kwa .bub{position:absolute;bottom:calc(100% + 6px);left:50%;translate:-50% 0;min-width:96px;max-width:230px;width:max-content;background:var(--bg2);color:var(--ink);border-radius:16px;padding:8px 13px;font:600 13.5px/1.7 var(--fb);text-align:center;box-shadow:0 10px 28px color-mix(in srgb,var(--shade) 33%,transparent);transition:opacity .25s,transform .25s;pointer-events:none;z-index:2}'+
  '.kwa .bub::after{content:"";position:absolute;top:100%;left:calc(50% - 9px + var(--tx,0px));border:9px solid transparent;border-top-color:var(--white);border-bottom:0}'+
  '.kwa .bub.off{opacity:0;transform:translateY(8px) scale(.9)}.kwa.below .bub{bottom:auto;top:calc(100% + 6px)}.kwa.below .bub::after{top:auto;bottom:100%;border-top:0;border-bottom:9px solid var(--white)}'+
  '.kwa .prop{position:absolute;font-size:30px;pointer-events:none;animation:kwprop 1.6s ease-in-out infinite}'+
  '@keyframes kwprop{0%{transform:translateY(0) scale(.9);opacity:.9}100%{transform:translateY(-34px) scale(1.15);opacity:0}}'+
  '.kwa.hop img{animation:kwhop .34s ease-in-out infinite}@keyframes kwhop{50%{transform:translateY(-12px) rotate(3deg)}}'+
  '.kwa.idle img{animation:kwidle 3.4s ease-in-out infinite}@keyframes kwidle{50%{transform:scale(1.025,.985)}}'+
  '.kwa.talk img{animation:kwtalk .28s ease-in-out infinite alternate}@keyframes kwtalk{from{transform:rotate(-1.6deg) scale(1)}to{transform:rotate(1.6deg) scale(1.03,.98)}}'+
  '.kwa.jump img{animation:kwjump .62s cubic-bezier(.3,1.6,.5,1)}@keyframes kwjump{35%{transform:translateY(-38px) rotate(-5deg) scale(.96,1.06)}70%{transform:translateY(0) scale(1.06,.93)}}'+
  '.kwa.laugh img{animation:kwlaugh .22s ease-in-out 8 alternate}@keyframes kwlaugh{from{transform:rotate(-4deg) translateY(0)}to{transform:rotate(4deg) translateY(-6px)}}'+
  '.kwa.sleep img{transform:rotate(-14deg);filter:drop-shadow(0 8px 8px color-mix(in srgb,var(--shade) 40%,transparent)) brightness(.72);animation:kwsleep 3s ease-in-out infinite}@keyframes kwsleep{50%{transform:rotate(-14deg) scale(1.03)}}'+
  '.kwa.spin img{animation:kwspin .7s ease}@keyframes kwspin{to{transform:rotate(360deg) scale(1.1)}}'+
  '.kwa.mute .bub{display:none}'+
  '.kwpuff{position:absolute;font-size:44px;pointer-events:none;animation:kwpuff .8s ease-out forwards}@keyframes kwpuff{from{transform:scale(.3);opacity:1}to{transform:scale(1.6) translateY(-14px);opacity:0}}'+
  '.kwball{position:absolute;font-size:30px;pointer-events:none}'+
  '#kwctl{position:fixed;left:12px;top:12px;z-index:43;border-radius:20px;border:2px solid var(--line);background:var(--bg2);color:var(--ink);font:600 13px var(--fb);padding:3px 12px;cursor:pointer;opacity:.85}'+
  '#kwmenu{position:fixed;left:12px;top:48px;z-index:43;background:var(--bg2);color:var(--ink);border:2px solid var(--cyan);border-radius:16px;padding:8px;display:none;flex-direction:column;gap:6px;direction:rtl;box-shadow:0 12px 30px color-mix(in srgb,var(--shade) 40%,transparent)}#kwmenu.on{display:flex}'+
  '#kwmenu button{font:13px var(--fb);text-align:start;padding:5px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer}#kwmenu button[aria-pressed="true"]{border-color:var(--ytext)}'+
  '@media print{#kw,#kwctl,#kwmenu{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.append(st);

  /* ---------- lines ---------- */
  var SAL=['صلّوا على النبي ﷺ','اللهم صلّ وسلّم وبارك على سيدنا محمد ﷺ','صلّ على النبي ﷺ تتفرج 🤍','اللهم صلّ على سيدنا محمد وعلى آله وسلّم','عليه أفضل الصلاة والسلام ﷺ','صلّ على الحبيب ﷺ'];
  var MOT=['إنت قدّها يا كريم! 💪','كل يوم خطوة، وهتوصل 🚀','الـ CCNA مش صعبة، إنت اللي مصمم 😎','النهارده لاب واحد بس، وكفاية!','استمر، مستقبلك قريب ✨','التعب دلوقتي والراحة بعدين 🔥','أنا فخور بيك 🥹','كمّل ومتوقفش، إنت ماشي صح!','محدش بيبدأ كبير، كلنا بدأنا بـ ping 😄'];
  var LAU=['هههههه 😂','ههههه إيه ده! 🤣','ابتسم، الدنيا أحلى 😄','هاها! اضحك معايا 😆','شفتني وانا طالع فجأة؟ 😂','كوكو! 🙈'];
  var TIP=['نصيحة: اكتب ملاحظة بعد كل لاب 📝','نصيحة: كرّر الأسئلة اللي بتغلط فيها 🔁','جرّب الأمر بنفسك قبل ما تشوف الحل 💡','اشرب مية 💧','قوم اتحرك 5 دقايق 🚶','مراجعة صغيرة كل يوم أحسن من يوم طويل واحد'];
  var PAGE={index:['أهلاً بيك في موقعي! 👋'],training:['غيّر حالة أي مهمة وهتتسجل في إنجازاتك ✅'],quiz:['3 من 4 وتتسجل الإنجاز 🧠'],helpdesk:['فكّر زي فني محترف: اسأل الأول! 🎧'],tools:['جرّب حاسبة الـ Subnet 🧮'],cv:['الـ CV بيتحدّث لوحده ✨'],admin:['ضيف مشاريعك من هنا 📦'],lab:['اكتب الأوامر زي الحقيقي ⌨️'],notes:['الملاحظات دي اتعلمتها بإيدي 📝']};

  /* ---------- layer ---------- */
  var layer=null,mode=ls('pf_world')||'all',popN=0,tick=0,hold=0,chatOpen=false;
  function mkLayer(){layer=document.createElement('div');layer.id='kw';document.body.append(layer)}
  function actor(sprite,x,y){
    var a=document.createElement('div');a.className='kwa idle';a.style.setProperty('--h',H()+'px');a.style.left=x+'px';a.style.top=y+'px';
    var im=document.createElement('img');im.alt='';im.draggable=false;im.src=BASE+sprite+'.webp';a.append(im);
    var b=document.createElement('div');b.className='bub off';a.append(b);layer.append(a);a.im=im;a.b=b;a.sp=sprite;return a}
  function swap(a,sp){a.sp=sp;a.im.src=BASE+sp+'.webp'}
  function w(a){return H()*(ASPECT[a.sp]||.5)}
  function cls(a,c,ms){a.classList.remove(c);void a.offsetWidth;a.classList.add(c);if(ms)setTimeout(function(){a.classList.remove(c)},ms)}
  function bubble(a,text,ms){
    clearInterval(a.ty);clearTimeout(a.bh);a.b.classList.remove('off');a.classList.add('talk');
    var below=parseFloat(a.style.top)<100;a.classList.toggle('below',below);
    var ch=Array.from(text),i=calm?ch.length:0;
    function fit(){a.b.style.translate='-50% 0';var r=a.b.getBoundingClientRect(),dx=0;if(r.left<8)dx=8-r.left;else if(r.right>innerWidth-8)dx=innerWidth-8-r.right;a.b.style.translate='calc(-50% + '+dx+'px) 0';a.b.style.setProperty('--tx',(-dx)+'px')}
    function step(){i=Math.min(ch.length,i+2);a.b.textContent=ch.slice(0,i).join('');fit();if(i>=ch.length){clearInterval(a.ty);a.classList.remove('talk');a.bh=setTimeout(function(){a.b.classList.add('off')},ms||3600)}}
    step();a.ty=setInterval(step,42)}
  function puff(x,y){var p=document.createElement('div');p.className='kwpuff';p.textContent='💨';p.style.left=x+'px';p.style.top=y+'px';layer.append(p);setTimeout(function(){p.remove()},850)}
  function prop(a,emoji,dx,dy,ms){var p=document.createElement('div');p.className='prop';p.textContent=emoji;p.style.left=dx+'px';p.style.top=dy+'px';a.append(p);setTimeout(function(){p.remove()},ms||1700)}

  /* ---------- resident Kareem ---------- */
  var R=null,rx=0;
  function groundY(){return innerHeight-H()-6}
  function place(a,x){a.style.left=x+'px';rx=x}
  function walkTo(a,x){
    x=Math.max(6,Math.min(innerWidth-w(a)-6,x));var dist=Math.abs(x-rx);if(dist<30)return Promise.resolve();
    a.im.style.scale=x<rx?'-1 1':'1 1';var t=dist/(mobile()?70:95);a.style.transition='left '+t+'s linear';a.classList.remove('idle');a.classList.add('hop');a.style.left=x+'px';rx=x;
    return sleep(t*1000).then(function(){a.classList.remove('hop');a.classList.add('idle');a.style.transition='';a.im.style.scale='1 1'})}
  function say(text,ms){if(!R||calm&&false)return;bubble(R,text,ms)}
  W.say=function(text,ms){if(R&&!W.hidden)bubble(R,text,ms)};
  var heldBy=null;
  W.react=function(kind,text,ms){
    if(!R||W.hidden)return;var map={success:['o6','p6'],fail:['p5'],idea:['p2','o4'],mail:['p4'],hello:['p1','s11'],think:['s14'],cheer:['s15','o3']};
    heldBy=Date.now();var my=heldBy;swap(R,rnd(map[kind]||['s11']));if(!calm){cls(R,'jump',650)}
    if(text)bubble(R,text,ms||3600);if(kind==='success'||kind==='cheer'){puff(rx+w(R)/2,parseFloat(R.style.top))}
    setTimeout(function(){if(heldBy===my){heldBy=null;swap(R,'s11')}},(ms||3600)+800)};
  W.hide=function(on){W.hidden=!!on;if(R)R.style.display=on?'none':''};
  W.play=function(c,ms){if(R)cls(R,c,ms)};

  var OUT=['s11','o3','o4','o5','o2','p1'];
  var life=[
    {n:'sleep',run:function(){swap(R,'o1');R.classList.remove('idle');R.classList.add('sleep');prop(R,'💤',w(R)*.7,8,2400);setTimeout(function(){prop(R,'💤',w(R)*.5,0,2400)},1100);return sleep(5200).then(function(){R.classList.remove('sleep');R.classList.add('idle');swap(R,'s11');cls(R,'jump',650);say('🥱 صباح الخير يا جماعة! النهارده هنتعلم حاجة جديدة',4200);return sleep(4600)})}},
    {n:'tea',run:function(){return walkTo(R,innerWidth*.15+Math.random()*innerWidth*.2).then(function(){swap(R,'o2');say('☕ هعمل كوباية شاي مظبوطة...',3400);prop(R,'♨️',w(R)*.7,H()*.28,1700);setTimeout(function(){prop(R,'♨️',w(R)*.8,H()*.25,1700)},900);return sleep(3800)}).then(function(){say('الله! ريحة الشاي 😋',2600);return sleep(3000)})}},
    {n:'eat',run:function(){swap(R,'s15');say('🍳 فطار فول وطعمية، أحلى حاجة!',3200);var k=0,iv=setInterval(function(){prop(R,['🥙','🍳','🍞','🧆'][k++%4],w(R)*.5,H()*.18,1100);cls(R,'jump',500)},1300);return sleep(4400).then(function(){clearInterval(iv);say('الحمد لله 🤲',2200);return sleep(2400)})}},
    {n:'dress',run:function(){say('👔 هلبس حاجة شيك...',2400);return sleep(1200).then(function(){puff(rx+w(R)/2,parseFloat(R.style.top)+H()*.3);cls(R,'spin',700);var seq=['o3','o4','o5','o2'],i=0,iv=setInterval(function(){swap(R,seq[i++%seq.length])},260);return sleep(1300).then(function(){clearInterval(iv);swap(R,rnd(OUT));say('إيه رأيكم في اللبس؟ 😎',3000);return sleep(3400)})})}},
    {n:'work',run:function(){return walkTo(R,innerWidth*.55+Math.random()*innerWidth*.25).then(function(){swap(R,'s13');say('💻 شوية شغل على اللاب...',3000);var k=0,iv=setInterval(function(){prop(R,['⌨️','💡','🖥️'][k++%3],w(R)*.4,H()*.2,1100)},1300);return sleep(4300).then(function(){clearInterval(iv)})})}},
    {n:'think',run:function(){swap(R,'s14');say(rnd(TIP),4200);return sleep(4700)}},
    {n:'play',run:function(){return walkTo(R,mobile()?20:innerWidth*.1).then(function(){swap(R,'o5');say('⚽ تعالوا نلعب كورة!',2400);var b=document.createElement('div');b.className='kwball';b.textContent='⚽';layer.append(b);
      var x0=rx+w(R),y0=groundY()+H()-30,x1=Math.min(innerWidth-40,x0+innerWidth*.55),t0=performance.now(),dur=2600;
      return new Promise(function(res){(function f(t){var k=Math.min(1,(t-t0)/dur);b.style.left=(x0+(x1-x0)*k)+'px';b.style.top=(y0-Math.abs(Math.sin(k*Math.PI*4))*(1-k)*140)+'px';b.style.transform='rotate('+(k*900)+'deg)';
        if(k<1)requestAnimationFrame(f);else res()})(t0)}).then(function(){return walkTo(R,x1-w(R)-30)}).then(function(){swap(R,'o6');cls(R,'jump',650);say('جووول! 🥅',2600);b.remove();puff(rx+w(R)/2,parseFloat(R.style.top));return sleep(3000)})})}},
    {n:'sign',run:function(){swap(R,'p1');say(rnd(MOT),4200);return sleep(4800)}}];
  var li=0;
  function routine(){
    if(calm||!R)return;
    (function next(){
      if(W.hidden||heldBy||chatOpen||document.hidden){setTimeout(next,2500);return}
      var step=life[li++%life.length];
      R.style.top=groundY()+'px';
      Promise.resolve(step.run()).then(function(){swap(R,rnd(OUT));return sleep(60000+Math.random()*30000)}).then(function(){
        return walkTo(R,12+Math.random()*(innerWidth-w(R)-24))}).then(function(){setTimeout(next,1200)},function(){setTimeout(next,3000)})})()}

  /* ---------- surprise visitors ---------- */
  function visible(el){var r=el.getBoundingClientRect();return r.width>40&&r.height>16&&r.top>60&&r.bottom<innerHeight-40&&r.left>=0&&r.right<=innerWidth}
  function pickText(kind){return rnd(kind==='sal'?SAL:kind==='mot'?MOT:kind==='lau'?LAU:TIP)}
  var SPR={sal:['s15','o3','s11','o6','s12'],mot:['p1','o4','p6','s12','o5'],lau:['o6','p6','s15','o3'],tip:['p2','s14','o4']};
  function popup(kind){
    if(!layer||popN>=2||W.hidden&&false)return;var sp=rnd(SPR[kind]),text=pickText(kind),ph=H()*1.0;
    var how=rnd(['bottom','top','edge']),a;
    var vw=innerWidth,vh=innerHeight;
    if(how==='edge'){sp='p3';a=actor(sp,0,0);var left=Math.random()<.5,y=vh*.2+Math.random()*vh*.5,ww=w(a);a.style.top=y+'px';a.im.style.scale=left?'-1 1':'1 1';
      a.style.left=(left?-ww-10:vw+10)+'px';a.style.transition='left .5s cubic-bezier(.3,1.4,.5,1)';a.classList.remove('idle');
      requestAnimationFrame(function(){a.style.left=(left?-ww*.38:vw-ww*.62)+'px'});end(a,text,3600,function(){a.style.left=(left?-ww-10:vw+10)+'px'},kind);return}
    var x=Math.random()*(vw-H()*.7-20)+10,y=Math.random()*(vh-ph-70)+60;
    a=actor(sp,x,y);
    if(how==='bottom'){a.style.top=(vh+10)+'px';a.style.transition='top .55s cubic-bezier(.3,1.5,.5,1)';requestAnimationFrame(function(){a.style.top=(vh-H()-4)+'px'});end(a,text,3600,function(){a.style.top=(vh+30)+'px'},kind)}
    else if(how==='top'){a.style.top=(-H()-20)+'px';a.style.transition='top .6s cubic-bezier(.3,1.6,.5,1)';a.classList.add('below');requestAnimationFrame(function(){a.style.top='64px'});end(a,text,3600,function(){a.style.top=(-H()-30)+'px'},kind)}
    else if(how==='run'){var left=Math.random()<.5;a.style.top=(vh-H()-4)+'px';a.style.left=(left?-H():vw+10)+'px';a.im.style.scale=left?'1 1':'-1 1';
      var dur=(vw/(mobile()?160:230));a.style.transition='left '+dur+'s linear';a.classList.remove('idle');a.classList.add('hop');requestAnimationFrame(function(){a.style.left=(left?vw+10:-H())+'px'});
      popN++;bubble(a,text,3400);attach(a,kind);setTimeout(function(){a.remove();popN--},dur*1000+300);return}
    else{var els=Array.prototype.slice.call(document.querySelectorAll('h1,h2,h3,.panel,.sc,.m,.wk,.q,.step,.it,button,.ach article,.nt')).filter(visible);
      if(els.length){var r=rnd(els).getBoundingClientRect();x=Math.max(6,Math.min(vw-H()*.7-6,r.left+Math.random()*Math.max(10,r.width-60)));y=Math.max(70,r.top-H()+30);a.style.left=x+'px';a.style.top=y+'px'}
      a.im.style.scale='0 0';a.style.transition='';puff(x+H()*.2,y+H()*.4);setTimeout(function(){a.im.style.transition='scale .35s cubic-bezier(.3,1.7,.5,1)';a.im.style.scale='1 1'},120);
      end(a,text,3600,function(){puff(parseFloat(a.style.left)+H()*.2,parseFloat(a.style.top)+H()*.4);a.im.style.scale='0 0'},kind)}
  }
  function attach(a,kind){a.im.addEventListener('click',function(){cls(a,'laugh',1800);bubble(a,rnd(LAU),1600)})}
  function end(a,text,stay,leave,kind){popN++;
    setTimeout(function(){bubble(a,text,stay-300);if(kind==='lau')cls(a,'laugh',1800);else cls(a,'jump',650)},450);
    attach(a,kind);
    setTimeout(function(){leave();setTimeout(function(){a.remove();popN--},700)},stay+500)}
  var seq=['sal','mot','sal','lau','sal','tip'];
  function loop(){
    if(calm||mode==='off')return;
    setInterval(function(){
      if(document.hidden||chatOpen||mode==='off')return;tick++;var k=mode==='sal'?'sal':seq[tick%seq.length];popup(k)},300000)}

  /* ---------- controls ---------- */
  function controls(){
    var b=document.createElement('button');b.id='kwctl';b.type='button';b.textContent='🎭';b.title='المفاجآت';b.setAttribute('aria-label','إعدادات الشخصيات');document.body.append(b);
    var m=document.createElement('div');m.id='kwmenu';m.innerHTML='<button data-m="all">كل المفاجآت (صلاة وتحفيز وضحك)</button><button data-m="sal">صلاة على النبي بس ﷺ</button><button data-m="off">هادي: من غير مفاجآت</button>';document.body.append(m);
    function mark(){m.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.m===mode)})}
    b.onclick=function(){m.classList.toggle('on');mark()};
    m.onclick=function(e){var t=e.target.closest('button');if(!t)return;mode=t.dataset.m;ls('pf_world',mode);mark();m.classList.remove('on');
      if(R)bubble(R,mode==='off'?'تمام، هقعد هادي 🤫':mode==='sal'?'ﷺ حاضر':'يلا نبسط الدنيا! 🎉',2600)}}

  W.setChat=function(o){chatOpen=o};
  function boot(){
    mkLayer();controls();
    var y=groundY(),x=12;
    R=actor('s11',x,y);rx=x;R.style.top=y+'px';
    addEventListener('resize',function(){R.style.setProperty('--h',H()+'px');R.style.top=groundY()+'px';place(R,Math.min(rx,innerWidth-w(R)-6))});
    var n=0,tm=null;R.im.addEventListener('click',function(){clearTimeout(tm);tm=setTimeout(function(){cls(R,'jump',650);var P=['أيوه؟ 😄','متدوّخنيش! 😂','اضغط مرتين وكلّمني 💬','أنا عايش هنا في الموقع 🏠','صلّ على النبي ﷺ'];bubble(R,P[n++%P.length],2800)},230)});
    R.im.addEventListener('dblclick',function(){clearTimeout(tm);KT.buddy&&KT.buddy.open()});
    /* he looks toward the pointer and bounces a little while you scroll */
    var lx=0,ly=0,lraf=0;
    addEventListener('pointermove',function(e){lx=e.clientX/innerWidth-.5;ly=e.clientY/innerHeight-.5;if(lraf)return;lraf=requestAnimationFrame(function(){lraf=0;
      if(R.classList.contains('sleep'))return;R.im.style.rotate=(lx*7)+'deg';R.im.style.translate=(lx*14)+'px '+(ly*6)+'px'})},{passive:true});
    var lastY=scrollY,st=0;
    addEventListener('scroll',function(){var dy=scrollY-lastY;lastY=scrollY;if(Math.abs(dy)<2||R.classList.contains('sleep'))return;
      R.classList.add('scr');R.im.style.translate=(lx*14)+'px '+Math.max(-22,Math.min(22,-dy*.7))+'px';
      clearTimeout(st);st=setTimeout(function(){R.classList.remove('scr');R.im.style.translate=(lx*14)+'px '+(ly*6)+'px'},180)},{passive:true});
    setTimeout(function(){W.react('hello',rnd(PAGE[page]||PAGE.index),4000)},1000);
    if(!calm){setTimeout(routine,7000);loop()}}
  function safeBoot(){try{boot()}catch(e){try{console.warn('world',e)}catch(_){}}}
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',safeBoot);else safeBoot();
})();
