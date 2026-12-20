/* Data store.
   - No config.js values: everything lives in this browser (localStorage).
   - With Supabase configured: visitors read the public docs (read-only); the owner logs in
     and every change is pushed to the kt_docs table. Talks to Supabase REST/Auth with fetch, no SDK. */
(function(){
  var KT=window.KT=window.KT||{},subs=[];
  var K={p:'kt_progress_v1',c:'kt_custom_v1',q:'kt_quiz_v1',j:'kt_projects_v1',a:'kt_ai_v1',n:'kt_notes_v1'};
  var CFG=window.KT_CONFIG||{},BASE=String(CFG.supabaseUrl||'').replace(/\/+$/,''),KEY=String(CFG.anonKey||'');
  var remote=!!(/^(https:\/\/|http:\/\/(localhost|127\.0\.0\.1))/.test(BASE)&&KEY),mode=remote?'visitor':'local';
  var DOC={};DOC[K.p]='progress';DOC[K.c]='custom';DOC[K.q]='quiz';DOC[K.j]='projects';DOC[K.a]='ai';DOC[K.n]='notes';
  var R={},RC='kt_rc_v1',AUTH='kt_auth_v1',sess=null,dirty={},timer=null,vt=0;
  function rawRead(k,def){try{var v=JSON.parse(localStorage.getItem(k));return v==null?def:v}catch(e){return def}}
  if(remote){R=rawRead(RC,{});sess=rawRead(AUTH,null);if(sess&&sess.refresh)mode='owner';else sess=null}
  function pad(n){return String(n).padStart(2,'0')}
  function fmt(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
  function today(){return fmt(new Date())}
  function addDays(s,n){var p=s.split('-').map(Number),d=new Date(p[0],p[1]-1,p[2]+n);return fmt(d)}
  function clone(v){return JSON.parse(JSON.stringify(v))}
  function read(k,def){if(remote&&DOC[k]){var v=R[DOC[k]];return v==null?def:clone(v)}return rawRead(k,def)}
  function persist(){try{localStorage.setItem(RC,JSON.stringify(R))}catch(e){}}
  function write(k,o){
    if(remote&&DOC[k]){
      if(mode!=='owner'){if(Date.now()-vt>4000){vt=Date.now();KT.ui&&KT.ui.toast('وضع الزائر: العرض فقط، التغييرات ما بتتسجلش')}return false}
      R[DOC[k]]=o;persist();dirty[DOC[k]]=1;clearTimeout(timer);timer=setTimeout(flush,350);return true}
    try{localStorage.setItem(k,JSON.stringify(o));return true}catch(e){return false}}
  /* ---- Supabase plumbing ---- */
  function saveSess(){try{if(sess)localStorage.setItem(AUTH,JSON.stringify(sess));else localStorage.removeItem(AUTH)}catch(e){}}
  function authCall(grant,body){return fetch(BASE+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(body)})
    .then(function(r){return r.json().then(function(j){return{ok:r.ok,j:j}})})}
  function setSess(j){sess={access:j.access_token,refresh:j.refresh_token,exp:j.expires_at||Math.floor(Date.now()/1000)+(j.expires_in||3600),email:(j.user&&j.user.email)||(sess&&sess.email)||''};saveSess();mode='owner'}
  function token(){
    if(!sess)return Promise.resolve(null);
    if(sess.exp-60>Date.now()/1000)return Promise.resolve(sess.access);
    return authCall('refresh_token',{refresh_token:sess.refresh}).then(function(x){
      if(x.ok){setSess(x.j);return sess.access}
      if(x.j&&(x.j.error||x.j.error_code||x.j.msg)){sess=null;saveSess();mode='visitor';emit()}
      return null}).catch(function(){return sess?sess.access:null})}
  function api(path,o){o=o||{};return token().then(function(t){
    var h={apikey:KEY,'Content-Type':'application/json'};if(t)h.Authorization='Bearer '+t;if(o.prefer)h.Prefer=o.prefer;
    return fetch(BASE+path,{method:o.method||'GET',headers:h,body:o.body?JSON.stringify(o.body):undefined})})}
  function flush(){
    var names=Object.keys(dirty);if(!names.length||mode!=='owner')return Promise.resolve();dirty={};KT.sync.state='saving';
    return Promise.all(names.map(function(n){return api('/rest/v1/kt_docs?on_conflict=key',{method:'POST',prefer:'resolution=merge-duplicates',body:{key:n,value:R[n],updated_at:new Date().toISOString()}})
      .then(function(r){if(!r.ok)throw new Error(r.status)}).catch(function(){dirty[n]=1;throw 1})}))
      .then(function(){KT.sync.state='saved'},function(){KT.sync.state='error';KT.ui&&KT.ui.toast('ما قدرتش أحفظ على السيرفر. هحاول تاني.');clearTimeout(timer);timer=setTimeout(flush,6000)})}
  function firstSync(seen){
    Object.keys(DOC).forEach(function(k){var n=DOC[k],loc=rawRead(k,null);
      var has=loc&&(Array.isArray(loc)?loc.length:Object.keys(loc).length);
      if(!seen[n]){if(has){R[n]=loc;dirty[n]=1}}
      else if(has){try{if(!localStorage.getItem('kt_backup_'+k))localStorage.setItem('kt_backup_'+k,JSON.stringify(loc))}catch(e){}}});
    if(Object.keys(dirty).length)flush()}
  function load(){
    if(!remote)return Promise.resolve();
    return api('/rest/v1/kt_docs?select=key,value').then(function(r){if(!r.ok)throw new Error(r.status);return r.json()}).then(function(rows){
      var seen={};rows.forEach(function(x){seen[x.key]=1;if(!dirty[x.key])R[x.key]=x.value});
      if(mode==='visitor'){['quiz','ai'].forEach(function(n){delete R[n]})}
      else firstSync(seen);
      persist();KT.sync.state='ready';emit()}).catch(function(){KT.sync.state='offline'})}
  KT.sync={state:remote?'loading':'local'};
  KT.remote=remote;
  KT.auth={
    mode:function(){return mode},isOwner:function(){return mode==='owner'},email:function(){return sess?sess.email:''},
    login:function(email,pw){
      if(!remote)return Promise.reject(new Error('not-configured'));
      return authCall('password',{email:email,password:pw}).then(function(x){
        if(!x.ok)throw new Error('bad-login');setSess(x.j);return load().then(function(){emit();return true})})},
    logout:function(){var t=sess&&sess.access;sess=null;saveSess();mode='visitor';R={};try{localStorage.removeItem(RC)}catch(e){}
      var p=t?fetch(BASE+'/auth/v1/logout',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+t}}).catch(function(){}):Promise.resolve();
      return p.then(function(){return load()}).then(emit)}
  };
  /* AI: calls the Supabase Edge Function "ai" (the Gemini key lives there, never in the browser). */
  KT.ai={
    call:function(payload){
      if(mode!=='owner')return Promise.reject(new Error('login'));
      return api('/functions/v1/ai',{method:'POST',body:payload}).then(function(r){
        return r.json().catch(function(){return{}}).then(function(j){
          if(r.status===429||j.code==='rate')throw new Error('rate');
          if(r.status===401||r.status===403)throw new Error('auth');
          if(!r.ok||j.error)throw new Error(j.error||('http '+r.status));return j})})},
    pool:function(week){var d=read(K.a,{questions:{}});return(d.questions&&d.questions[week])||[]},
    addQuestions:function(week,qs){var d=read(K.a,{questions:{}});d.questions=d.questions||{};var l=(d.questions[week]||[]).concat(qs);d.questions[week]=l.slice(-60);return write(K.a,d)}
  };
  /* Public "ask Kareem" chat (answers come from the Edge Function, limited server-side). */
  KT.askPublic=function(q,lang){
    if(!remote)return Promise.reject(new Error('local'));
    return fetch(BASE+'/functions/v1/ai',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({mode:'ask',q:String(q).slice(0,300),lang:lang||'ar'})})
      .then(function(r){return r.json().catch(function(){return{}}).then(function(j){if(!r.ok||!j.answer)throw new Error(j.error||('http '+r.status));return j.answer})})};
  /* Visit counter: no cookies, no IP, no ids. One +1 per page per browser session, visitors only. */
  KT.hits={
    ping:function(page){if(!remote||mode==='owner')return;try{var k='kt_hit_'+page;if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,'1')}catch(e){return}
      fetch(BASE+'/rest/v1/rpc/kt_hit',{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify({p:page})}).catch(function(){})},
    list:function(){if(mode!=='owner')return Promise.resolve([]);return api('/rest/v1/kt_hits?select=day,page,n&order=day.desc&limit=400').then(function(r){return r.ok?r.json():[]}).catch(function(){return[]})}
  };
  KT.notes={
    list:function(){var l=read(K.n,[]);return l.slice().sort(function(a,b){return(b.date||'').localeCompare(a.date||'')||String(b.id).localeCompare(String(a.id))})},
    add:function(n){var l=read(K.n,[]);n.id=n.id||('n'+Date.now());l.push(n);var ok=write(K.n,l);if(ok)emit();return ok},
    remove:function(id){write(K.n,read(K.n,[]).filter(function(n){return n.id!==id}));emit()}
  };
  /* Badges are computed from what already happened, nothing to maintain by hand. */
  KT.badges=function(){
    var st=KT.stats(),ach=KT.achievements(),cu=read(K.c,{}),sk=KT.streak(),labs=0,quiz=false;
    ach.forEach(function(a){if(!a.custom&&a.task.type==='lab')labs++;if(!a.custom&&a.task.type==='quiz')quiz=true});
    var hd=0,hd10=false,ai=false,cli=0;Object.keys(cu).forEach(function(id){var r=cu[id];if(id.indexOf('hd-')===0){if(r.score>=7)hd++;if(r.score>=10)hd10=true}if(id.indexOf('hdai-')===0)ai=true;if(id.indexOf('lab-')===0)cli++});
    var pr=read(K.j,[]).length,d=st.done;
    var L=[['first','🚀','أول خطوة','First step',d>=1],['ten','🔟','10 مهام','10 tasks',d>=10],['thirty','💪','30 مهمة','30 tasks',d>=30],
      ['p25','🥉','25% من الخطة','25% of the plan',st.pct>=25],['p50','🥈','50% من الخطة','50% of the plan',st.pct>=50],['p75','🥇','75% من الخطة','75% of the plan',st.pct>=75],['p100','🏆','الخطة كلها','Whole plan',st.pct>=100],
      ['lab1','🧪','أول لاب','First lab',labs>=1],['lab10','⚗️','10 لابات','10 labs',labs>=10],
      ['s3','🔥','3 أيام ورا بعض','3-day streak',sk>=3],['s7','🌋','أسبوع ورا بعض','7-day streak',sk>=7],
      ['quiz','🧠','أول كويز ناجح','First quiz passed',quiz],['hd','🎧','تمرين Help Desk','Help Desk drill',hd>=1],['hd10','🎯','10/10 في Help Desk','Perfect Help Desk',hd10],
      ['ai','🤖','تذكرة AI','AI ticket',ai],['cli','⌨️','لاب Cisco CLI','Cisco CLI lab',cli>=1],['proj','📦','أول مشروع','First project',pr>=1]];
    return L.map(function(b){return{id:b[0],icon:b[1],ar:b[2],en:b[3],earned:!!b[4]}})};
  window.addEventListener('pagehide',function(){if(mode==='owner'&&Object.keys(dirty).length)flush()});
  if(remote)KT.ready=load();else KT.ready=Promise.resolve();
  function emit(){subs.forEach(function(f){try{f()}catch(e){}})}
  addEventListener('storage',function(e){if(e.key&&Object.keys(K).some(function(x){return K[x]===e.key}))emit()});
  KT.today=today;KT.addDays=addDays;
  KT.onChange=function(f){subs.push(f)};
  var index=null;
  function tasks(){if(index)return index;index={};((KT.curriculum||{}).weeks||[]).forEach(function(w){w.tasks.forEach(function(t){index[t.id]={task:t,week:w}})});return index}
  KT.progress={
    all:function(){return read(K.p,{})},
    get:function(id){return read(K.p,{})[id]||null},
    status:function(id){var r=read(K.p,{})[id];return r?r.status:'todo'},
    set:function(id,status,extra){
      var o=read(K.p,{}),prev=o[id]||{},t=today();
      if(status==='todo'){delete o[id]}
      else{var r={status:status,startedAt:prev.startedAt||t,note:prev.note||'',proof:prev.proof||''};
        if(status==='done')r.completedAt=prev.completedAt||t;
        if(extra)for(var k in extra)r[k]=extra[k];o[id]=r}
      write(K.p,o);emit()},
    onChange:function(f){subs.push(f)}
  };
  /* Achievements added by hand or by the practice pages (Help Desk, etc.). */
  KT.custom={
    all:function(){return read(K.c,{})},
    put:function(id,item){var o=read(K.c,{});o[id]=item;var ok=write(K.c,o);emit();return ok},
    remove:function(id){var o=read(K.c,{});delete o[id];write(K.c,o);emit()}
  };
  KT.achievements=function(){
    var o=read(K.p,{}),ix=tasks(),out=[],c=read(K.c,{});
    Object.keys(o).forEach(function(id){var r=o[id],m=ix[id];if(!m||r.status!=='done')return;
      out.push({id:id,task:m.task,week:m.week,startedAt:r.startedAt,completedAt:r.completedAt,note:r.note,proof:r.proof})});
    Object.keys(c).forEach(function(id){var r=c[id];
      out.push({id:id,custom:true,task:{ar:(r.title&&(r.title.ar||r.title.en))||'',en:(r.title&&(r.title.en||r.title.ar))||'',type:r.type||'practice',source:r.source||{name:'',url:null},skills:r.skills||[]},week:null,startedAt:r.startedAt||r.date,completedAt:r.date,note:r.note,proof:r.proof})});
    out.sort(function(a,b){return (b.completedAt||'').localeCompare(a.completedAt||'')||b.id.localeCompare(a.id)});
    return out};
  KT.stats=function(){
    var o=read(K.p,{}),total=0,done=0,doing=0,perWeek={};
    ((KT.curriculum||{}).weeks||[]).forEach(function(w){var d=0;w.tasks.forEach(function(t){total++;var s=(o[t.id]||{}).status;if(s==='done'){done++;d++}else if(s==='doing')doing++});perWeek[w.n]={done:d,total:w.tasks.length}});
    return{total:total,done:done,doing:doing,pct:total?Math.round(done/total*100):0,perWeek:perWeek}};
  KT.earnedSkills=function(){
    var m={};KT.achievements().slice().reverse().forEach(function(a){(a.task.skills||[]).forEach(function(s){if(!m[s])m[s]={name:s,since:a.completedAt,count:0};m[s].count++})});
    return Object.keys(m).map(function(k){return m[k]})};
  /* Activity per day, for the streak map. */
  KT.activity=function(){var m={};KT.achievements().forEach(function(a){if(a.completedAt)m[a.completedAt]=(m[a.completedAt]||0)+1});
    var qz=read(K.q,{results:{}}).results;Object.keys(qz).forEach(function(w){qz[w].forEach(function(r){m[r.date]=(m[r.date]||0)+1})});return m};
  KT.streak=function(){var m=KT.activity(),d=today(),n=0;if(!m[d])d=addDays(d,-1);while(m[d]){n++;d=addDays(d,-1)}return n};
  /* Quizzes: results per week and a spaced-review card per question. */
  var INTERVALS=[1,3,7,30];
  KT.quiz={
    data:function(){return read(K.q,{results:{},cards:{}})},
    saveResult:function(week,score,total){var d=read(K.q,{results:{},cards:{}});(d.results[week]=d.results[week]||[]).push({date:today(),score:score,total:total});write(K.q,d);emit()},
    best:function(week){var r=(read(K.q,{results:{}}).results[week]||[]);return r.reduce(function(b,x){return !b||x.score/x.total>b.score/b.total?x:b},null)},
    answer:function(id,ok){var d=read(K.q,{results:{},cards:{}}),c=d.cards[id]||{box:0};
      c.box=ok?Math.min(c.box+1,INTERVALS.length-1):0;c.due=addDays(today(),INTERVALS[c.box]);c.seen=(c.seen||0)+1;if(!ok)c.miss=(c.miss||0)+1;d.cards[id]=c;write(K.q,d);emit()},
    due:function(){var d=read(K.q,{cards:{}}),t=today();return Object.keys(d.cards||{}).filter(function(id){return d.cards[id].due<=t})}
  };
  /* Projects with small images and an optional code snippet. */
  KT.projects={
    list:function(){return read(K.j,[]).slice().sort(function(a,b){return (b.date||'').localeCompare(a.date||'')})},
    add:function(p){var l=read(K.j,[]);p.id=p.id||('p'+Date.now());l.push(p);var ok=write(K.j,l);if(ok)emit();else{l.pop()}return ok},
    remove:function(id){write(K.j,read(K.j,[]).filter(function(p){return p.id!==id}));emit()}
  };
  /* Backup of everything. */
  KT.backup={
    exportJSON:function(){return JSON.stringify({v:2,exportedAt:today(),progress:read(K.p,{}),custom:read(K.c,{}),quiz:read(K.q,{results:{},cards:{}}),projects:read(K.j,[]),ai:read(K.a,{questions:{}}),notes:read(K.n,[])},null,1)},
    importJSON:function(s){var d=JSON.parse(s);if(!d||typeof d.progress!=='object')throw new Error('bad file');
      write(K.p,d.progress);if(d.custom)write(K.c,d.custom);if(d.quiz)write(K.q,d.quiz);if(d.projects)write(K.j,d.projects);if(d.ai)write(K.a,d.ai);if(d.notes)write(K.n,d.notes);emit()},
    wipe:function(){if(remote){Object.keys(DOC).forEach(function(k){if(mode==='owner')write(k,k===K.j?[]:k===K.q?{results:{},cards:{}}:k===K.a?{questions:{}}:k===K.n?[]:{})})}Object.keys(K).forEach(function(k){try{localStorage.removeItem(K[k])}catch(e){}});emit()}
  };
  KT.progress.exportJSON=KT.backup.exportJSON;KT.progress.importJSON=KT.backup.importJSON;
  KT.fmtDate=function(s,lang){if(!s)return'';var p=s.split('-').map(Number),d=new Date(p[0],p[1]-1,p[2]);
    return d.toLocaleDateString(lang==='ar'?'ar-EG':'en-GB',{day:'numeric',month:'short',year:'numeric'})};
})();
