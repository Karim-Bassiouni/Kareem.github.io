/* Shared helpers for the inner pages. */
(function(){
  var KT=window.KT=window.KT||{},U=KT.ui={};
  document.documentElement.classList.add('js');
  /* Motion policy: the system "reduce motion" setting is respected (calmer, never blank); the site toggle can force full motion on or all motion off. */
  (function(){var pm=null,rd=false;try{pm=localStorage.getItem('pf_motion')}catch(e){}
    try{rd=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)}catch(e){}
    var m={off:pm==='off',rm:rd&&pm!=='on',pref:pm,sys:rd};KT.motion=m;var r=document.documentElement;
    if(m.off)r.classList.add('nomotion');if(m.rm)r.classList.add('rm');if(pm==='on')r.classList.add('motion-on')})();
  U.$=function(s,r){return(r||document).querySelector(s)};
  U.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  U.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  U.calm=false;
  U.safe=function(f){try{return f()}catch(e){return null}};
  var th=U.safe(function(){return localStorage.getItem('pf_theme2')});if(th)document.documentElement.dataset.theme=th;
  U.toast=function(m){var t=U.$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.append(t)}
    t.textContent=m;t.classList.add('show');clearTimeout(U.toast.h);U.toast.h=setTimeout(function(){t.classList.remove('show')},3200)};
  var LINKS=[['index.html','البورتفوليو'],{g:'التعلّم',items:[['training.html','خطة التدريب'],['learn.html','المنهج'],['quiz.html','كويزات'],['lab.html','لاب Cisco']]},{g:'تدرّب وجرّب',items:[['helpdesk.html','تمارين Help Desk'],['tools.html','أدوات'],['notes.html','ملاحظات']]},['cv.html','CV'],['admin.html','لوحتي']];
  U.bolt='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4 14h6l-1 8 9-12h-6z" class="bolt" stroke-width="1" stroke-linejoin="round"/></svg>';
  /* Hamburger: toggles a vertical menu on small screens. Safe to call again after the nav is re-rendered. */
  U.burger=function(n){
    var b=n.querySelector('.burger');if(!b)return;
    function set(open){n.classList.toggle('open',open);b.setAttribute('aria-expanded',open?'true':'false')}
    b.onclick=function(e){e.stopPropagation();set(!n.classList.contains('open'))};
    U.$$('.menu a',n).forEach(function(a){a.addEventListener('click',function(){set(false)})});
    if(!U.burger.bound){U.burger.bound=true;
      document.addEventListener('click',function(e){var nv=U.$('nav.open');if(nv&&!nv.contains(e.target)){nv.classList.remove('open');var bb=nv.querySelector('.burger');if(bb)bb.setAttribute('aria-expanded','false')}});
      document.addEventListener('keydown',function(e){if(e.key==='Escape'){var nv=U.$('nav.open');if(nv){nv.classList.remove('open');var bb=nv.querySelector('.burger');if(bb){bb.setAttribute('aria-expanded','false');bb.focus()}}}});
      addEventListener('resize',function(){if(innerWidth>980){var nv=U.$('nav.open');if(nv)nv.classList.remove('open')}})}};
  /* Dropdown groups: hover opens on desktop, click or keyboard everywhere. */
  U.dd=function(n){
    var all=U.$$('.dd',n);
    function close(except){all.forEach(function(x){if(x!==except){x.classList.remove('open');var b=x.querySelector('.ddb');if(b)b.setAttribute('aria-expanded','false')}})}
    all.forEach(function(x){var b=x.querySelector('.ddb');
      b.onclick=function(e){e.stopPropagation();var open=!x.classList.contains('open');close(x);x.classList.toggle('open',open);b.setAttribute('aria-expanded',open?'true':'false')};
      x.addEventListener('keydown',function(e){if(e.key==='Escape'){close();b.focus()}})});
    U.$$('.ddm a',n).forEach(function(a){a.addEventListener('click',function(){close();n.classList.remove('open')})});
    if(!U.dd.bound){U.dd.bound=true;document.addEventListener('click',function(e){U.$$('.dd.open').forEach(function(x){if(!x.contains(e.target)){x.classList.remove('open');var b=x.querySelector('.ddb');if(b)b.setAttribute('aria-expanded','false')}})})}};
  U.nav=function(active){
    var n=U.$('#nav');if(!n)return;U.nav.active=active;
    n.innerHTML='<a class="logo" href="index.html">'+U.bolt+'Kareem.IT</a>'+
      '<div class="menu" id="menu">'+
      LINKS.map(function(l){
        if(l.g){var on=l.items.some(function(x){return x[0]===active});
          return'<div class="dd"><button type="button" class="ddb" aria-haspopup="true" aria-expanded="false"'+(on?' aria-current="true"':'')+'>'+l.g+'<i class="chev"></i></button><div class="ddm" role="menu">'+
            l.items.map(function(x){return'<a role="menuitem" href="'+x[0]+'"'+(x[0]===active?' aria-current="page"':'')+'>'+x[1]+'</a>'}).join('')+'</div></div>'}
        return'<a href="'+l[0]+'"'+(l[0]===active?' aria-current="page"':'')+'>'+l[1]+'</a>'}).join('')+
      '<div class="tools">'+(KT.remote?(KT.auth.isOwner()?'<button id="out" type="button" class="chip" aria-label="تسجيل الخروج">خروج</button>':'<span class="small" id="vm" title="الموقع للعرض فقط">وضع الزائر</span>'):'')+
      '<button id="motion" type="button" aria-label="تشغيل أو إيقاف الحركة" title="الحركة">✨</button><button id="theme" type="button" aria-label="الوضع الفاتح والداكن">🌓</button></div></div>'+
      '<button class="burger" type="button" aria-label="القائمة" aria-expanded="false" aria-controls="menu"><i></i><i></i><i></i></button>';
    U.burger(n);U.dd(n);
    U.$('#motion').onclick=function(){var m=KT.motion,quiet=m.off||m.rm;U.safe(function(){localStorage.setItem('pf_motion',quiet?'on':'off')});location.reload()};
    var o=U.$('#out');if(o)o.onclick=function(){KT.auth.logout().then(function(){U.toast('اتسجل الخروج')})};
    U.$('#theme').onclick=function(){var r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';U.safe(function(){localStorage.setItem('pf_theme2',r.dataset.theme)})}};
  if(KT.onChange)KT.onChange(function(){if(U.nav.active)U.nav(U.nav.active)});
  U.bar=function(){var b=U.$('#bar');if(!b)return;addEventListener('scroll',function(){var h=document.documentElement;b.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true})};
  U.burst=function(x,y){
    if(U.calm)return;var c=U.$('#burst');if(!c){c=document.createElement('canvas');c.id='burst';c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:55';document.body.append(c)}
    var g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
    var cs=getComputedStyle(document.documentElement),cols=['--accent','--accent-d','--ok','--warn'].map(function(n){return cs.getPropertyValue(n).trim()}),ps=Array.from({length:46},function(){var a=Math.random()*Math.PI*2,v=3+Math.random()*7;return{x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,r:3+Math.random()*4,c:cols[Math.random()*4|0],l:1}});
    (function f(){g.clearRect(0,0,c.width,c.height);var alive=0;ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.vx*=.99;p.l-=.016;if(p.l>0){alive++;g.globalAlpha=p.l;g.fillStyle=p.c;g.fillRect(p.x,p.y,p.r,p.r*1.6)}});if(alive)requestAnimationFrame(f);else g.clearRect(0,0,c.width,c.height)})()};
  U.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a};
})();
