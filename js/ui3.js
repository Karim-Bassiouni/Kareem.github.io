/* Page behaviour required by the design brief:
   AOS scroll entrances with stagger, sticky navbar states, active section link, Lucide icons instead of emoji,
   animated counters, page-eyebrows, arrow micro-interactions and View Transitions for tabs. */
(function(){
  var d=document,root=d.documentElement,KT=window.KT=window.KT||{};
  var M=KT.motion||{off:false,rm:false};
  var quiet=M.off||M.rm;
  function $(s,r){return(r||d).querySelector(s)}
  function $$(s,r){return Array.prototype.slice.call((r||d).querySelectorAll(s))}
  var rtl=(root.getAttribute('dir')||'rtl')==='rtl';

  /* ---------- eyebrow labels on inner pages ---------- */
  var EYE={'training.html':'خطة التدريب · Training plan','learn.html':'المنهج · Curriculum','quiz.html':'اختبارات · Quizzes','lab.html':'المعامل · Labs','helpdesk.html':'تمارين · Help Desk','tools.html':'أدوات · Tools','notes.html':'ملاحظات · Notes','admin.html':'لوحة التحكم · Dashboard'};
  function eyebrows(){
    var f=(location.pathname.split('/').pop()||'index.html'),h=$('.pagehead');
    if(h&&EYE[f]&&!$('.eyebrow',h)){var e=d.createElement('span');e.className='eyebrow';e.textContent=EYE[f];h.insertBefore(e,h.firstChild)}}

  /* ---------- Lucide icons in place of emoji ---------- */
  var MAP={'💻':'laptop','🖥':'monitor','🖨':'printer','📱':'smartphone','📡':'radio-tower','🌐':'globe','🛠':'wrench','🔧':'wrench','🔒':'lock','🔓':'lock-open','🔑':'key-round','💾':'save','💽':'hard-drive','🔌':'plug','📶':'wifi','☁':'cloud','🏢':'building-2','🏠':'house','🏭':'factory','📚':'book-open','📖':'book-open','🧠':'brain','🎧':'headphones','🧮':'calculator','📝':'file-pen','📄':'file-text','📋':'clipboard-list','📁':'folder','🗂':'folders','🗄':'database','📊':'bar-chart-3','📈':'trending-up','🎯':'target','🏆':'trophy','🥇':'medal','🎓':'graduation-cap','🚀':'rocket','💡':'lightbulb','⚡':'zap','🔥':'flame','✨':'sparkles','⭐':'star','🌟':'star','❤':'heart','💙':'heart','👍':'thumbs-up','👏':'hand-metal','🙏':'hand-heart','🎉':'party-popper','🎊':'party-popper','🔔':'bell','📢':'megaphone','💬':'message-circle','✉':'mail','📧':'mail','📞':'phone','🔍':'search','🔎':'search','⚙':'settings','🛡':'shield-check','🔐':'lock-keyhole','🧪':'flask-conical','🧰':'toolbox','🔋':'battery-full','🔦':'flashlight','📷':'camera','🎥':'video','📹':'video','🚪':'door-open','🚨':'siren','🧯':'flame-kindling','🌓':'sun-moon','🌙':'moon','☀':'sun','⏱':'timer','⏰':'alarm-clock','⌛':'hourglass','📅':'calendar-days','📌':'pin','📎':'paperclip','🗑':'trash-2','✅':'circle-check','✔':'check','✓':'check','❌':'circle-x','✗':'x','✕':'x','✖':'x','⚠':'triangle-alert','❓':'circle-help','❗':'circle-alert','ℹ':'info','➕':'plus','➖':'minus','🔄':'refresh-cw','🔁':'repeat','⬆':'arrow-up','⬇':'arrow-down','➡':'arrow-right','⬅':'arrow-left','▶':'play','⏸':'pause','🟢':'circle','🔴':'circle','🟡':'circle','🔵':'circle','🔗':'link','🧩':'puzzle','🧱':'brick-wall','🔥':'flame','📦':'package','🛒':'shopping-cart','💰':'wallet','🧑':'user','👨':'user','👩':'user','👤':'user','👥':'users','🤝':'handshake','🎮':'gamepad-2','🎵':'music','🎶':'music','😄':'smile','😂':'laugh','🤣':'laugh','😆':'laugh','😎':'smile','🥹':'smile','😋':'smile','🥱':'meh','🙈':'eye-off','☕':'coffee','🍳':'egg-fried','🍞':'sandwich','🥙':'sandwich','🧆':'cookie','🍫':'cookie','🌱':'sprout','🏁':'flag','🚧':'construction','🗺':'map','📍':'map-pin','🔭':'telescope','🕹':'joystick','⌨':'keyboard','🖱':'mouse','🧭':'compass','🪪':'id-card','📜':'scroll-text','🏅':'award','💼':'briefcase','🧾':'receipt','🪛':'screwdriver','🛜':'wifi','📺':'tv','🎬':'clapperboard','🖼':'image','🧬':'dna','🔬':'microscope'};
  var EMO=/(?:\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*|[\u2713\u2717\u2715\u2716\u27A1\u2B05\u2B06\u2B07])/gu;
  function key(s){return s.replace(/\uFE0F/g,'').split('\u200D')[0]}
  function nm(s){return MAP[key(s)]||'sparkles'}
  var SKIPT={SCRIPT:1,STYLE:1,TEXTAREA:1,INPUT:1,OPTION:1,SELECT:1,CODE:1,PRE:1,TITLE:1,NOSCRIPT:1};
  function iconNode(name,svgSize){var i=d.createElement('i');i.setAttribute('data-lucide',name);i.className='ic'+(/^arrow-/.test(name)?' ic-arrow':'');return i}
  function iconize(scope){
    if(!window.lucide||!scope)return;
    var did=false,w=d.createTreeWalker(scope.nodeType===1?scope:d.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentNode;if(!p||SKIPT[p.nodeName]||(p.closest&&p.closest('#paper,.paper,[data-noicon]')))return NodeFilter.FILTER_REJECT;
      EMO.lastIndex=0;return EMO.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}}),list=[];
    while(w.nextNode())list.push(w.currentNode);
    list.forEach(function(n){
      var p=n.parentNode,txt=n.nodeValue;
      if(p.namespaceURI==='http://www.w3.org/2000/svg'&&p.nodeName.toLowerCase()==='text'){
        /* emoji inside an SVG label: put a nested Lucide svg where the glyph was */
        var m=txt.match(EMO);if(!m)return;var fs=parseFloat(p.getAttribute('font-size')||getComputedStyle(p).fontSize)||24,x=parseFloat(p.getAttribute('x')||0),y=parseFloat(p.getAttribute('y')||0);
        var holder=d.createElement('i');holder.setAttribute('data-lucide',nm(m[0]));holder.style.cssText='display:none';
        var tmp=d.createElement('div');tmp.appendChild(holder);d.body.appendChild(tmp);lucide.createIcons({nameAttr:'data-lucide'});
        var s=tmp.querySelector('svg');tmp.remove();if(!s)return;
        s.setAttribute('x',x-fs*.6);s.setAttribute('y',y-fs*.95);s.setAttribute('width',fs*1.2);s.setAttribute('height',fs*1.2);s.removeAttribute('class');s.style.cssText='color:var(--accent);stroke:currentColor';
        p.parentNode.insertBefore(s,p);
        var rest=txt.replace(EMO,'').trim();if(rest)n.nodeValue=rest;else p.remove();did=true;return}
      var frag=d.createDocumentFragment(),last=0,mm;EMO.lastIndex=0;
      while((mm=EMO.exec(txt))){frag.appendChild(d.createTextNode(txt.slice(last,mm.index)));frag.appendChild(iconNode(nm(mm[0])));last=mm.index+mm[0].length}
      frag.appendChild(d.createTextNode(txt.slice(last)));p.replaceChild(frag,n);did=true});
    if(did)lucide.createIcons({nameAttr:'data-lucide'})}

  /* arrow inside primary buttons that move forward on hover */
  function arrows(){
    $$('.btn.main,.btn.spark').forEach(function(b){if(b.dataset.arw||!b.textContent.trim()||b.querySelector('.ic,svg'))return;b.dataset.arw=1;
      var i=iconNode(rtl?'arrow-left':'arrow-right');i.classList.add('ic-arrow');b.appendChild(i)});
    if(window.lucide)lucide.createIcons({nameAttr:'data-lucide'})}

  /* ---------- AOS: fade-up per section, staggered cards ---------- */
  var aos=false;
  function aosify(){
    if(!aos)return;
    $$('.wrap>.fr1').forEach(function(el,i){if(el.dataset.aos||i===0&&el.matches('.hero,.pagehead'))return;el.setAttribute('data-aos','fade-up')});
    $$('.cards,.proj,.list,.live,.grid-auto,.facts,.sel,.ach,.badges,.timeline,.tracks,.tg,.units').forEach(function(g){
      var kids=[].filter.call(g.children,function(c){return c.nodeType===1&&!c.dataset.aos});
      kids.forEach(function(c,i){c.setAttribute('data-aos','fade-up');c.setAttribute('data-aos-delay',String(Math.min(i%6,5)*120))})});
    $$('.fr2.fr').forEach(function(c){if(c.dataset.aos||c.closest('[data-aos]')&&false)return;
      var p=c.parentElement,i=[].indexOf.call(p.children,c);c.setAttribute('data-aos','fade-up');c.setAttribute('data-aos-delay',String(Math.min(i,5)*100+100))});
    try{AOS.refreshHard()}catch(e){}}
  function initAos(){
    if(!window.AOS)return;
    try{AOS.init({duration:quiet?350:700,easing:'ease-out-cubic',once:true,offset:48,disable:M.off});aos=true;root.classList.add('aos-on')}catch(e){aos=false}}

  /* ---------- navbar: shrink + border + shadow after scrolling ---------- */
  function navScroll(){
    var n=$('nav');if(!n)return;var t=false;
    function f(){var s=(window.scrollY||root.scrollTop)>12;if(s!==t){t=s;n.classList.toggle('scrolled',s)}}
    addEventListener('scroll',f,{passive:true});f()}

  /* ---------- active link by section (home page) ---------- */
  function activeSection(){
    var secs=$$('main section[id],.wrap>section[id],footer#contact'),links=$$('nav .menu a[href^="#"]');
    if(!secs.length||!links.length||!('IntersectionObserver' in window))return;
    var cur=null;
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)cur=e.target.id});
      links.forEach(function(a){var on=a.getAttribute('href')==='#'+cur;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');
        var dd=a.closest('.dd');if(dd){var b=$('.ddb',dd);if(b)b.classList.toggle('on',links.some(function(x){return dd.contains(x)&&x.classList.contains('on')}))}})},{rootMargin:'-35% 0px -55% 0px'});
    secs.forEach(function(s){io.observe(s)})}

  /* ---------- counters ---------- */
  function count(el){
    if(el._c)return;var t=el.textContent.trim(),m=t.match(/^(\D*)(\d+(?:[.,]\d+)?)(\D*)$/);if(!m)return;
    var to=parseFloat(m[2].replace(',','.')),dec=(m[2].split(/[.,]/)[1]||'').length;if(!to||quiet){return}
    el._c=1;var t0=null,dur=1100;
    (function step(ts){if(t0==null)t0=ts;var p=Math.min(1,(ts-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=m[1]+(to*e).toFixed(dec)+m[3];if(p<1)requestAnimationFrame(step);else setTimeout(function(){el._c=0;el._done=t},50)})(performance.now())}
  function counters(){
    if(!('IntersectionObserver' in window))return;
    var els=$$('.lv b,.achbar b,[data-counter]');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target._vis=1;count(e.target);}else e.target._vis=0})},{threshold:.4});
    els.forEach(function(el){if(el._o)return;el._o=1;io.observe(el);
      new MutationObserver(function(){if(el._c||!el._vis)return;if(el._done===el.textContent.trim())return;count(el)}).observe(el,{childList:true,characterData:true,subtree:true})})}

  /* ---------- View Transitions for tabs and in-page navigation ---------- */
  var KTU=KT.ui||(KT.ui={});
  KTU.vt=function(fn){if(document.startViewTransition&&!quiet){try{document.startViewTransition(fn);return}catch(e){}}fn()};
  function tabs(){
    d.addEventListener('click',function(e){
      var t=e.target.closest&&e.target.closest('.tabs .chip,.chip[role=tab],[role=tab],.tab');if(!t||t._vt)return;
      if(!document.startViewTransition||quiet)return;
      /* re-fire the same click inside a transition so the swap cross-fades */
      e.stopImmediatePropagation();e.preventDefault();t._vt=1;
      document.startViewTransition(function(){t.click()}).finished.finally(function(){t._vt=0});
    },true)}

  /* ---------- skills marquee (home page) ---------- */
  function marquee(){
    var host=$('#marqueeHost');if(!host||host.dataset.done)return;host.dataset.done=1;
    var items=[['monitor','Windows 10/11'],['server','Windows Server'],['network','Active Directory'],['globe','DNS & DHCP'],['router','Cisco CCNA'],['shield-check','Group Policy'],['hard-drive','Hardware'],['printer','Printers'],['terminal','PowerShell'],['wifi','Wi-Fi & LAN'],['lock','Security basics'],['layers','Virtualization']];
    function row(){return items.map(function(x){return'<span><i data-lucide="'+x[0]+'" class="ic"></i>'+x[1]+'</span>'}).join('')}
    host.innerHTML='<div class="track-m">'+row()+row()+'</div>';
    host.setAttribute('aria-label','Skills and tools');
    if(window.lucide)lucide.createIcons({nameAttr:'data-lucide'})}

  /* ---------- boot ---------- */
  var obs=null,pend=null;
  function watch(){
    if(!window.lucide||!('MutationObserver' in window))return;
    var queue=[];
    obs=new MutationObserver(function(ms){ms.forEach(function(m){
      if(m.type==='childList')[].forEach.call(m.addedNodes,function(n){if(n.nodeType===1||n.nodeType===3)queue.push(n.nodeType===3?n.parentNode:n)});
      else if(m.target&&m.target.parentNode)queue.push(m.target.parentNode)});
      if(pend)return;pend=setTimeout(function(){pend=null;var q=queue.splice(0);var seen=[];q.forEach(function(n){if(n&&n.isConnected&&seen.indexOf(n)<0){seen.push(n);iconize(n)}});arrows();aosify();counters()},90)});
    obs.observe(d.body,{childList:true,subtree:true,characterData:true})}
  function boot(){
    eyebrows();initAos();navScroll();activeSection();marquee();tabs();
    iconize(d.body);arrows();aosify();counters();watch();
    setTimeout(function(){iconize(d.body);arrows();aosify();counters();eyebrows()},900);
    setTimeout(function(){iconize(d.body);aosify()},2500)}
  /* libraries load with defer-like order: wait for window load for CDN scripts, but start the safe parts right away */
  if(d.readyState==='complete')boot();else addEventListener('load',boot);
})();
