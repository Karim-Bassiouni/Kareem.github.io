/* Frames every block of content, lights the electric border only while it is on screen,
   follows the pointer with a soft spotlight, and plays the scroll entrances. */
(function(){
  var d=document,root=d.documentElement;
  try{if(localStorage.getItem('pf_motion')==='off')root.classList.add('nomotion')}catch(e){}
  var sd=window.CSS&&CSS.supports&&CSS.supports('animation-timeline: view()');
  if(!sd)root.classList.add('sdf');
  var SEC='.panel,.sc,.m,.wk,.q,.step,.it,.note,.result,.ticket,.goal,.card,.live,.pagehead';
  var SKIP={NAV:1,SVG:1,svg:1,SCRIPT:1,STYLE:1,CANVAS:1};
  var io=null,ring=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('rvin');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'});
    ring=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting)})},{rootMargin:'80px'})}
  function empty(el){return !el.children.length&&!(el.textContent||'').trim()}
  function mk(el,lvl,i){
    if(el.dataset.fr)return;el.dataset.fr=1;el.classList.add('fr','fr'+lvl,'rv');
    if(lvl===2){el.style.setProperty('--sx',(i%2?-1:1)*38+'px')}
    el.classList.remove('reveal');
    if(lvl===1&&ring)ring.observe(el);
    if(!sd&&io)io.observe(el);else if(!sd)el.classList.add('rvin')}
  function scan(){
    var w=d.querySelector('.wrap');if(!w)return;
    [].forEach.call(w.children,function(c,i){
      if(SKIP[c.tagName]||c.classList.contains('paper')||c.id==='paper'||c.classList.contains('bar')&&d.getElementById('paper'))return;
      if(c.id==='burst'||empty(c))return;
      mk(c,1,i)});
    [].forEach.call(w.querySelectorAll(SEC),function(el,i){
      if(el.dataset.fr||el.closest('#paper'))return;
      if(el.parentElement&&el.parentElement.closest('.fr'))mk(el,2,i);
      else mk(el,1,i)})}
  var t=0;function later(){clearTimeout(t);t=setTimeout(scan,120)}
  function boot(){
    scan();setTimeout(scan,700);setTimeout(scan,2200);
    var w=d.querySelector('.wrap');if(w&&'MutationObserver' in window)new MutationObserver(later).observe(w,{childList:true,subtree:true});
    var raf=0,ex,ey,target=null;
    d.addEventListener('pointermove',function(e){ex=e.clientX;ey=e.clientY;if(raf)return;raf=requestAnimationFrame(function(){raf=0;
      var f=e.target.closest&&e.target.closest('.fr');if(!f)return;var r=f.getBoundingClientRect();f.style.setProperty('--mx',(ex-r.left)+'px');f.style.setProperty('--my',(ey-r.top)+'px')})},{passive:true})}
  if(d.readyState==='loading')addEventListener('DOMContentLoaded',boot);else boot();
})();
;(function(){
  if(document.documentElement.classList.contains('nomotion'))return;
  document.addEventListener('pointerdown',function(e){
    var t=e.target.closest&&e.target.closest('button,.btn,.chip,.tab,.ddb,.menu>a,[role=button]');
    if(!t||t.classList.contains('nopress')||t.closest('.kwa'))return;
    var r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2.2,d=document.createElement('span');
    d.className='rpl';d.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left-s/2)+'px;top:'+(e.clientY-r.top-s/2)+'px';
    t.appendChild(d);setTimeout(function(){d.remove()},650);
  },{passive:true});
})();
