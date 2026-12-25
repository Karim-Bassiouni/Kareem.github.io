/* Learning library engine: tracks -> units -> lessons. Each lesson = detailed explanation first,
   then a stepped animated example (scene), then a quiz. Lesson content lives in js/learn-*.js files. */
(function(){
  var KT=window.KT=window.KT||{},L=KT.learn={tracks:[],lessons:{}};
  var COL={pri:'var(--accent)',warn:'var(--warn)',ret:'var(--accent-d)',bad:'var(--bad)',ok:'var(--ok)',sky:'var(--accent)'};
  function $(s,r){return(r||document).querySelector(s)}
  function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function tr(o,lang){return o==null?'':(typeof o==='string'?o:(o[lang]||o.ar||o.en||''))}
  L.addTrack=function(t){var ex=L.tracks.filter(function(x){return x.id===t.id})[0];if(ex){for(var k in t)ex[k]=t[k]}else L.tracks.push(t);
    (t.units||[]).forEach(function(u){u.lessons.forEach(function(l){l.track=t.id;l.unit=u.id;L.lessons[t.id+'--'+l.id]=l})})};

  /* ---------- scenes ---------- */
  var S={};
  L.B=function(a,e){return{ar:a,en:e}};
  L.Q=function(q,o,a,e){return{q:L.B(q[0],q[1]),o:o.map(function(x){return L.B(x[0],x[1])}),a:a,e:L.B(e[0],e[1])}};
  L.T=function(n,a,e){return[n,L.B(a,e)]};
  /* flow: devices and packets travelling between them */
  S.flow=function(box,cfg,api){
    var W=cfg.w||640,H=cfg.h||330,N={},svgNS='http://www.w3.org/2000/svg';
    box.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="diagram"><g class="lk"></g><g class="nd"></g><g class="pk"></g><g class="nt"></g></svg>'+(cfg.table?'<div class="tbl"><h4></h4><table><thead><tr></tr></thead><tbody></tbody></table><p class="empty"></p></div>':'');
    var svg=$('svg',box),lk=$('.lk',svg),nd=$('.nd',svg),pk=$('.pk',svg),nt=$('.nt',svg);
    function mk(tag,at,txt,p){var e=document.createElementNS(svgNS,tag);for(var k in at)e.setAttribute(k,at[k]);if(txt!=null)e.textContent=txt;(p||svg).appendChild(e);return e}
    (cfg.links||[]).forEach(function(l){var a=cfg.nodes.filter(function(n){return n.id===l[0]})[0],b=cfg.nodes.filter(function(n){return n.id===l[1]})[0];mk('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,stroke:'var(--line)','stroke-width':4,'stroke-linecap':'round'},null,lk)});
    cfg.nodes.forEach(function(n){var g=mk('g',{},null,nd),w=n.w||104,h=n.h||52,main=/switch|router|fw/.test(n.kind||'');
      var r=mk('rect',{x:n.x-w/2,y:n.y-h/2,width:w,height:h,rx:12,fill:'var(--bg2)',stroke:main?'var(--cyan)':'var(--line)','stroke-width':3},null,g);
      mk('text',{x:n.x,y:n.y-(n.sub?3:-5),'text-anchor':'middle','class':'nl'},(n.icon?n.icon+' ':'')+n.label,g);
      var sub=n.sub?mk('text',{x:n.x,y:n.y+14,'text-anchor':'middle','class':'ns'},n.sub,g):null;
      N[n.id]={n:n,r:r,sub:sub,g:g}});
    var T=cfg.table,tb=T?$('tbody',box):null;
    function tableText(){if(!T)return;$('h4',box).textContent=tr(T.title,api.lang());$('thead tr',box).innerHTML=T.cols.map(function(c){return'<th>'+esc(c)+'</th>'}).join('');$('.empty',box).textContent=tr(T.empty,api.lang());$('.empty',box).style.display=tb.children.length?'none':'block'}
    var anims=[];
    function fly(path,col,label){return new Promise(function(res){var pts=path.split('>').map(function(id){return[N[id].n.x,N[id].n.y]});
      var c=mk('circle',{r:10,fill:col,'class':'dot',cx:0,cy:0},null,pk);c.style.color=col;var t=label?mk('text',{'class':'pl','text-anchor':'middle',fill:'var(--ink)'},label,pk):null,i=0;
      (function seg(){if(i>=pts.length-1){c.remove();if(t)t.remove();res();return}
        var a=pts[i],b=pts[i+1],d=Math.max(450,Math.hypot(a[0]-b[0],a[1]-b[1])*3.2*api.speed());i++;
        var an=c.animate([{transform:'translate('+a[0]+'px,'+a[1]+'px)'},{transform:'translate('+b[0]+'px,'+b[1]+'px)'}],{duration:d,easing:'ease-in-out',fill:'forwards'});anims.push(an);
        if(t){t.animate([{transform:'translate('+a[0]+'px,'+(a[1]-16)+'px)'},{transform:'translate('+b[0]+'px,'+(b[1]-16)+'px)'}],{duration:d,easing:'ease-in-out',fill:'forwards'})}
        an.onfinish=seg})()})}
    function mark(id,kind,ms){var r=N[id].r,old=r.getAttribute('stroke'),c=COL[kind]||kind;r.setAttribute('stroke',c);r.setAttribute('stroke-width',5);setTimeout(function(){r.setAttribute('stroke',/switch|router|fw/.test(N[id].n.kind||'')?'var(--cyan)':'var(--line)');r.setAttribute('stroke-width',3)},ms||1300)}
    function note(id,txt,col,ms){var n=N[id].n,g=mk('g',{},null,nt),w=Math.max(70,txt.length*7.2+16),y=n.y+(n.noteBelow===false?-(n.h||52)/2-26:(n.h||52)/2+8);
      mk('rect',{x:n.x-w/2,y:y,width:w,height:22,rx:11,fill:col||COL.pri},null,g);mk('text',{x:n.x,y:y+15,'text-anchor':'middle','class':'nn'},txt,g);setTimeout(function(){g.remove()},ms||2200)}
    function run(act){var a=act[0];
      if(a==='fly')return Promise.all(act[1].split(',').map(function(p){return fly(p,COL[act[2]]||act[2]||COL.pri,act[3])}));
      if(a==='row'){var tr_=document.createElement('tr');tr_.className='new';tr_.innerHTML=act[1].map(function(c){return'<td>'+esc(c)+'</td>'}).join('');tb.appendChild(tr_);tableText();return Promise.resolve()}
      if(a==='mark'){mark(act[1],act[2],act[3]);return Promise.resolve()}
      if(a==='note'){note(act[1],tr(act[2],api.lang()),COL[act[3]]||act[3]);return Promise.resolve()}
      if(a==='sub'){if(N[act[1]].sub)N[act[1]].sub.textContent=act[2];return Promise.resolve()}
      if(a==='wait')return new Promise(function(r){setTimeout(r,act[1])});
      return Promise.resolve()}
    var inst={
      count:cfg.steps.length,
      cap:function(i,lang){return tr(cfg.steps[i],lang)},
      go:function(i){var acts=cfg.steps[i].act||[],p=Promise.resolve();acts.forEach(function(a){p=p.then(function(){return run(a)})});return p},
      reset:function(){anims.forEach(function(a){try{a.cancel()}catch(e){}});anims=[];pk.innerHTML='';nt.innerHTML='';if(tb)tb.innerHTML='';cfg.nodes.forEach(function(n){if(n.sub&&N[n.id].sub)N[n.id].sub.textContent=n.sub});tableText()},
      lang:tableText};
    tableText();return inst};

  /* bits: IPv4 address, mask, network and broadcast shown bit by bit (live calculator) */
  S.bits=function(box,cfg,api){
    var ip=cfg.ip||'192.168.1.130',pre=cfg.prefix||26,shown=0;
    box.innerHTML='<div class="bits"><div class="bctl"><label>IP <input id="bip" class="f" value="'+esc(ip)+'" inputmode="decimal" dir="ltr" autocomplete="off"></label><label><span id="bpl"></span> <b id="bpv" dir="ltr"></b><input id="bpr" type="range" min="8" max="30" value="'+pre+'"></label></div><div id="brows"></div><div id="bsum"></div></div>';
    function parse(s){var p=String(s).trim().split('.');if(p.length!==4)return null;var o=p.map(Number);if(o.some(function(x){return!(x>=0&&x<=255)||isNaN(x)}))return null;return o}
    function bin(n){return('00000000'+n.toString(2)).slice(-8)}
    function maskOf(p){var m=[0,0,0,0];for(var i=0;i<p;i++)m[i>>3]|=128>>(i&7);return m}
    function cells(o,p,cls){return o.map(function(n,oi){return'<span class="oct">'+bin(n).split('').map(function(b,bi){var net=(oi*8+bi)<p;return'<i class="'+(cls?cls(net):(net?'n':'h'))+'">'+b+'</i>'}).join('')+'<em>'+n+'</em></span>'}).join('<b class="dot">.</b>')}
    var ROWS=[];
    function draw(){var o=parse($('#bip',box).value)||parse(ip)||[192,168,1,130],p=+$('#bpr',box).value,m=maskOf(p),net=o.map(function(x,i){return x&m[i]}),bc=o.map(function(x,i){return x|(255-m[i])&255}),
      f=net.slice();f[3]+=1;var l=bc.slice();l[3]-=1;var hostBits=32-p,hosts=Math.pow(2,hostBits)-2;var lang=api.lang(),t=cfg.t[lang];
      $('#bpl',box).textContent='/';$('#bpv',box).textContent=p+'  ('+m.join('.')+')';
      ROWS=[
        {k:t.ip,h:cells(o,p),n:t.ipN},
        {k:t.mask,h:cells(m,p,function(n){return n?'n':'h'}),n:t.maskN},
        {k:t.net,h:cells(net,p),n:t.netN},
        {k:t.bc,h:cells(bc,p),n:t.bcN},
        {k:t.range,h:'<span class="rng" dir="ltr">'+f.join('.')+' → '+l.join('.')+'</span>',n:t.rangeN},
        {k:t.cnt,h:'<span class="rng" dir="ltr">2<sup>'+hostBits+'</sup> − 2 = <b>'+(hostBits>=2?hosts:0)+'</b></span>',n:t.cntN}];
      $('#brows',box).innerHTML=ROWS.map(function(r,i){return'<div class="brow'+(i<shown?' on':'')+'"><div class="bk">'+r.k+'</div><div class="bv">'+r.h+'</div></div>'}).join('');
      $('#bsum',box).innerHTML='<span class="lgn"><i class="n">1</i> '+t.lgN+'</span><span class="lgn"><i class="h">0</i> '+t.lgH+'</span>'}
    $('#bip',box).addEventListener('input',draw);$('#bpr',box).addEventListener('input',draw);
    return{count:cfg.t.ar.steps.length,cap:function(i,lang){return cfg.t[lang].steps[i]},
      go:function(i){shown=i+1;draw();return Promise.resolve()},reset:function(){shown=0;$('#bip',box).value=ip;$('#bpr',box).value=pre;draw()},lang:draw,free:true}};

  /* layers: encapsulation and decapsulation */
  S.layers=function(box,cfg,api){
    var chips=[['eth','Ethernet','hdr'],['ip','IP','hdr'],['tcp','TCP','hdr'],['data','DATA','data'],['fcs','FCS','hdr']];
    box.innerHTML='<div class="lay"><div class="stk" id="sS"></div><div class="mid"><div class="pdu" id="pdu"></div><div class="strip" id="strip">'+chips.map(function(c){return'<span class="chip '+c[2]+' c-'+c[0]+'" data-c="'+c[0]+'">'+c[1]+'</span>'}).join('')+'<span class="bitsv">0101 1100 1010…</span></div><div class="lwire"></div></div><div class="stk" id="sR"></div></div>';
    var names={ar:['التطبيق (Application)','النقل (Transport)','الشبكة (Internet)','الربط (Link)','الفيزيائي (Physical)'],en:['Application','Transport','Internet','Link','Physical']};
    function stacks(lang){['sS','sR'].forEach(function(id){$('#'+id,box).innerHTML='<h4>'+(id==='sS'?(lang==='ar'?'المُرسِل':'Sender'):(lang==='ar'?'المُستقبِل':'Receiver'))+'</h4>'+names[lang].map(function(n,i){return'<div class="ly" data-i="'+i+'">'+n+'</div>'}).join('')})}
    function set(st){$$('.chip',box).forEach(function(c){c.classList.toggle('on',st.show.indexOf(c.dataset.c)>-1)});$('.bitsv',box).classList.toggle('on',!!st.bits);
      $$('.ly',box).forEach(function(l){l.classList.remove('act')});if(st.side){var q=$('#'+(st.side==='s'?'sS':'sR')+' .ly[data-i="'+st.layer+'"]',box);if(q)q.classList.add('act')}
      $('#pdu',box).textContent=st.pdu[api.lang()]}
    var steps=cfg.steps,cur=-1;
    stacks(api.lang());
    return{count:steps.length,cap:function(i,lang){return tr(steps[i],lang)},go:function(i){cur=i;set(steps[i]);return new Promise(function(r){setTimeout(r,650)})},
      reset:function(){cur=-1;set({show:[],pdu:{ar:'—',en:'—'}})},lang:function(){stacks(api.lang());if(cur>=0)set(steps[cur])}}};

  /* seq: a set of cards (stages, modes, parts) that light up step by step */
  S.seq=function(box,cfg,api){
    box.innerHTML='<div class="seq">'+cfg.items.map(function(it,i){return'<div class="sq" data-i="'+i+'"><span class="si">'+it.i+'</span><div><b></b><small></small></div></div>'}).join('')+'</div>';
    function txt(l){$$('.sq',box).forEach(function(e,i){var it=cfg.items[i];$('b',e).textContent=tr(it.t,l);$('small',e).textContent=tr(it.d,l)})}
    function set(st){$$('.sq',box).forEach(function(e,k){var on=(st.on||[]).indexOf(k)>-1;e.className='sq'+(on?' on':'')+((st.bad||[]).indexOf(k)>-1?' bad':'')+((st.ok||[]).indexOf(k)>-1?' ok':'')})}
    txt(api.lang());var cur=-1;
    return{count:cfg.steps.length,cap:function(i,l){return tr(cfg.steps[i],l)},go:function(i){cur=i;set(cfg.steps[i]);return new Promise(function(r){setTimeout(r,500)})},reset:function(){cur=-1;set({})},lang:function(){txt(api.lang())}}};

  /* ---------- page ---------- */
  var lang='ar',curTrack=null,inst=null,playing=false,idx=0,busy=false;
  try{lang=localStorage.getItem('pf_lang')||'ar'}catch(e){}
  var UI={
    ar:{back:'المنهج',tracks:'المنهج الكامل',tracksD:'كل تراك فيه شرح مفصّل بالترتيب، وبعده مثال بأنيميشن تفهم منه بنفسك، وبعده اختبار. المصدر الأصلي لكل تراك متحط فوق عشان تذاكر منه برضه.',
      seeIn:'مشروح ضمن درس',src:'المصدر اللي بنمشي على ترتيبه',why:'ليه المصدر ده؟',open:'افتح المصدر',lessons:'درس',soon:'قريباً',done:'خلصت',of:'من',start:'ابدأ',contents:'في الدرس ده',
      idea:'الفكرة في جملة',explain:'الشرح بالتفصيل',terms:'المصطلحات والأسماء',term:'المصطلح',meaning:'معناه',demo:'جرّب بنفسك',demoD:'دوس «الخطوة الجاية» وشوف اللي اتشرح فوق بيحصل قدامك.',
      mistakes:'أخطاء بتتكرر وملاحظات للامتحان',cmds:'أوامر ولاب',quiz:'اختبر نفسك',next:'الخطوة الجاية ▶',play:'شغّل الكل',reset:'من الأول',start0:'ابدأ بالخطوة الجاية',
      source:'ذاكر نفس الدرس من المصدر',markDone:'خلصت الدرس ✓',markUndo:'اتسجّل خلصان ✓ (دوس للإلغاء)',prev:'الدرس اللي قبله',nextL:'الدرس اللي بعده',copy:'نسخ',copied:'اتنسخ',
      ok:'صح! ',no:'لأ. ',score:'نتيجتك',step:'خطوة',tip:'شرح مختصر',
      saveFail:'التسجيل بيشتغل لما تكون مسجّل دخول كصاحب الموقع.',doneT:'اتسجّل في إنجازاتك'},
    en:{back:'Library',tracks:'Full curriculum',tracksD:'Every track has a detailed explanation in order, then an animated example you can learn from yourself, then a quiz. The original source of each track is linked at the top so you can study from it too.',
      seeIn:'covered in the lesson',src:'The source we follow in order',why:'Why this source?',open:'Open source',lessons:'lessons',soon:'Soon',done:'done',of:'of',start:'Start',contents:'In this lesson',
      idea:'The idea in one sentence',explain:'Detailed explanation',terms:'Terms and names',term:'Term',meaning:'Meaning',demo:'Try it yourself',demoD:'Press "Next step" and watch what was explained above happen in front of you.',
      mistakes:'Common mistakes and exam notes',cmds:'Commands and lab',quiz:'Check yourself',next:'Next step ▶',play:'Play all',reset:'Restart',start0:'Start with the next step',
      source:'Study the same lesson from the source',markDone:'Mark lesson done ✓',markUndo:'Recorded as done ✓ (click to undo)',prev:'Previous lesson',nextL:'Next lesson',copy:'Copy',copied:'Copied',
      ok:'Correct! ',no:'Not quite. ',score:'Your score',step:'Step',tip:'Short version',
      saveFail:'Saving works when you are logged in as the site owner.',doneT:'Recorded in your achievements'}};
  function T(k){return UI[lang][k]}
  function root(){return $('#learn')}
  function customAll(){return(KT.custom&&KT.custom.all())||{}}
  function isDone(t,l){return !!customAll()['lesson-'+t+'-'+l]}
  function trackDone(t){var n=0;t.units.forEach(function(u){u.lessons.forEach(function(l){if(isDone(t.id,l.id))n++})});return n}
  function trackTotal(t){var n=0;(t.units||[]).forEach(function(u){n+=u.lessons.length});return n}
  function srcBtns(s){return(s.links||[{name:s.name,url:s.url}]).map(function(l){return'<a class="btn" href="'+esc(l.url)+'" target="_blank" rel="noopener">'+esc(l.name)+' ↗</a>'}).join(' ')}

  function viewTracks(){
    var h='<div class="pagehead"><h1>'+T('tracks')+'</h1><p>'+T('tracksD')+'</p></div><div class="tgrid">';
    L.tracks.forEach(function(t){var tot=trackTotal(t),dn=tot?trackDone(t):0;
      h+='<a class="box tcard'+(tot?'':' soon')+'" href="#'+(tot?t.id:'soon-'+t.id)+'"><span class="big">'+t.icon+'</span><h3>'+tr(t.name,lang)+'</h3><p>'+tr(t.blurb,lang)+'</p>'+
        '<div class="src"><small>'+T('src')+'</small><b dir="ltr">'+esc(t.source.name)+'</b></div>'+
        (tot?'<div class="prog"><div class="track"><div class="fill" style="width:'+Math.round(dn/tot*100)+'%"></div></div><small>'+dn+' '+T('of')+' '+tot+' '+T('lessons')+'</small></div>':'<span class="pill">'+T('soon')+'</span>')+'</a>'});
    root().innerHTML=h+'</div>'}

  function viewTrack(t){
    var tot=trackTotal(t),dn=trackDone(t),h='<div class="pagehead"><a class="crumb" href="#">← '+T('back')+'</a><h1>'+t.icon+' '+tr(t.name,lang)+'</h1><p>'+tr(t.blurb,lang)+'</p></div>';
    h+='<div class="box srcbox"><div><small>'+T('src')+'</small><h3 dir="ltr">'+esc(t.source.name)+'</h3><p>'+tr(t.source.why,lang)+'</p></div><div class="sbtn">'+srcBtns(t.source)+'</div></div>';
    h+='<div class="prog big"><div class="track"><div class="fill" style="width:'+Math.round(dn/tot*100)+'%"></div></div><small>'+dn+' '+T('of')+' '+tot+' '+T('lessons')+'</small></div>';
    var n=0;t.units.forEach(function(u,ui){var wr=u.lessons.length,tot=(u.items||[]).length||wr;
      h+='<section class="unit"><h2>'+(u.no?'<span class="uno">'+u.no+'</span>':'')+tr(u.name,lang)+(u.items?'<span class="ucnt">'+wr+' / '+tot+'</span>':'')+'</h2>'+(u.blurb?'<p class="small">'+tr(u.blurb,lang)+'</p>':'')+'<div class="lst">';
      function row(l){n++;var d=isDone(t.id,l.id);return'<a class="les'+(d?' done':'')+'" href="#'+t.id+'--'+l.id+'"><span class="no">'+(d?'✓':n)+'</span><span class="lt"><b>'+tr(l.title,lang)+'</b><small>'+tr(l.idea,lang)+'</small></span><span class="go">›</span></a>'}
      if(u.items){u.items.forEach(function(it){
        if(it.ids&&it.ids.length){it.ids.forEach(function(id){var l=L.lessons[t.id+'--'+id];if(l)h+=row(l)})}
        else if(it.see){var l2=L.lessons[t.id+'--'+it.see];h+='<a class="les see" href="#'+t.id+'--'+it.see+'"><span class="no">↪</span><span class="lt"><b>'+tr(it.t,lang)+'</b><small>'+T('seeIn')+' «'+(l2?tr(l2.title,lang):'')+'»</small></span><span class="go">›</span></a>'}
        else h+='<div class="les pend"><span class="no">…</span><span class="lt"><b>'+tr(it.t,lang)+'</b><small>'+T('soon')+'</small></span></div>'})}
      else u.lessons.forEach(function(l){h+=row(l)});
      h+='</div></section>'});
    root().innerHTML=h}

  function sec(id,title,body){return'<section class="lsec" id="s-'+id+'"><h2>'+title+'</h2>'+body+'</section>'}
  function viewLesson(t,l){
    var c=l.c,o=function(k){return tr(c[k],lang)},flat=[],ix=0;t.units.forEach(function(u){u.lessons.forEach(function(x){flat.push(x);if(x===l)ix=flat.length-1})});
    var d=isDone(t.id,l.id),toc=[['idea',T('idea')],['explain',T('explain')],['terms',T('terms')]];if(c.scene)toc.push(['demo',T('demo')]);
    if(c.mistakes)toc.push(['mistakes',T('mistakes')]);if(c.cmds)toc.push(['cmds',T('cmds')]);toc.push(['quiz',T('quiz')]);
    var h='<div class="pagehead"><a class="crumb" href="#'+t.id+'">← '+tr(t.name,lang)+'</a><h1>'+tr(l.title,lang)+'</h1></div>';
    h+='<nav class="toc" aria-label="'+T('contents')+'">'+toc.map(function(x){return'<a href="#" data-go="s-'+x[0]+'">'+x[1]+'</a>'}).join('')+'</nav>';
    h+=sec('idea',T('idea'),'<p class="idea">'+tr(l.idea,lang)+'</p>');
    h+=sec('explain',T('explain'),'<div class="prose">'+o('explain')+'</div>');
    var terms=(c.terms||[]);h+=sec('terms',T('terms'),'<div class="tw"><table class="terms"><thead><tr><th>'+T('term')+'</th><th>'+T('meaning')+'</th></tr></thead><tbody>'+terms.map(function(x){return'<tr><td dir="ltr"><b>'+esc(x[0])+'</b></td><td>'+tr(x[1],lang)+'</td></tr>'}).join('')+'</tbody></table></div>');
    if(c.scene)h+=sec('demo',T('demo'),'<p class="small">'+T('demoD')+'</p><div class="card scene" id="scene"><div id="sbox"></div><div class="cap" id="cap" aria-live="polite"></div><div class="ctl"><button class="btn main" id="nx" type="button"></button><button class="btn" id="pl" type="button"></button><button class="btn" id="rs" type="button"></button><div class="dots" id="dots" aria-hidden="true"></div></div></div>');
    if(c.mistakes)h+=sec('mistakes',T('mistakes'),'<ul class="mist">'+c.mistakes.map(function(x){return'<li>'+tr(x,lang)+'</li>'}).join('')+'</ul>');
    if(c.cmds)h+=sec('cmds',T('cmds'),'<div class="cmds">'+c.cmds.map(function(x,i){return'<div class="cmd"><code dir="ltr">'+esc(x[0])+'</code><span>'+tr(x[1],lang)+'</span><button type="button" data-copy="'+i+'">'+T('copy')+'</button></div>'}).join('')+'</div>');
    h+=sec('quiz',T('quiz'),'<div id="qz"></div>');
    h+='<div class="lfoot"><a class="btn" href="'+esc(l.source.url)+'" target="_blank" rel="noopener">'+T('source')+' ↗</a><button class="btn main" id="done" type="button"></button></div>';
    h+='<div class="pn">'+(ix>0?'<a class="btn" href="#'+t.id+'--'+flat[ix-1].id+'">← '+T('prev')+'</a>':'<span></span>')+(ix<flat.length-1?'<a class="btn" href="#'+t.id+'--'+flat[ix+1].id+'">'+T('nextL')+' →</a>':'')+'</div>';
    root().innerHTML=h;
    $$('.toc a').forEach(function(a){a.onclick=function(e){e.preventDefault();var el=document.getElementById(a.dataset.go);if(el)el.scrollIntoView({behavior:'smooth',block:'start'})}});
    $$('[data-copy]').forEach(function(b){b.onclick=function(){var txt=c.cmds[+b.dataset.copy][0];try{navigator.clipboard.writeText(txt).then(function(){b.textContent=T('copied')},function(){b.textContent='✗'})}catch(e){b.textContent='✗'}setTimeout(function(){b.textContent=T('copy')},1400)}});
    /* scene */
    if(c.scene){
    var scn=c.scene;inst=S[scn.type]($('#sbox'),scn.cfg,{lang:function(){return lang},speed:function(){return 1}});idx=0;busy=false;playing=false;
    function cap(){if(!$('#cap'))return;var s=idx>0?inst.cap(idx-1,lang):'<span class="mute">'+T('start0')+'</span>';$('#cap').innerHTML=s;$('#dots').innerHTML=Array.apply(null,Array(inst.count)).map(function(_,k){return'<i class="'+(k<idx?'on':'')+'"></i>'}).join('');$('#nx').textContent=T('next');$('#pl').textContent=T('play');$('#rs').textContent=T('reset');$('#nx').disabled=!inst.free&&idx>=inst.count}
    function step(){if(busy||idx>=inst.count)return Promise.resolve();busy=true;$('#nx').disabled=true;var cur=idx;idx++;cap();return inst.go(cur).then(function(){busy=false;cap()})}
    function reset(){playing=false;idx=0;busy=false;inst.reset();cap()}
    $('#nx').onclick=step;$('#rs').onclick=reset;
    $('#pl').onclick=function(){if(playing)return;if(idx>=inst.count)reset();playing=true;(function lp(){if(!playing||idx>=inst.count){playing=false;return}step().then(function(){setTimeout(lp,1000)})})()};
    reset();
    }
    /* quiz */
    var qs=c.quiz||[],got=0,answered=0;
    function q(){$('#qz').innerHTML=qs.map(function(x,qi){return'<div class="q" data-q="'+qi+'"><p><b>'+(qi+1)+'.</b> '+tr(x.q,lang)+'</p>'+x.o.map(function(op,oi){return'<button type="button" data-o="'+oi+'">'+tr(op,lang)+'</button>'}).join('')+'<div class="fb" role="status"></div></div>'}).join('')+'<p class="score" id="sc"></p>';
      $$('.q').forEach(function(qe){var x=qs[+qe.dataset.q];$$('button',qe).forEach(function(b){b.onclick=function(){if(qe.dataset.d)return;qe.dataset.d=1;var ok=+b.dataset.o===x.a;b.className=ok?'right':'wrong';if(!ok)$$('button',qe)[x.a].className='right';
        $('.fb',qe).textContent=(ok?T('ok'):T('no'))+tr(x.e,lang);answered++;if(ok)got++;if(answered===qs.length)$('#sc').textContent=T('score')+': '+got+' / '+qs.length}})})}
    q();
    /* done */
    function paintDone(){var dd=isDone(t.id,l.id);var b=$('#done');b.textContent=dd?T('markUndo'):T('markDone');b.classList.toggle('on',dd)}
    $('#done').onclick=function(){var key='lesson-'+t.id+'-'+l.id;
      if(isDone(t.id,l.id)){KT.custom.remove(key);paintDone();return}
      var ok=KT.custom.put(key,{title:{ar:l.title.ar,en:l.title.en},type:'practice',date:KT.today(),startedAt:KT.today(),source:{name:l.source.name||t.source.name,url:l.source.url},skills:l.skills||[]});
      if(ok===false){KT.ui.toast(T('saveFail'));return}KT.ui.toast(T('doneT'));paintDone()};
    paintDone();scrollTo(0,0)}

  function route(){
    var h=decodeURIComponent((location.hash||'').slice(1)),root_=root();if(!root_)return;playing=false;
    if(!h){viewTracks();return}
    if(h.indexOf('soon-')===0){viewTracks();return}
    var p=h.split('--'),t=L.tracks.filter(function(x){return x.id===p[0]})[0];
    if(!t||!trackTotal(t)){viewTracks();return}
    if(p[1]){var l=L.lessons[p[0]+'--'+p[1]];if(l){viewLesson(t,l);return}}
    viewTrack(t);scrollTo(0,0)}
  L.setLang=function(v){lang=v;try{localStorage.setItem('pf_lang',v)}catch(e){}var d=document.documentElement;d.lang=v;d.dir=v==='ar'?'rtl':'ltr';route()};
  L.start=function(){var d=document.documentElement;d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';addEventListener('hashchange',route);if(KT.onChange)KT.onChange(function(){if(!(location.hash||'').match(/--/))route()});route();
    var b=$('#llang');if(b){b.textContent=lang==='ar'?'English':'العربية';b.onclick=function(){L.setLang(lang==='ar'?'en':'ar');b.textContent=lang==='ar'?'English':'العربية'}}};
})();
