/* Kareem.IT cast (v7): six jointed cartoon characters cut from the character sheets.
   Every limb is its own piece with a real pivot (shoulder, elbow, wrist, hip, knee, ankle), animated with the Web Animations API.
   The crew lives on every page: walks with swinging legs and arms, keeps its distance from the others, hops, waves, sleeps. */
(function(){
  var KT=window.KT=window.KT||{},C=KT.cast={};
  var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  if(ls('pf_motion')==='off')calm=true;
  var BASE='assets/cs/';
  var P={"nagm":{"head":[518,471],"crown":[529,363],"arm_l":[188,181],"arm_r":[190,180],"foot_l":[156,171],"foot_r":[156,170],"base":[248,156]},"omar":{"head":[278,430],"torso":[338,491],"pelvis":[344,280],"ua_l":[200,297],"fa_l":[281,289],"hand_l":[181,224],"ua_r":[279,295],"fa_r":[287,282],"hand_r":[203,212],"th_l":[208,388],"sh_l":[147,374],"shoe_l":[215,191],"th_r":[207,388],"sh_r":[140,374],"shoe_r":[215,191]},"dragon":{"head":[610,588],"wing_l":[440,339],"wing_r":[441,338],"tail":[453,391],"body":[445,490],"arm_l":[208,254],"arm_r":[176,282],"leg_l":[172,296],"leg_r":[222,318]},"hero":{"head":[273,411],"torso":[331,461],"pelvis":[349,289],"ua_l":[188,284],"fa_l":[101,271],"hand_l":[165,201],"ua_r":[189,284],"fa_r":[100,269],"hand_r":[165,200],"th_l":[198,355],"sh_l":[141,343],"shoe_l":[217,166],"th_r":[199,355],"sh_r":[134,343],"shoe_r":[217,166]},"lina":{"head":[317,439],"torso":[325,413],"pelvis":[327,269],"ua_l":[261,315],"fa_l":[170,297],"hand_l":[181,225],"ua_r":[261,317],"fa_r":[164,298],"hand_r":[201,213],"th_l":[191,409],"sh_l":[147,383],"shoe_l":[213,190],"th_r":[192,409],"sh_r":[147,383],"shoe_r":[213,191]},"ziad":{"head":[367,426],"torso":[350,495],"pelvis":[358,290],"ua_l":[199,296],"fa_l":[279,289],"hand_l":[227,151],"ua_r":[279,295],"fa_r":[288,282],"hand_r":[220,160],"th_l":[181,364],"sh_l":[139,368],"shoe_l":[229,152],"th_r":[181,364],"sh_r":[138,368],"shoe_r":[228,152]}};
  var AD={"hero":{"ua_l":{"p":[134.9,32.2],"e":[40.9,252.1],"a":-23.5},"ua_r":{"p":[53.2,32.3],"e":[147.4,252.1],"a":23.6},"fa_l":{"p":[57.3,27.6],"e":[48.9,242.8],"a":-2.2},"fa_r":{"p":[42.8,27.0],"e":[51.0,241.5],"a":2.2},"hand_l":{"p":[36.6,28.5],"a":28.6},"hand_r":{"p":[127.4,27.7],"a":-28.5}},"lina":{"ua_l":{"p":[209.6,40.8],"e":[42.1,276.6],"a":-34.8},"ua_r":{"p":[50.5,41.4],"e":[218.5,277.9],"a":34.8},"fa_l":{"p":[120.3,31.6],"e":[41.0,265.0],"a":-18.7},"fa_r":{"p":[50.1,31.3],"e":[121.3,266.1],"a":16.9},"hand_l":{"p":[144.7,29.2],"a":-30.9},"hand_r":{"p":[32.1,32.0],"a":40.0}},"ziad":{"ua_l":{"p":[137.9,32.7],"e":[53.6,261.8],"a":-20.3},"ua_r":{"p":[193.9,34.9],"e":[86.2,246.8],"a":-24.3},"fa_l":{"p":[53.0,46.9],"e":[234.0,234.3],"a":43.1},"fa_r":{"p":[47.2,56.5],"e":[244.3,208.1],"a":51.4},"hand_l":{"p":[23.7,106.3],"a":97.6},"hand_r":{"p":[24.5,121.3],"a":106.4}},"omar":{"ua_l":{"p":[138.9,33.9],"e":[54.1,262.9],"a":-20.4},"ua_r":{"p":[194.2,35.0],"e":[84.6,246.5],"a":-24.7},"fa_l":{"p":[53.9,46.6],"e":[236.2,233.4],"a":43.4},"fa_r":{"p":[46.7,57.1],"e":[244.7,207.8],"a":51.7},"hand_l":{"p":[144.7,28.6],"a":-31.1},"hand_r":{"p":[33.6,31.5],"a":40.2}}};
  var mobile=function(){return innerWidth<700};
  function rnd(a){return a[Math.random()*a.length|0]}
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  C.rnd=rnd;C.sleep=sleep;C.hidden=false;C.paused=false;

  var css='#kwc{position:fixed;inset:0;z-index:39;pointer-events:none;overflow:hidden}'+
   '.kc{position:absolute;left:0;bottom:6px;width:0;pointer-events:none;z-index:2}'+
   '.kc .up,.kc .fl,.kc .bd{position:absolute;left:0;top:0;width:0;height:100%}'+
   '.kc .bd{transform-origin:0 100%}'+
   '.kc .j{position:absolute;width:0;height:0;z-index:0}'+
   '.kc img{position:absolute;display:block;max-width:none;user-select:none;-webkit-user-drag:none;pointer-events:none}'+
   '.kc .hit{position:absolute;pointer-events:auto;cursor:pointer;touch-action:none;z-index:9}'+
   '.kc .sh{position:absolute;left:0;bottom:-3px;translate:-50% 0;height:9px;border-radius:50%;background:radial-gradient(#0009,#0000 72%);pointer-events:none}'+
   '.kc .bub{position:absolute;left:0;translate:-50% 0;min-width:90px;max-width:220px;width:max-content;background:#fff;color:#0d2748;border-radius:16px;padding:7px 12px;font:600 13px/1.7 "IBM Plex Sans Arabic",Tahoma,sans-serif;text-align:center;box-shadow:0 10px 28px #0005;transition:opacity .25s;pointer-events:none;z-index:12;direction:rtl}'+
   '.kc .bub::after{content:"";position:absolute;top:100%;left:calc(50% - 8px + var(--tx,0px));border:8px solid transparent;border-top-color:#fff;border-bottom:0}'+
   '.kc .bub.off{opacity:0}'+
   '.kcz{position:absolute;font:800 18px Tahoma,sans-serif;color:#cfe3ff;text-shadow:0 2px 6px #0008;pointer-events:none;animation:kcz 2.6s ease-out infinite;opacity:0}'+
   '@keyframes kcz{0%{opacity:0;transform:translate(0,0) scale(.6)}15%{opacity:1}100%{opacity:0;transform:translate(22px,-50px) scale(1.4) rotate(12deg)}}'+
   '@media print{#kwc{display:none!important}}';
  var st=document.createElement('style');st.textContent=css;document.head.append(st);

  /* ---------- lines ---------- */
  var SAL=['صلّوا على النبي ﷺ','اللهم صلّ وسلّم وبارك على سيدنا محمد ﷺ','صلّ على النبي ﷺ تتفرج','اللهم صلّ على سيدنا محمد وعلى آله وسلّم','عليه أفضل الصلاة والسلام ﷺ','صلّ على الحبيب ﷺ'];
  var LINES={
    hero:['يلا بينا نبدع! 🚀','الشغل الجامد جاي في السكة!','منوّرني يا بطل! 😄','كل لاب بيقرّبك من الهدف 💪','أنا فخور بيك! 🥹','محدش بيبدأ كبير، كلنا بدأنا بـ ping 😄'],
    lina:['الله عليك يا فنان! 🎨','التصميم ده حكاية! ✨','خد بريك قهوة وكمّل عظمة! ☕','إنت بتتحسّن كل يوم! 🌟'],
    ziad:['إحنا في ليفل الوحش النهاردة! 🎮','عاش أوي!','كمّل يا نجم، إحنا في ضهرك! 💥','تحدّي جديد، وهنكسبه! 🏆'],
    omar:['روّق بالك وابدأ! 😌','تركيز عالي وأفكار جامدة! 🎧','الجو هادي وملهم النهاردة ✨','خطوة صغيرة كل يوم تكفي'],
    dragon:['رررر! أنا بحميك 🐉','يلا نطير ونوصل! ✨','أجنحتي معاك في كل صفحة!'],
    nagm:['بووينغ! 🌟','هههه! 😆','أنا نجم! ⭐','ياي! 🎉']};
  C.LINES=LINES;C.SAL=SAL;
  var PAGE={index:'أهلاً بيك في موقعي! 👋',training:'غيّر حالة أي مهمة وهتتسجل في إنجازاتك ✅',quiz:'3 من 4 وتتسجل الإنجاز 🧠',helpdesk:'فكّر زي فني محترف: اسأل الأول! 🎧',tools:'جرّب حاسبة الـ Subnet 🧮',cv:'الـ CV بيتحدّث لوحده ✨',admin:'ضيف مشاريعك من هنا 📦',lab:'اكتب الأوامر زي الحقيقي ⌨️',notes:'الملاحظات دي اتعلمتها بإيدي 📝',world:'ده عالمنا! 🏠'};
  var page=(location.pathname.split('/').pop()||'index.html').replace('.html','')||'index';
  C.pageLine=function(){return PAGE[page]||PAGE.index};

  /* ---------- building a character ---------- */
  function raw(kind){
    var p=P[kind];
    if(kind==='nagm')return {H:540+200};
    if(kind==='dragon')return {H:1210};
    var T=p.torso,Pe=p.pelvis,Hd=p.head,th=p.th_l,sh=p.sh_l,sf=p.shoe_l;
    var top=40-Hd[1],hip=T[1]-55+Pe[1]*.78;
    return {top:top,hip:hip,H:hip+th[1]*.8+sh[1]*.84+sf[1]*.88-top};
  }
  var SIZE={hero:1,lina:.95,ziad:.97,omar:1.04};
  C.make=function(kind,px){
    var a={rest:{},kind:kind,pet:kind==='nagm'||kind==='dragon',fly:kind==='dragon',dir:1,x:0,up:0,cur:{},ja:{},loops:[],J:{},busy:false,hold:false};
    var R=raw(kind),K=px/R.H,p=P[kind];a.K=K;a.H=px;a.w=px*(a.pet?.8:.62);
    var el=document.createElement('div');el.className='kc';el.style.height=px+'px';
    var sh=document.createElement('div');sh.className='sh';sh.style.width=(px*(a.pet?.7:.5))+'px';
    var up=document.createElement('div');up.className='up';var fl=document.createElement('div');fl.className='fl';var bd=document.createElement('div');bd.className='bd';
    el.append(sh,up);up.append(fl);fl.append(bd);
    var hit=document.createElement('div');hit.className='hit';hit.style.cssText='left:'+(-px*.22)+'px;top:'+(px*.05)+'px;width:'+(px*.44)+'px;height:'+(px*.92)+'px';up.append(hit);
    var b=document.createElement('div');b.className='bub off';el.append(b);
    a.el=el;a.up_=up;a.fl=fl;a.bd=bd;a.hit=hit;a.b=b;a.sh=sh;
    var oy=0;
    function J(parent,name,x,y,z){var j=document.createElement('div');j.className='j';j.style.left=(x*K)+'px';j.style.top=(((parent===bd)?(y-oy):y)*K)+'px';if(z!=null)j.style.zIndex=z;parent.append(j);if(name)a.J[name]=j;return j}
    function S(j,part,px_,py_,o){var s=p[part],im=new Image();im.src=BASE+kind+'/'+part+'.webp';im.draggable=false;im.alt='';
      var w=s[0]*K*(o&&o.s||1),h=s[1]*K*(o&&o.s||1);
      im.style.cssText='left:'+(-px_*K*(o&&o.s||1))+'px;top:'+(-py_*K*(o&&o.s||1))+'px;width:'+w+'px;height:'+h+'px';
      if(o&&o.flip)im.style.transform='scaleX(-1)',im.style.transformOrigin='50% 50%';
      if(o&&o.z!=null)im.style.zIndex=o.z;j.append(im);return im}
    if(!a.pet){
      var T=p.torso,Pe=p.pelvis,Hd=p.head;oy=R.top;
      var fxs={l:.55,r:.45},hasFa=!!p.fa_l&&kind!=='omar'&&kind!=='ziad';
      /* legs */
      ['l','r'].forEach(function(s){var sx=s==='l'?-1:1,th=p['th_'+s],sh2=p['sh_'+s],sf=p['shoe_'+s];
        var hip=J(bd,'h'+s,sx*Pe[0]*.23,R.hip,1);S(hip,'th_'+s,th[0]*.5,th[1]*.10);
        var knee=J(hip,'k'+s,0,th[1]*.8,-1);S(knee,'sh_'+s,sh2[0]*.5,sh2[1]*.10);
        var ank=J(knee,'a'+s,0,sh2[1]*.84,-1);S(ank,'shoe_'+s,sf[0]*fxs[s],sf[1]*.12)});
      var pel=J(bd,null,0,T[1]-55,2);S(pel,'pelvis',Pe[0]/2,0);
      var tor=J(bd,null,0,0,3);S(tor,'torso',T[0]/2,0);
      a.mouthY=Hd[1]*.66*K;var hd=J(bd,'hd',0,40-18,4);S(hd,'head',Hd[0]/2,Hd[1]-18);
      /* arms: pivots and rest angles were measured from the sheet pieces so the arms hang straight */
      var AD_=AD[kind],tube=(kind==='omar'||kind==='ziad'),rest={};
      ['l','r'].forEach(function(s){var sx=s==='l'?-1:1,uk=tube?'ua_l':'ua_'+s,ua=p[uk],ud=AD_[uk],flip=tube&&s==='r';
        var upx=ud.p[0],uex=ud.e[0],uaa=ud.a;if(flip){upx=ua[0]-upx;uex=ua[0]-uex;uaa=-uaa}
        var shj=J(bd,'s'+s,sx*(T[0]*.5-14),T[1]*.08,5);S(shj,uk,upx,ud.p[1],{flip:flip});rest['s'+s]=uaa;
        var hd2=AD_['hand_'+s];
        if(!tube){var fd=AD_['fa_'+s],ej=J(shj,'e'+s,uex-upx,ud.e[1]-ud.p[1],-1);S(ej,'fa_'+s,fd.p[0],fd.p[1]);rest['e'+s]=fd.a-uaa;
          var wj=J(ej,'w'+s,fd.e[0]-fd.p[0],fd.e[1]-fd.p[1],-1);S(wj,'hand_'+s,hd2.p[0],hd2.p[1]);rest['w'+s]=hd2.a-fd.a}
        else{var ej2=J(shj,'e'+s,uex-upx,ud.e[1]-ud.p[1],-1);var wj2=J(ej2,'w'+s,0,0,-1);S(wj2,'hand_'+s,hd2.p[0],hd2.p[1]);rest['w'+s]=hd2.a-uaa}});
      a.rest=rest;a.arm={};
      ['l','r'].forEach(function(s){var sx=s==='l'?-1:1,uk=tube?'ua_l':'ua_'+s,ud=AD_[uk],Lu=Math.hypot(ud.e[0]-ud.p[0],ud.e[1]-ud.p[1])*K,Lf=tube?p['hand_'+s][1]*.55*K:Math.hypot(AD_['fa_'+s].e[0]-AD_['fa_'+s].p[0],AD_['fa_'+s].e[1]-AD_['fa_'+s].p[1])*K+p['hand_'+s][1]*.25*K;a.arm[s]={sx:sx*(T[0]*.5-14)*K,sy:(T[1]*.08-oy)*K,Lu:Lu,Lf:Lf}});
      a.hipY=R.hip-oy;
    }else if(kind==='nagm'){
      oy=-200;var h=p.head,s=.6;
      ['l','r'].forEach(function(sd){var sx=sd==='l'?-1:1,ft=p['foot_'+sd];var j=J(bd,'f'+sd,sx*h[0]*.2,h[1]*.80,1);S(j,'foot_'+sd,ft[0]*.5,ft[1]*.2)});
      ['l','r'].forEach(function(sd){var sx=sd==='l'?-1:1,ar=p['arm_'+sd];var j=J(bd,'s'+sd,sx*h[0]*.46,h[1]*.56,0);S(j,'arm_'+sd,ar[0]*(sd==='l'?.77:.25),ar[1]*.27)});
      var hb=J(bd,'hd',0,h[1]*.5,2);S(hb,'head',h[0]/2,h[1]*.5);
      var cj=J(hb,'cr',0,-h[1]*.5+50,3);S(cj,'crown',p.crown[0]/2*1,p.crown[1]*.82,{s:.62});
    }else{
      oy=-525;var bo=p.body,hh=p.head;
      var wl=J(bd,'wl',bo[0]*.10,bo[1]*.22,-1);S(wl,'wing_l',p.wing_l[0]*.88,p.wing_l[1]*.83);
      var wr=J(bd,'wr',bo[0]*.92,bo[1]*.28,-1);S(wr,'wing_r',p.wing_r[0]*.11,p.wing_r[1]*.83);
      var tl=J(bd,'tl',bo[0]*.84,bo[1]*.78,-1);S(tl,'tail',p.tail[0]*.10,p.tail[1]*.72);
      var lg=['l','r'].forEach(function(sd){var j=J(bd,'h'+sd,bo[0]*(sd==='l'?.34:.66),bo[1]*.86,-1);S(j,'leg_'+sd,p['leg_'+sd][0]*.5,p['leg_'+sd][1]*.15)});
      var body=J(bd,null,0,0,1);S(body,'body',0,0);
      ['l','r'].forEach(function(sd){var j=J(bd,'s'+sd,bo[0]*(sd==='l'?.2:.76),bo[1]*.46,2);S(j,'arm_'+sd,p['arm_'+sd][0]*(sd==='l'?.55:.45),p['arm_'+sd][1]*.12)});
      var hj=J(bd,'hd',bo[0]*.30,bo[1]*.06+10,3);S(hj,'head',hh[0]*.46,hh[1]*.95);
    }
    Object.keys(a.rest).forEach(function(n){a.J[n].style.rotate=a.rest[n]+'deg';a.cur[n]=a.rest[n]});
    return a;
  };

  /* ---------- pose tween & loops ---------- */
  function setJ(a,pose,ms,ease){var ps=[];Object.keys(pose).forEach(function(n){var j=a.J[n];if(!j)return;
    var from=a.cur[n]||0,to=pose[n]+(a.rest[n]||0);a.cur[n]=to;if(a.ja[n]){a.ja[n].cancel();delete a.ja[n]}
    if(!ms||calm){j.style.rotate=to+'deg';return}
    var an=j.animate([{rotate:from+'deg'},{rotate:to+'deg'}],{duration:ms,easing:ease||'ease-in-out',fill:'forwards'});a.ja[n]=an;
    ps.push(an.finished.then(function(){j.style.rotate=to+'deg';an.cancel();if(a.ja[n]===an)delete a.ja[n]},function(){}))});
    return Promise.all(ps)}
  C.setJ=setJ;
  function loopStop(a,quick){var ps=[];
    a.loops.forEach(function(an){try{an.cancel()}catch(e){}});a.loops=[];
    a.bd.style.translate='';a.bd.style.rotate='';a.bd.style.scale='';
    return}
  function L(a,n,kf,T,delay){var j=n==='_bd'?a.bd:a.J[n];if(!j)return;
    var rs=a.rest[n]||0,f=kf.map(function(v){return n==='_bd'?v:{rotate:(v+rs)+'deg',easing:'ease-in-out'}});
    var an=j.animate(f,{duration:T,iterations:Infinity,delay:delay||0});a.loops.push(an)}
  function stopLoops(a){
    /* ease the joints back to the neutral pose */
    var names=Object.keys(a.J),from={};
    names.forEach(function(n){var r=getComputedStyle(a.J[n]).rotate;from[n]=r&&r!=='none'?parseFloat(r)||0:0});
    loopStop(a);
    names.forEach(function(n){a.cur[n]=from[n];a.J[n].style.rotate=from[n]+'deg'});
    if(!a.keepPose)return setJ(a,zero(a),180);return Promise.resolve()}
  function zero(a){var z={};Object.keys(a.J).forEach(function(n){z[n]=0});return z}
  C.stopLoops=stopLoops;

  function walkLoop(a,fast){
    if(a.mode==='walk'&&a.fast===fast)return;if(a.mode)loopStop(a);
    a.mode='walk';a.fast=fast;if(calm)return;
    var T=fast?440:660,H=a.H;
    if(a.kind==='nagm'){
      a.loops.push(a.bd.animate([{transform:'translateY(0) scale(1.12,.88)'},{transform:'translateY('+(-H*.22)+'px) scale(.92,1.1)',offset:.45},{transform:'translateY(0) scale(1.12,.88)'}],{duration:fast?420:560,iterations:Infinity,easing:'ease-in-out'}));
      L(a,'sl',[-30,40,-30],fast?420:560);L(a,'sr',[30,-40,30],fast?420:560);L(a,'fl',[8,-8,8],fast?420:560);L(a,'fr',[-8,8,-8],fast?420:560);return}
    if(a.kind==='dragon'){
      L(a,'wl',[-30,28,-30],fast?260:340);L(a,'wr',[30,-28,30],fast?260:340);L(a,'tl',[-14,14,-14],900);L(a,'sl',[-8,8,-8],700);L(a,'sr',[8,-8,8],700);L(a,'hl',[6,-6,6],700);L(a,'hr',[-6,6,-6],700);
      a.loops.push(a.bd.animate([{rotate:'7deg'},{rotate:'9deg'}],{duration:500,direction:'alternate',iterations:Infinity,easing:'ease-in-out'}));return}
    var hip=[-24,0,24,0,-24],knee=[6,10,30,62,6],ank=hip.map(function(h,i){return -.5*(h+knee[i])}),arm=hip.map(function(h){return -h*.8}),elb=[-8,-12,-30,-12,-8];
    ['l','r'].forEach(function(s,i){var d=i?-T/2:0;
      L(a,'h'+s,hip,T,d);L(a,'k'+s,knee,T,d);L(a,'a'+s,ank,T,d);L(a,'s'+s,arm,T,d);L(a,'e'+s,elb,T,d)});
    var bob=H*.022;
    a.loops.push(a.bd.animate([{translate:'0 0'},{translate:'0 '+(-bob)+'px'},{translate:'0 0'},{translate:'0 '+(-bob)+'px'},{translate:'0 0'}],{duration:T,iterations:Infinity,easing:'ease-in-out'}));
    a.loops.push(a.bd.animate([{rotate:'-1.4deg'},{rotate:'1.4deg'},{rotate:'-1.4deg'}],{duration:T,iterations:Infinity,easing:'ease-in-out'}));
    L(a,'hd',[1.6,-1.6,1.6],T)}
  function idleLoop(a){
    if(a.mode==='idle')return;if(a.mode)loopStop(a);a.mode='idle';if(calm)return;
    var d=Math.random()*800;
    a.loops.push(a.bd.animate([{scale:'1 1'},{scale:a.kind==='nagm'?'1.04 .95':'1.012 1.02'}],{duration:1700+Math.random()*500,direction:'alternate',iterations:Infinity,easing:'ease-in-out',delay:-d}));
    if(a.kind==='dragon'){L(a,'wl',[-18,18,-18],420);L(a,'wr',[18,-18,18],420);L(a,'tl',[-12,12,-12],1300);L(a,'sl',[-4,4,-4],1500);L(a,'sr',[4,-4,4],1500);
      a.loops.push(a.up_.animate([{translate:'0 0'},{translate:'0 -9px'}],{duration:1500,direction:'alternate',iterations:Infinity,easing:'ease-in-out'}))}
    else if(a.kind==='nagm'){L(a,'sl',[-6,6,-6],1500);L(a,'sr',[6,-6,6],1500)}
    else{L(a,'sl',[2,-2,2],2600);L(a,'sr',[-2,2,-2],2600);L(a,'hd',[1,-1,1],3200)}}
  C.idle=function(a){if(a.hold)return a;a.mode&&a.mode!=='idle'&&stopLoops(a);a.mode=null;idleLoop(a);return a};
  C.walkLoop=walkLoop;C.stopWalk=function(a){if(a.mode==='walk'){stopLoops(a);a.mode=null}idleLoop(a)};
  function setX(a){a.el.style.transform='translateX('+a.x+'px)'}
  C.place=function(a,x,y){a.x=x;a.up=y||0;if(a.up_)a.up_.style.top=(-a.up)+'px';setX(a);if(a.sh)a.sh.style.opacity=a.up?Math.max(.35,1-a.up/260):1;b2(a)};
  function b2(a){a.b.style.bottom=(a.H+a.up+10)+'px'}
  C.face=function(a,d){a.dir=d;a.fl.style.scale=d<0?'-1 1':'1 1'};

  /* ---------- speech ---------- */
  C.say=function(a,text,ms){
    clearTimeout(a.bh);b2(a);a.b.textContent=text;a.b.style.translate='-50% 0';a.b.classList.remove('off');
    var r=a.b.getBoundingClientRect(),dx=0;if(r.left<8)dx=8-r.left;else if(r.right>innerWidth-8)dx=innerWidth-8-r.right;
    a.b.style.translate='calc(-50% + '+dx+'px) 0';a.b.style.setProperty('--tx',(-dx)+'px');
    if(!calm&&a.J.hd){var hj=a.J.hd;if(a.ja.hd)a.ja.hd.cancel();if(a.mode==='walk'||a.talk)return a.bh=setTimeout(function(){a.b.classList.add('off')},ms||3400),a;
      a.talk=hj.animate([{rotate:'-3deg'},{rotate:'3deg'}],{duration:240,direction:'alternate',iterations:Math.max(4,Math.round((ms||3400)/700)),easing:'ease-in-out'});
      a.talk.finished.then(function(){a.talk=null},function(){a.talk=null})}
    a.bh=setTimeout(function(){a.b.classList.add('off')},ms||3400);return a};

  /* ---------- gestures ---------- */
  function free(a){if(a.hold||a.mode==='walk'||a.mode==='dance'||a.mode==='sleep'||a.mode==='scene')return false;if(a.mode){stopLoops(a);a.mode=null}return true}
  function back(a){if(!a.goal&&!a.hold&&!a.mode)C.idle(a)}
  C.hop=function(a,h){h=h||a.H*.2;if(a.hold)return Promise.resolve();
    var fr=free(a);
    if(!a.pet&&fr){setJ(a,{hl:-18,hr:-18,kl:40,kr:40,al:-20,ar:-20,sl:30,sr:-30},180)}
    var an=a.bd.animate([{transform:'translateY(0) scale(1.07,.9)'},{transform:'translateY('+(-h)+'px) scale(.96,1.07)',offset:.5},{transform:'translateY(0) scale(1.07,.9)',offset:.86},{transform:'none'}],{duration:620,easing:'ease-out'});
    return an.finished.then(function(){if(fr){if(!a.pet)setJ(a,zero(a),200);back(a)}},function(){})};
  C.wave=function(a){if(a.pet)return C.hop(a);if(!free(a))return Promise.resolve();a.mode='gest';
    return setJ(a,{sr:-150,er:-30,sl:6},320).then(function(){
      var rr=a.rest.er||0,an=a.J.er.animate([{rotate:(-30+rr)+'deg'},{rotate:(-75+rr)+'deg'},{rotate:(-30+rr)+'deg'}],{duration:420,iterations:5,easing:'ease-in-out'});a.loops.push(an);
      return an.finished.catch(function(){})}).then(function(){return setJ(a,{sr:0,er:0,sl:0},320)}).then(function(){a.mode=null;back(a)})};
  C.cheer=function(a){if(a.pet)return C.hop(a,a.H*.3);if(!free(a))return Promise.resolve();a.mode='gest';
    setJ(a,{sl:160,sr:-160,el:-10,er:10},260);var an=a.bd.animate([{transform:'translateY(0) scale(1.07,.9)'},{transform:'translateY('+(-a.H*.22)+'px) scale(.96,1.07)',offset:.5},{transform:'none'}],{duration:620,easing:'ease-out'});
    return an.finished.then(function(){return sleep(500)}).then(function(){return setJ(a,zero(a),260)}).then(function(){a.mode=null;back(a)},function(){a.mode=null})};
  C.dance=function(a,ms){if(calm)return Promise.resolve();
    ms=ms||3600;
    if(a.mode)stopLoops(a);a.mode='dance';
    if(a.pet){var an=a.bd.animate([{transform:'rotate(-8deg) scale(1.06,.94)'},{transform:'translateY('+(-a.H*.16)+'px) rotate(8deg) scale(.95,1.08)'},{transform:'rotate(-8deg) scale(1.06,.94)'}],{duration:520,iterations:Math.ceil(ms/520),easing:'ease-in-out'});return an.finished.then(function(){a.mode=null;C.idle(a)},function(){})}
    var T=560;L(a,'sl',[40,150,40],T);L(a,'sr',[-150,-40,-150],T);L(a,'el',[-20,-50,-20],T);L(a,'er',[20,50,20],T);
    L(a,'hl',[-10,6,-10],T);L(a,'hr',[6,-10,6],T);L(a,'kl',[20,6,20],T);L(a,'kr',[6,20,6],T);L(a,'hd',[6,-6,6],T);
    a.loops.push(a.bd.animate([{transform:'translateY(0) rotate(-3deg)'},{transform:'translateY('+(-a.H*.05)+'px) rotate(3deg)'},{transform:'translateY(0) rotate(-3deg)'}],{duration:T,iterations:Infinity,easing:'ease-in-out'}));
    return sleep(ms).then(function(){a.mode=null;stopLoops(a);C.idle(a)})};
  C.sleepZ=function(a,on){
    if(!on){if(a.zz){a.zz.forEach(function(z){z.remove()});a.zz=null}return}
    if(a.zz)return;a.zz=[];for(var i=0;i<3;i++){var z=document.createElement('div');z.className='kcz';z.textContent='Z';z.style.left=(a.H*.28)+'px';z.style.bottom=(a.H*.6+a.up)+'px';z.style.animationDelay=(i*.85)+'s';z.style.fontSize=(13+i*4)+'px';a.el.append(z);a.zz.push(z)}};
  C.sleep=function(a,on){
    if(on){if(a.sleeping)return;a.sleeping=true;if(a.mode)stopLoops(a);a.mode='sleep';
      var an=a.bd.animate([{transform:'none'},{transform:'translateY('+(a.H*.04)+'px) scale(1.1,.78)'}],{duration:700,fill:'forwards',easing:'ease-out'});a.loops.push(an);
      if(!calm)a.loops.push(a.bd.animate([{scale:'1 1'},{scale:'1.03 1.05'}],{duration:1900,direction:'alternate',iterations:Infinity,easing:'ease-in-out'}));
      a.bd.style.filter='brightness(.85)';C.sleepZ(a,true)}
    else{if(!a.sleeping)return;a.sleeping=false;a.mode=null;loopStop(a);a.bd.style.filter='';C.sleepZ(a,false);C.hop(a);C.idle(a)}};

  /* ---------- moving: one loop keeps the walking, the distance between characters and the dragon's flight ---------- */
  var crew=[],layer=null,last=0,MINSEP=function(){return mobile()?66:92};
  function grounded(a){return !a.fly&&!a.dead&&!a.hidden}
  function minD(a,o){return Math.max(MINSEP(),(a.w+o.w)*.62)}
  C.walk=function(a,x,fast,must){
    if(a.goalRes)a.goalRes();
    return new Promise(function(res){a.goal={x:x,fast:!!fast,must:!!must,blocked:0};a.goalRes=res;a.mode!=='walk'&&walkLoop(a,!!fast);if(a.goal)a.goal.fast=!!fast;
      if(calm){a.x=x;setX(a);a.goal=null;a.goalRes=null;res()}})};
  function arrive(a){var r=a.goalRes;a.goal=null;a.goalRes=null;if(a.mode==='walk'){stopLoops(a);a.mode=null;idleLoop(a)}if(r)r()}
  function tick(t){
    var dt=Math.min(.05,(t-last)/1000||0);last=t;
    if(!document.hidden&&!C.hidden&&!calm){
      var hero=C.hero;
      crew.forEach(function(a){
        if(a.dead||a.hold)return;
        if(a.fly){ /* the dragon floats beside the hero */
          var tx=a.goal?a.goal.x:(hero?hero.x+(a.side||1)*(hero.H*.78):a.x);if(hero&&!a.goal&&hero.hold)tx=hero.x;
          tx=clamp(tx,a.H*.4,innerWidth-a.H*.4);var dx=tx-a.x;
          if(Math.abs(dx)>6){var v=(a.goal&&a.goal.fast?230:130)*dt,s=dx>0?1:-1;a.x+=s*Math.min(Math.abs(dx),v);if(a.dir!==s)C.face(a,s);if(a.mode!=='walk')walkLoop(a,false)}
          else{if(a.mode==='walk'){stopLoops(a);a.mode=null;idleLoop(a)}if(a.goal)arrive(a)}
          var uy=(hero?hero.H*.95:a.H*.55)+Math.sin(t/700+a.phase)*8;a.up=uy;a.up_.style.top=(-uy)+'px';a.sh.style.opacity=.45;
          setX(a);b2(a);return}
        if(!a.goal)return;
        var g=a.goal,dx=g.x-a.x;
        if(Math.abs(dx)<3){arrive(a);return}
        var s=dx>0?1:-1,sp=(a.kind==='nagm'?(g.fast?190:105):(g.fast?170:96))*(mobile()?.8:1)*dt,nx=a.x+s*Math.min(Math.abs(dx),sp),blk=null;
        var ghost=a.ghost&&a.ghost>performance.now();
        for(var i=0;i<crew.length&&!ghost;i++){var o=crew[i];if(o===a||!grounded(o))continue;
          var d=Math.abs(nx-o.x),m=minD(a,o)*(o.sceneW?o.sceneW:1);
          if(o.sceneW){m=o.sceneW}
          if(d<m&&Math.abs(o.x-nx)<Math.abs(o.x-a.x)){blk=o;break}}
        if(blk&&g.must){g.blocked+=dt;if(g.blocked>.6){a.ghost=performance.now()+1300;C.hop(a,a.H*.3);blk=null}}
        if(blk){
          g.blocked+=dt;if(a.mode==='walk'&&!a.meeting){stopLoops(a);a.mode=null;idleLoop(a);meet(a,blk)}
          if(g.blocked>2.2){if(g.must&&!blk.busy&&!blk.sceneW){var pushTo=blk.x+(blk.x>=a.x?1:-1)*(minD(a,blk)+40);blk.goal={x:clamp(pushTo,40,innerWidth-40),fast:true,must:false,blocked:0};blk.goalRes=blk.goalRes||function(){};walkLoop(blk,true)}
            else if(!g.must){arrive(a);return}
            if(g.blocked>4.5){a.x=nx;setX(a);g.blocked=0}}
          return}
        if(a.meeting&&!blk)a.meeting=false;g.blocked=0;
        if(a.mode!=='walk')walkLoop(a,g.fast);else if(a.fast!==g.fast)walkLoop(a,g.fast);
        a.x=nx;if(a.dir!==s)C.face(a,s);setX(a)}
      );
    }
    requestAnimationFrame(tick)}
  function meet(a,o){a.meeting=true;if(o.goal||o.busy||o.hold||o.sleeping||Math.random()<.35)return;
    C.face(a,o.x>a.x?1:-1);if(!o.pet&&!o.fly)C.face(o,a.x>o.x?1:-1);
    if(!calm&&Math.random()<.6){C.say(a,rnd(LINES[a.kind]),2200);setTimeout(function(){if(!o.busy&&!o.goal)C.say(o,rnd(['أهلاً! 👋','يا هلا!','صلّ على النبي ﷺ','ههه 😄']),1800)},900)}}

  /* ---------- wandering brain ---------- */
  function pickSpot(a){var W=innerWidth,m=a.H*.5,best=null,bd=-1;
    for(var i=0;i<10;i++){var x=m+Math.random()*(W-2*m),md=1e9;crew.forEach(function(o){if(o!==a&&grounded(o)){var d=Math.abs(x-o.x);if(d<md)md=d}});
      var sc=Math.min(md,200)+Math.random()*60;if(sc>bd){bd=sc;best=x}}
    return best}
  C.pickSpot=pickSpot;
  function decide(a){
    var r=Math.random();
    if(a.sleeping){if(r<.18)C.sleep(a,false);return}
    if(a.kind==='dragon'){if(r<.3){C.say(a,rnd(LINES.dragon),2400)}else if(r<.5){C.hop(a,a.H*.12)}else if(r<.7){a.side=-(a.side||1)}return}
    if(a.kind==='nagm'){if(r<.55){C.walk(a,pickSpot(a)||a.x,false)}else if(r<.78){C.hop(a,a.H*.4)}else if(r<.9){C.say(a,rnd(LINES.nagm),1800);C.hop(a,a.H*.3)}else C.sleep(a,true);return}
    if(r<.52)C.walk(a,pickSpot(a)||a.x,Math.random()<.2);
    else if(r<.66)C.wave(a);
    else if(r<.76)C.hop(a);
    else if(r<.9)C.say(a,rnd(LINES[a.kind]),2800);
    else C.cheer(a)}
  function brain(a){
    setTimeout(function(){
      if(!a.dead&&!a.busy&&!a.hold&&!C.paused&&!C.hidden&&!document.hidden&&!a.goal&&!a.sceneW&&!calm){try{decide(a)}catch(e){console.log('CASTERR',e)}}
      if(!a.dead)brain(a)},2000+Math.random()*4000)}


  /* two-bone IK: where do the shoulder and elbow have to turn so the hand reaches (tx,ty)? (px, from the character's centre / top) */
  C.ik=function(a,side,tx,ty){var A=a.arm&&a.arm[side];if(!A)return null;var dx=tx-A.sx,dy=ty-A.sy,Lu=A.Lu,Lf=A.Lf,D=clamp(Math.hypot(dx,dy),Math.abs(Lu-Lf)+.5,Lu+Lf-.5),R=Math.PI/180;
    function ang(x,y){return Math.atan2(-x,y)/R}
    var base=ang(dx,dy),al=Math.acos(clamp((Lu*Lu+D*D-Lf*Lf)/(2*Lu*D),-1,1))/R,best=null;
    [-1,1].forEach(function(sg){var t1=base+sg*al,ex=A.sx-Lu*Math.sin(t1*R),ey=A.sy+Lu*Math.cos(t1*R);if(!best||ey>best.ey)best={t1:t1,ex:ex,ey:ey}});
    return {s:best.t1,e:ang(tx-best.ex,ty-best.ey)-best.t1}};
  C.reach=function(a,side,tx,ty,ms){var r=C.ik(a,side,tx,ty);if(!r)return Promise.resolve();var p={};p['s'+side]=r.s;p['e'+side]=r.e;p['w'+side]=0;return setJ(a,p,ms==null?300:ms)};
  /* loop the hand over a list of points [x,y] (a stirring circle, typing...) */
  C.reachLoop=function(a,side,pts,T,iter){var ks=[],ke=[],rs=a.rest['s'+side]||0,re=a.rest['e'+side]||0;
    pts.forEach(function(q){var r=C.ik(a,side,q[0],q[1]);ks.push({rotate:(r.s+rs)+'deg',easing:'ease-in-out'});ke.push({rotate:(r.e+re)+'deg',easing:'ease-in-out'})});
    ks.push(ks[0]);ke.push(ke[0]);
    var x=a.J['s'+side].animate(ks,{duration:T,iterations:iter||Infinity}),y=a.J['e'+side].animate(ke,{duration:T,iterations:iter||Infinity});a.loops.push(x,y);return [x,y]};
  C.scene=function(a,on){if(on){a.busy=true;a.goal=null;if(a.goalRes){a.goalRes();a.goalRes=null}if(a.mode)loopStop(a);a.mode='scene';a.hold=false}else{a.busy=false;loopStop(a);a.mode=null;setJ(a,zero(a),200);C.idle(a)}};
  C.layerEl=function(){return layer};
  /* send everybody who stands in [x-w, x+w] a little way off, so a set piece has room */
  C.clear=function(x,w,except){crew.forEach(function(o){if(o===except||!grounded(o)||o.hold||o.busy)return;
    if(Math.abs(o.x-x)<w){var dir=o.x<x?-1:1,to=clamp(x+dir*(w+50),40,innerWidth-40);if(to===40||to===innerWidth-40)to=clamp(x-dir*(w+50),40,innerWidth-40);C.walk(o,to,true)}})};

  /* ---------- the crew ---------- */
  C.crew=function(){return crew};
  function mk(kind,px,x){var a=C.make(kind,px);a.phase=Math.random()*6;a.side=Math.random()<.5?-1:1;layer.append(a.el);C.place(a,x);crew.push(a);C.idle(a);bind(a);return a}
  function bind(a){
    var dn=false,moved=false,sx=0,sy=0,sc=0;
    a.hit.addEventListener('pointerdown',function(e){dn=true;moved=false;sx=e.clientX;sy=e.clientY;a.hit.setPointerCapture&&a.hit.setPointerCapture(e.pointerId)});
    a.hit.addEventListener('pointermove',function(e){if(!dn)return;if(!moved&&Math.hypot(e.clientX-sx,e.clientY-sy)<8)return;
      if(!moved){moved=true;a.hold=true;a.goal=null;if(a.goalRes){a.goalRes();a.goalRes=null}if(a.mode)stopLoops(a);a.mode=null;
        if(!a.pet)setJ(a,{sl:150,sr:-150,hl:6,hr:-6,kl:10,kr:10},200);C.say(a,rnd(['نزّلني! 😂','هههه إيه ده!','وااو بطير!']),1400)}
      a.x=clamp(e.clientX,a.H*.3,innerWidth-a.H*.3);var lift=Math.max(0,innerHeight-6-e.clientY-a.H*.5);a.up=lift;a.up_.style.top=(-lift)+'px';setX(a);b2(a);a.fl.style.rotate=clamp((e.clientX-sx)*.05,-14,14)+'deg'});
    function up(){if(!dn)return;dn=false;
      if(!moved){C.hop(a);var ls2=a.kind==='hero'||a.kind==='lina'||a.kind==='ziad'||a.kind==='omar';C.say(a,rnd(LINES[a.kind].concat(a.kind==='hero'?[C.pageLine()]:[])),3000);if(a.kind==='hero'&&KT.world&&KT.world.onPoke)KT.world.onPoke(a);return}
      a.fl.style.rotate='';var fall=a.up,an=a.up_.animate([{top:(-a.up)+'px'},{top:'0px',easing:'ease-in'}],{duration:Math.max(200,fall*3),fill:'forwards'});
      an.finished.then(function(){a.up=0;a.up_.style.top='0px';an.cancel();a.hold=false;if(a.fly){a.up=a.H*.55}else{C.hop(a,a.H*.1)}setJ(a,zero(a),220).then(function(){C.idle(a)});C.say(a,'شكراً! 😅',1600)},function(){a.hold=false})}
    a.hit.addEventListener('pointerup',up);a.hit.addEventListener('pointercancel',up)}

  C.hide=function(on){C.hidden=!!on;if(layer)layer.style.display=on?'none':''};
  C.announce=function(text,who){
    var c=crew.filter(function(a){return !a.dead&&!a.busy&&!a.sleeping});if(!c.length)return;
    var a=who&&crew.indexOf(who)>-1?who:rnd(c.filter(function(x){return !x.pet})||c)||c[0];
    a.goal=null;if(a.goalRes){a.goalRes();a.goalRes=null}if(a.mode==='walk'){stopLoops(a);a.mode=null;idleLoop(a)}
    C.hop(a);C.say(a,text,4200);
    crew.forEach(function(o){if(o!==a&&!o.busy&&!o.pet&&Math.random()<.6){C.face(o,a.x>o.x?1:-1);setTimeout(function(){C.hop(o,o.H*.1)},500+Math.random()*900)}});
    return a};
  /* double-click on an empty spot: everybody runs to the cursor and stands in a tidy row */
  C.gather=function(x){
    var g=crew.filter(function(a){return grounded(a)&&!a.hold});if(!g.length)return;
    g.sort(function(a,b){return a.x-b.x});var gap=MINSEP()+8,x0=clamp(x-(g.length-1)*gap/2,30,innerWidth-30-(g.length-1)*gap);
    g.forEach(function(a,i){a.sleeping&&C.sleep(a,false);C.walk(a,x0+i*gap,true,true).then(function(){C.face(a,x>a.x?1:-1);C.hop(a,a.H*.12);if(Math.random()<.7)C.say(a,rnd(LINES[a.kind]),2400)})});
    crew.filter(function(a){return a.fly}).forEach(function(a){C.walk(a,x,true)})};
  function dbl(e){if(C.hidden)return;var t=e.target;if(t.closest&&t.closest('a,button,input,textarea,select,summary,label,[contenteditable],#kwmenu,#chatbox,.cvpaper,pre,code'))return;C.gather(e.clientX)}

  var SET=['hero','lina','ziad','omar','dragon','nagm'];
  C.boot=function(){
    if(layer)return;
    layer=document.createElement('div');layer.id='kwc';document.body.append(layer);
    var m=mobile(),W=innerWidth;
    var kinds=m?['hero','lina','nagm','dragon']:SET,pxH=m?112:168;
    var slots=kinds.length,i=0;
    kinds.forEach(function(k){var px=k==='dragon'?pxH*.78:k==='nagm'?pxH*.42:pxH*(SIZE[k]||1);
      var x=(i+.7)/(slots+.4)*W;i++;var a=mk(k,px,x);if(k==='hero')C.hero=a;brain(a)});
    document.addEventListener('dblclick',dbl);
    requestAnimationFrame(function(t){last=t;tick(t)});
    addEventListener('resize',function(){crew.forEach(function(a){if(a.x>innerWidth-30){a.x=innerWidth-40;setX(a)}})});
    setTimeout(function(){var h=C.hero;if(h){C.wave(h);C.say(h,C.pageLine(),3600)}},900);
    if(KT.world&&KT.world.attach)KT.world.attach(C)};
  var preload=['hero','lina','ziad','omar','dragon','nagm'];
  function pre(){preload.forEach(function(k){Object.keys(P[k]).forEach(function(n){var i=new Image();i.src=BASE+k+'/'+n+'.webp'})})}
  C.sizeOf=function(kind){return SIZE[kind]||1};
  function auto(){if(document.body&&document.body.dataset.nocrew==='1'){return}C.boot()}
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',function(){auto()});else auto();
})();
