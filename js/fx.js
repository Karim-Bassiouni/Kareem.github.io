/* Shared motion: reveal on scroll, card tilt, count-up numbers, and a motion on/off switch. */
(function(){
  var KT=window.KT=window.KT||{},fx=KT.fx={};
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  try{if(localStorage.getItem('pf_motion')==='off')calm=true}catch(e){}
  fx.calm=calm;
  fx.count=function(el,to,suffix){suffix=suffix||'';if(!el)return;if(calm||!('requestAnimationFrame' in window)){el.textContent=to+suffix;return}
    var from=+el.dataset.v||0,t0=performance.now(),dur=700;el.dataset.v=to;(function f(t){var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=Math.round(from+(to-from)*e)+suffix;if(k<1)requestAnimationFrame(f)})(t0)};
  if(calm){document.documentElement.classList.add('nomotion');return}
  var SEL='.panel,.pagehead,.step,.q,.sc,.m,.wk,.goal,.ticket,.it,.note,.result';
  var io='IntersectionObserver' in window?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -6% 0px'}):null;
  function arm(root){if(!io)return;(root.querySelectorAll?root.querySelectorAll(SEL):[]).forEach(function(n){if(n.dataset.fx)return;n.dataset.fx=1;n.classList.add('reveal');io.observe(n)})}
  function go(){arm(document);new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType===1){if(n.matches&&n.matches(SEL)){arm({querySelectorAll:function(){return[n]}})}arm(n)}})})}).observe(document.body,{childList:true,subtree:true})}
  /* tilt */
  if(matchMedia('(pointer:fine)').matches){
    document.addEventListener('pointermove',function(e){var c=e.target.closest&&e.target.closest('.sc,.m,.wk,.it,.q,.panel');
      if(fx.t&&fx.t!==c){fx.t.style.transform='';fx.t.style.transition='';fx.t=null}
      if(!c||c.matches('.panel')&&c.querySelector('form,textarea,input'))return;var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      c.style.transition='transform .12s';c.style.transform='perspective(700px) rotateX('+(-y*4)+'deg) rotateY('+(x*5)+'deg)';fx.t=c});
    document.addEventListener('pointerleave',function(){if(fx.t){fx.t.style.transform='';fx.t=null}},true)}
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',go);else go();
})();
