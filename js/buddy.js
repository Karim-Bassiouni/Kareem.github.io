/* Chat ("ask Kareem" for everyone, an assistant for the owner), badges and reactions. The characters live in world.js. */
(function(){
  var KT=window.KT=window.KT||{},U=KT.ui||{};
  var page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  var lang=(function(){try{return localStorage.getItem('pf_lang')||'ar'}catch(e){return'ar'}})();
  var css='body{padding-bottom:78px}#kbchatb{position:fixed;right:12px;bottom:12px;z-index:41;border-radius:26px;padding:9px 18px;background:var(--cyan);color:var(--on);border:0;font:600 15px "IBM Plex Sans Arabic",Tahoma,sans-serif;cursor:pointer;box-shadow:0 8px 24px #0005}'+
  '#kbchat{position:fixed;right:12px;bottom:62px;z-index:42;width:min(400px,calc(100vw - 24px));max-height:min(600px,78vh);display:none;flex-direction:column;background:var(--bg2);color:var(--ink);border:2px solid var(--cyan);border-radius:20px;box-shadow:0 20px 50px #0007;overflow:hidden;direction:rtl}'+
  '#kbchat.on{display:flex}#kbchat header{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:2px solid var(--line);font-weight:600;gap:8px}#kbchat header button{background:none;border:0;color:var(--ink);font-size:18px;cursor:pointer}'+
  '#kbtabs{display:flex;gap:6px}#kbtabs button{font:13px "IBM Plex Sans Arabic",Tahoma,sans-serif!important;padding:2px 10px;border-radius:12px;border:2px solid var(--line)!important}#kbtabs button[aria-pressed="true"]{border-color:var(--yellow)!important}'+
  '#kbmsgs{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px;min-height:140px}#kbmsgs div.m{max-width:90%;padding:8px 12px;border-radius:16px;line-height:1.7;font-size:14px;white-space:pre-wrap}'+
  '#kbmsgs .me{align-self:flex-start;background:var(--cyan);color:var(--on)}#kbmsgs .bot{align-self:flex-end;background:var(--bg);border:2px solid var(--line)}'+
  '#kbmsgs .acts{align-self:stretch;border:2px dashed var(--yellow);border-radius:14px;padding:8px 12px;font-size:13px}#kbmsgs .acts ul{margin:4px 0 8px;padding-inline-start:18px}#kbmsgs .acts button{font:13px "IBM Plex Sans Arabic",Tahoma,sans-serif;padding:3px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;margin-inline-end:6px}'+
  '#kbq{display:flex;gap:6px;flex-wrap:wrap;padding:0 12px 8px}#kbq button{font:13px "IBM Plex Sans Arabic",Tahoma,sans-serif;padding:3px 10px;border-radius:14px;background:var(--bg);color:var(--ink);border:2px solid var(--line);cursor:pointer}'+
  '#kbform{display:flex;gap:8px;padding:10px;border-top:2px solid var(--line)}#kbform input{flex:1;min-width:0;padding:8px 12px;border-radius:14px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font:14px "IBM Plex Sans Arabic",Tahoma,sans-serif}'+
  '#kbform button{padding:8px 14px;border-radius:14px;border:0;background:var(--yellow);color:#1c1600;font-weight:600;cursor:pointer}@media print{#kbchat,#kbchatb{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.append(st);
  var FAQ=[
   {k:['مين','who','about','عن كريم','تعريف'],a:'كريم محمد، فني Help Desk في شركة السويس للصلب، خريج فيزياء وعلوم حاسب من جامعة المنوفية، وبذاكر CCNA و A+.',e:'Kareem Mohamed, IT Help Desk Technician at Suez Steel, Physics & CS graduate from Menoufia, studying CCNA and A+.'},
   {k:['مهار','skill','بيعرف','يعرف','can'],a:'Windows وصيانة الأجهزة والطابعات، الحسابات والصلاحيات، وأساسيات الشبكات: IP وVLAN وDNS وDHCP.',e:'Windows, hardware and printers, accounts and permissions, networking basics: IP, VLANs, DNS, DHCP.'},
   {k:['شغل','وظيف','خبر','work','job','experience','شركة'],a:'شغال Help Desk في شركة السويس للصلب من ديسمبر 2025: دعم المستخدمين وصيانة الأجهزة والطابعات وإدارة الحسابات.',e:'Help Desk at Suez Steel since December 2025: user support, hardware and printers, account management.'},
   {k:['بيذاكر','ذاكر','كورس','study','course','ccna','a+','شهاد'],a:'بيذاكر CCNA وCompTIA A+ وWindows Server، وخطته 16 أسبوع موجودة في صفحة خطة التدريب مع مصدر كل مهمة.',e:'Studying CCNA, CompTIA A+ and Windows Server. The 16-week plan is on the Training page.'},
   {k:['تواصل','إيميل','ايميل','contact','email','linkedin','اكلم','أكلم'],a:'إيميله karimbasuonny@gmail.com، وعلى لينكدإن karim-bassiouni. اللينكات في آخر الصفحة الرئيسية.',e:'Email karimbasuonny@gmail.com, LinkedIn karim-bassiouni. Links are at the bottom of the home page.'},
   {k:['cv','سيرة','سي في'],a:'تقدر تفتح صفحة CV وتطبعها PDF. بتتحدّث تلقائي من إنجازاته.',e:'Open the CV page and print it as PDF. It updates automatically from his achievements.'},
   {k:['مشروع','project','لاب','lab'],a:'عنده معمل Help Desk منزلي بأجهزة افتراضية، ومشاريع بيضيفها من لوحته وبتظهر في قسم المشاريع.',e:'He has a virtual Help Desk home lab and adds projects from his admin page.'}];
  function local(q){var s=q.toLowerCase(),best=null,sc=0;FAQ.forEach(function(f){var n=0;f.k.forEach(function(k){if(s.indexOf(k)>-1)n++});if(n>sc){sc=n;best=f}});
    return best?(lang==='en'?best.e:best.a):(lang==='en'?'Good question! I only know what is on this site. Try asking about skills, work, studies or how to contact Kareem.':'سؤال حلو! أنا بعرف اللي مكتوب في الموقع بس. جرّب تسأل عن مهاراته أو شغله أو دراسته أو إزاي تتواصل معاه.')}


  var W=function(){return KT.world||{}};
  /* ---------- reacts to what you do ---------- */
  if(U.toast&&!U.toast.wrapped){var orig=U.toast;U.toast=function(m){orig(m);var w=W();if(!w.react)return;
    if(/✓|اتسجل|اتضاف|ممتاز|شغل محترم|اتسترجع|أهلاً|اتنشر|اتحلّت/.test(m))w.react('success',m,3800);
    else if(/غلط|مش |ما |فشل|مشكلة|امتلت/.test(m))w.react('fail',m,3400);else if(w.say)w.say(m,3200)};U.toast.wrapped=true}
  var seenKey='kt_badges_seen';
  function checkBadges(){if(!KT.badges||(KT.remote&&!KT.auth.isOwner()))return;var got=KT.badges().filter(function(b){return b.earned}).map(function(b){return b.id}),prev=null;
    try{prev=JSON.parse(localStorage.getItem(seenKey))}catch(e){}
    if(!prev){try{localStorage.setItem(seenKey,JSON.stringify(got))}catch(e){}return}
    var fresh=KT.badges().filter(function(b){return b.earned&&prev.indexOf(b.id)<0});
    if(fresh.length){try{localStorage.setItem(seenKey,JSON.stringify(got))}catch(e){}var b=fresh[0];
      if(W().react)W().react('success','🏅 شارة جديدة: '+b.icon+' '+b.ar+'! ألف مبروك يا كريم',6500);
      if(U.burst)U.burst(innerWidth/2,innerHeight/2)}}

  /* ---------- chat ---------- */
  var chat=null,busy=0,agent=false;
  function owner(){return KT.remote&&KT.auth&&KT.auth.isOwner()}
  function buildChat(){
    var b=document.createElement('button');b.id='kbchatb';b.type='button';b.textContent=lang==='en'?'💬 Ask Kareem':'💬 اسأل كريم';b.onclick=function(){chat.classList.contains('on')?closeChat():openChat()};document.body.append(b);
    chat=document.createElement('div');chat.id='kbchat';chat.setAttribute('role','dialog');chat.setAttribute('aria-label','Ask Kareem');
    chat.innerHTML='<header><span id="kbtitle"></span><span id="kbtabs"></span><button type="button" aria-label="close" id="kbx">✕</button></header><div id="kbmsgs" aria-live="polite"></div><div id="kbq"></div><form id="kbform"><input id="kbin" maxlength="400" autocomplete="off"><button type="submit">'+(lang==='en'?'Send':'ابعت')+'</button></form>';document.body.append(chat);
    chat.querySelector('#kbx').onclick=closeChat;
    chat.querySelector('#kbform').onsubmit=function(e){e.preventDefault();var i=chat.querySelector('#kbin'),v=i.value.trim();if(v){i.value='';send(v)}};
    setMode(false,true);if(KT.onChange)KT.onChange(function(){tabs()});tabs()}
  function tabs(){var t=chat.querySelector('#kbtabs');if(!owner()){t.textContent='';if(agent)setMode(false);return}if(t.children.length)return;
    [['اسأل',false],['مساعدي',true]].forEach(function(x){var b=document.createElement('button');b.type='button';b.textContent=x[0];b.setAttribute('aria-pressed',x[1]===agent);b.onclick=function(){setMode(x[1])};t.append(b)})}
  function setMode(a,first){agent=a;var t=chat.querySelector('#kbtabs');Array.prototype.forEach.call(t.children,function(b,i){b.setAttribute('aria-pressed',(i===1)===a)});
    chat.querySelector('#kbtitle').textContent=a?'مساعدي (بينفّذ طلباتك)':(lang==='en'?'Ask Kareem':'اسأل كريم');
    chat.querySelector('#kbin').placeholder=a?'مثلاً: ضيف ملاحظة عن مشكلة الطابعة اللي حليتها النهارده':(lang==='en'?'Ask about skills, work, studies…':'اسأل عن مهاراته أو شغله أو دراسته…');
    var q=chat.querySelector('#kbq');q.textContent='';
    (a?['ضيف إنجاز: خلّصت كورس','ولّد لي أسئلة للأسبوع الحالي','اقترح مشروع أضيفه','لخّص تقدمي']:(lang==='en'?['Who is Kareem?','What skills?','What is he studying?','How to contact him?']:['مين كريم؟','مهاراته إيه؟','بيذاكر إيه؟','أكلمه إزاي؟'])).forEach(function(s){var x=document.createElement('button');x.type='button';x.textContent=s;x.onclick=function(){send(s)};q.append(x)});
    var m=chat.querySelector('#kbmsgs');m.textContent='';
    add('bot',a?'أنا مساعدك. اطلب أي حاجة في الموقع: إضافة ملاحظة أو إنجاز أو مشروع، تعليم مهمة، توليد أسئلة. أقترح عليك الإجراءات وإنت اللي تضغط "نفّذ".':(lang==='en'?'Hi! I answer questions about Kareem from what is on this site.':'أهلاً! أجاوب عن كريم من اللي مكتوب في الموقع. اسأل براحتك.'))}
  function add(c,t){var d=document.createElement('div');d.className='m '+c;d.textContent=t;var m=chat.querySelector('#kbmsgs');m.append(d);m.scrollTop=m.scrollHeight;return d}
  function send(q){add('me',q);if(Date.now()-busy<2500){add('bot',lang==='en'?'One second…':'لحظة…');return}busy=Date.now();
    var w=add('bot','…');if(W().react)W().react('think',null,2500);
    if(agent)return runAgent(q,w);
    var p=KT.askPublic?KT.askPublic(q,lang):Promise.reject(new Error('x'));
    p.then(function(a){w.textContent=a;if(W().react)W().react('idea',null,2000)},function(){w.textContent=local(q)})}

  /* ---------- the owner's assistant ---------- */
  var TYPES=['watch','lab','practice','project','quiz'];
  function str(v,n){return String(v==null?'':v).slice(0,n)}
  function https(u){u=str(u,500);return/^https?:\/\//i.test(u)?u:''}
  function iso(d){return/^\d{4}-\d{2}-\d{2}$/.test(d||'')?d:KT.today()}
  function ctx(){var st=KT.stats(),cur=KT.curriculum||{weeks:[]},P=KT.progress.all(),tasks=[];
    cur.weeks.forEach(function(w){w.tasks.forEach(function(t){tasks.push(t.id+'|'+(P[t.id]?P[t.id].status:'todo')+'|'+str(t.ar,70))})});
    return{today:KT.today(),pct:st.pct,done:st.done,total:st.total,streak:KT.streak(),weeks:cur.weeks.map(function(w){return w.n+':'+w.ar}),tasks:tasks.join('\n'),
      notes:KT.notes.list().slice(0,8).map(function(n){return n.title}),projects:KT.projects.list().slice(0,8).map(function(p){return p.title.ar}),
      recent:KT.achievements().slice(0,8).map(function(a){return a.task.ar+' ('+a.completedAt+')'})}}
  var RUN={
    add_note:function(a){if(!a.title||!a.body)throw 1;return{d:'ملاحظة: '+str(a.title,80),f:function(){KT.notes.add({title:str(a.title,120),body:str(a.body,4000),tags:(a.tags||[]).slice(0,6).map(function(t){return str(t,30)}),date:KT.today()})}}},
    add_achievement:function(a){var ar=str(a.title_ar||a.title_en,160),en=str(a.title_en||a.title_ar,160);if(!ar)throw 1;
      return{d:'إنجاز: '+ar,f:function(){var d=iso(a.date);KT.custom.put('m-'+Date.now(),{title:{ar:ar,en:en},type:TYPES.indexOf(a.type)>-1?a.type:'practice',source:{name:str(a.source_name,80)||'—',url:https(a.source_url)||null},skills:(a.skills||[]).slice(0,8).map(function(s){return str(s,40)}),date:d,startedAt:d,note:str(a.note,500),proof:https(a.proof)})}}},
    add_project:function(a){var ar=str(a.title_ar||a.title_en,120),en=str(a.title_en||a.title_ar,120);if(!ar)throw 1;
      return{d:'مشروع: '+ar,f:function(){KT.projects.add({title:{ar:ar,en:en},desc:{ar:str(a.desc_ar||a.desc_en,800),en:str(a.desc_en||a.desc_ar,800)},tags:(a.tags||[]).slice(0,8).map(function(t){return str(t,30)}),link:https(a.link),code:str(a.code,3000),images:[],date:KT.today()})}}},
    mark_task:function(a){var ok=false;(KT.curriculum.weeks||[]).forEach(function(w){w.tasks.forEach(function(t){if(t.id===a.id)ok=true})});if(!ok||['todo','doing','done'].indexOf(a.status)<0)throw 1;
      return{d:'مهمة '+a.id+' ← '+a.status,f:function(){KT.progress.set(a.id,a.status,a.note?{note:str(a.note,300)}:null)}}},
    add_questions:function(a){var wk=+a.week;if(!(wk>=1&&wk<=16))throw 1;var qs=(a.questions||[]).filter(function(q){return q&&q.q&&Array.isArray(q.o)&&q.o.length===4&&q.a>=0&&q.a<4}).slice(0,8).map(function(q){return{q:str(q.q,300),o:q.o.map(function(o){return str(o,160)}),a:+q.a,e:str(q.e,400)}});if(!qs.length)throw 1;
      return{d:qs.length+' أسئلة جديدة للأسبوع '+wk,f:function(){KT.ai.addQuestions(wk,qs)}}}};
  function runAgent(q,w){
    KT.ai.call({mode:'agent',q:q,ctx:ctx()}).then(function(j){w.textContent=str(j.reply,1200)||'تمام.';if(W().react)W().react('idea',null,2000);
      var list=[];(j.actions||[]).slice(0,8).forEach(function(a){try{if(RUN[a.type])list.push(RUN[a.type](a))}catch(e){}});
      if(!list.length)return;var box=document.createElement('div');box.className='acts';box.innerHTML='<b>إجراءات مقترحة:</b><ul></ul>';
      list.forEach(function(x){var li=document.createElement('li');li.textContent=x.d;box.querySelector('ul').append(li)});
      var ok=document.createElement('button');ok.type='button';ok.textContent='نفّذ الكل';var no=document.createElement('button');no.type='button';no.textContent='تجاهل';
      ok.onclick=function(){list.forEach(function(x){try{x.f()}catch(e){}});box.textContent='اتنفّذ ✓ ('+list.length+')';if(U.toast)U.toast('اتنفّذ ✓')};no.onclick=function(){box.remove()};
      box.append(ok,no);var m=chat.querySelector('#kbmsgs');m.append(box);m.scrollTop=m.scrollHeight})
    .catch(function(x){w.textContent={rate:'الحد المجاني خلص دلوقتي، جرّب بعد شوية.',auth:'سجّل دخول من لوحتي.',login:'سجّل دخول من لوحتي.'}[x.message]||('ما قدرتش أنفّذ ('+x.message+')');if(W().react)W().react('fail',null,2000)})}
  function openChat(){chat.classList.add('on');chat.querySelector('#kbin').focus();if(W().setChat)W().setChat(true)}
  function closeChat(){chat.classList.remove('on');if(W().setChat)W().setChat(false)}

  function boot(){
    buildChat();if(KT.hits)KT.hits.ping(page);
    checkBadges();if(KT.onChange)KT.onChange(checkBadges);if(KT.ready)KT.ready.then(checkBadges)}
  KT.buddy={say:function(t,ms){W().say&&W().say(t,ms)},open:openChat};
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',boot);else boot();
})();
