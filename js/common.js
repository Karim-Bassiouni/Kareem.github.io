/* Shared helpers for the inner pages. */
(function(){
  var KT=window.KT=window.KT||{},U=KT.ui={};
  document.documentElement.classList.add('js');
  U.$=function(s,r){return(r||document).querySelector(s)};
  U.$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  U.esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  U.calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  U.safe=function(f){try{return f()}catch(e){return null}};
  var th=U.safe(function(){return localStorage.getItem('pf_theme')});if(th)document.documentElement.dataset.theme=th;
  U.toast=function(m){var t=U.$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.append(t)}
    t.textContent=m;t.classList.add('show');clearTimeout(U.toast.h);U.toast.h=setTimeout(function(){t.classList.remove('show')},3200)};
  var LINKS=[['index.html','البورتفوليو'],['training.html','خطة التدريب'],['quiz.html','كويزات'],['helpdesk.html','تمارين Help Desk'],['tools.html','أدوات'],['lab.html','لاب Cisco'],['world.html','عالمي'],['notes.html','ملاحظات'],['cv.html','CV'],['admin.html','لوحتي']];
  U.nav=function(active){
    var n=U.$('#nav');if(!n)return;U.nav.active=active;
    n.innerHTML='<a class="logo" href="index.html" style="text-decoration:none;color:inherit"><i></i>Kareem.IT</a>'+
      LINKS.map(function(l){return'<a href="'+l[0]+'"'+(l[0]===active?' style="color:var(--ink);font-weight:600" aria-current="page"':'')+'>'+l[1]+'</a>'}).join('')+
      (KT.remote?(KT.auth.isOwner()?'<button id="out" type="button" class="chip" aria-label="تسجيل الخروج">خروج</button>':'<span class="small" id="vm" title="الموقع للعرض فقط">وضع الزائر</span>'):'')+
      '<button id="motion" type="button" aria-label="تشغيل أو إيقاف الحركة" title="الحركة">✨</button><button id="theme" type="button" aria-label="الوضع الفاتح والداكن">🌓</button>';
    U.$('#motion').onclick=function(){var off=U.safe(function(){return localStorage.getItem('pf_motion')==='off'});U.safe(function(){localStorage.setItem('pf_motion',off?'on':'off')});location.reload()};
    var o=U.$('#out');if(o)o.onclick=function(){KT.auth.logout().then(function(){U.toast('اتسجل الخروج')})};
    U.$('#theme').onclick=function(){var r=document.documentElement;r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';U.safe(function(){localStorage.setItem('pf_theme',r.dataset.theme)})}};
  if(KT.onChange)KT.onChange(function(){if(U.nav.active)U.nav(U.nav.active)});
  U.bar=function(){var b=U.$('#bar');if(!b)return;addEventListener('scroll',function(){var h=document.documentElement;b.style.width=(h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)*100)+'%'},{passive:true})};
  U.burst=function(x,y){
    if(U.calm)return;var c=U.$('#burst');if(!c){c=document.createElement('canvas');c.id='burst';c.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:55';document.body.append(c)}
    var g=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;
    var cols=['#31d6c8','#ffc845','#ff6f61','#ffffff'],ps=Array.from({length:46},function(){var a=Math.random()*Math.PI*2,v=3+Math.random()*7;return{x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-4,r:3+Math.random()*4,c:cols[Math.random()*4|0],l:1}});
    (function f(){g.clearRect(0,0,c.width,c.height);var alive=0;ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.vx*=.99;p.l-=.016;if(p.l>0){alive++;g.globalAlpha=p.l;g.fillStyle=p.c;g.fillRect(p.x,p.y,p.r,p.r*1.6)}});if(alive)requestAnimationFrame(f);else g.clearRect(0,0,c.width,c.height)})()};
  U.shuffle=function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.random()*(i+1)|0,t=a[i];a[i]=a[j];a[j]=t}return a};
})();
