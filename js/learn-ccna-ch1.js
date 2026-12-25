/* CCNA chapters 1-3 following the master index: fundamentals, OSI/TCP-IP, cabling. Includes inline figures. */
(function(){var L=KT.learn,B=L.B,Q=L.Q,T=L.T;
  var SRC={name:"Jeremy's IT Lab: CCNA",url:'https://www.jeremysitlab.com/'};
  function les(id,t,i,sk,c){return{id:id,title:B(t[0],t[1]),idea:B(i[0],i[1]),skills:sk,source:SRC,c:c}}
  function X(a,e){return B(a,e)}
  /* ---------- figures ---------- */
  var ST='stroke="var(--cyan)" stroke-width="2.5" fill="none" stroke-linecap="round"',ND='fill="var(--bg2)" stroke="var(--cyan)" stroke-width="2.5"';
  function fig(svg,cap){return'<figure class="fig">'+svg+'<figcaption>'+cap+'</figcaption></figure>'}
  function topo(kind,cap){var s='<svg viewBox="0 0 200 124" width="210" role="img" aria-label="'+kind+'">',nodes=[],lines='';
    if(kind==='star'){nodes=[[100,62]];[[30,20],[170,20],[30,104],[170,104],[100,14]].forEach(function(p){nodes.push(p);lines+='<line x1="100" y1="62" x2="'+p[0]+'" y2="'+p[1]+'" '+ST+'/>'})}
    if(kind==='bus'){lines='<line x1="14" y1="62" x2="186" y2="62" '+ST.replace('2.5','4')+'/>';[36,80,124,168].forEach(function(x,i){var y=i%2?100:24;nodes.push([x,y]);lines+='<line x1="'+x+'" y1="62" x2="'+x+'" y2="'+y+'" '+ST+'/>'})}
    if(kind==='ring'){for(var i=0;i<6;i++){var a=i/6*6.2832;nodes.push([100+Math.cos(a)*48,62+Math.sin(a)*48])}nodes.forEach(function(p,i){var q=nodes[(i+1)%6];lines+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" '+ST+'/>'})}
    if(kind==='mesh'){for(var j=0;j<5;j++){var b=j/5*6.2832-1.57;nodes.push([100+Math.cos(b)*50,64+Math.sin(b)*50])}nodes.forEach(function(p,i){nodes.forEach(function(q,k){if(k>i)lines+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" '+ST+'/>'})})}
    nodes.forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="9" '+ND+'/>'});
    return fig(s.replace('>','>'+lines).replace(/<svg([^>]*)>/,'<svg$1>')+'</svg>',cap)}
  function topoSvg(kind,cap){var t=topo(kind,cap);return t}
  function pin(std){var cols=std==='A'?[['var(--white)','var(--w-green)'],['var(--w-green)'],['var(--white)','var(--w-orange)'],['var(--accent)'],['var(--white)','var(--accent)'],['var(--w-orange)'],['var(--white)','var(--w-brown)'],['var(--w-brown)']]:[['var(--white)','var(--w-orange)'],['var(--w-orange)'],['var(--white)','var(--w-green)'],['var(--accent)'],['var(--white)','var(--accent)'],['var(--w-green)'],['var(--white)','var(--w-brown)'],['var(--w-brown)']];
    var s='<svg viewBox="0 0 220 110" width="230" role="img" aria-label="T568'+std+'">';cols.forEach(function(c,i){var x=10+i*25;s+='<rect x="'+x+'" y="14" width="20" height="62" rx="4" fill="'+c[c.length-1]+'" stroke="var(--ink)" stroke-width="1"/>';if(c.length>1)for(var k=0;k<4;k++)s+='<rect x="'+x+'" y="'+(18+k*15)+'" width="20" height="7" fill="var(--white)"/>';s+='<text x="'+(x+10)+'" y="96" text-anchor="middle" font-size="12" fill="var(--ink)" font-family="monospace">'+(i+1)+'</text>'});
    return fig(s+'</svg>','T568'+std+' (1→8)')}
  function fiber(){return fig('<svg viewBox="0 0 260 130" width="270" role="img" aria-label="fiber"><g transform="translate(65,65)"><circle r="58" fill="color-mix(in srgb,var(--accent) 20%,transparent)" stroke="var(--ink)"/><circle r="44" fill="var(--glow1)" stroke="var(--ink)"/><circle r="5" fill="var(--cyan)"/></g><g transform="translate(195,65)"><circle r="58" fill="color-mix(in srgb,var(--accent) 20%,transparent)" stroke="var(--ink)"/><circle r="44" fill="var(--glow1)" stroke="var(--ink)"/><circle r="20" fill="var(--cyan)"/></g><text x="65" y="128" text-anchor="middle" font-size="11" fill="var(--ink)">Single-mode 9/125</text><text x="195" y="128" text-anchor="middle" font-size="11" fill="var(--ink)">Multimode 50/125</text></svg>','Core (cyan) · Cladding 125µm · Coating')}

  var items=[];
  /* ===================== CH1 ===================== */
  var intro=les('intro',['مقدمة في الشبكات','Introduction to networking'],['شبكة الكمبيوتر هي أجهزة متوصّلة بتتبادل داتا: عقد (nodes) بيوصّلها روابط (links).','A computer network is connected devices exchanging data: nodes joined by links.'],['Networking fundamentals'],{
   explain:X(`<h3>يعني إيه شبكة؟</h3><p><b>Computer Network</b> هي مجموعة أجهزة (<b>Nodes</b>) متوصّلة ببعض بـ <b>Links</b> (كابل أو لاسلكي) عشان تتشارك <b>داتا ومصادر</b> زي الإنترنت والطابعات والملفات.</p>
<h3>المكونات الأساسية</h3><ul><li><b>Node:</b> أي جهاز على الشبكة: كمبيوتر، سيرفر، سويتش، موبايل.</li><li><b>Link:</b> الوسيط اللي بيشيل الإشارة: كابل نحاس، فايبر، أو موجات راديو.</li><li><b>NIC (Network Interface Card):</b> كارت الشبكة اللي بيوصّل الجهاز، وله <b>MAC address</b> فريد.</li></ul>
<h3>نماذج العمل</h3><ul><li><b>Client-Server:</b> السيرفر بيقدّم خدمة (ويب، ملفات) والعملاء بيطلبوها. ده الأشهر في الشركات لأنه مركزي وسهل التحكم فيه.</li><li><b>Peer-to-Peer:</b> كل جهاز بيكون عميل وسيرفر في نفس الوقت. بسيط ورخيص لشبكة صغيرة، لكن صعب التحكم والأمان.</li></ul>
<h3>Internet و Intranet و Extranet</h3><ul><li><b>Internet:</b> شبكة الشبكات العامة العالمية.</li><li><b>Intranet:</b> شبكة داخلية خاصة بالشركة (مثلاً بوابة الموظفين).</li><li><b>Extranet:</b> جزء من الـ intranet متاح لشركاء أو عملاء بصلاحيات محدودة.</li></ul>
<div class="analogy">تشبيه: الشبكة زي شبكة الطرق: الأجهزة = المدن، الروابط = الطرق، والـ NIC = مدخل المدينة.</div>`,`<h3>What is a network?</h3><p>A <b>computer network</b> is a group of devices (<b>nodes</b>) joined by <b>links</b> (cable or wireless) to share <b>data and resources</b> such as the internet, printers and files.</p>
<h3>Core components</h3><ul><li><b>Node:</b> any device on the network: computer, server, switch, phone.</li><li><b>Link:</b> the medium carrying the signal: copper, fibre or radio waves.</li><li><b>NIC (network interface card):</b> connects the device, with a unique <b>MAC address</b>.</li></ul>
<h3>Working models</h3><ul><li><b>Client-server:</b> a server provides a service (web, files) and clients request it. The usual choice in companies: central and controllable.</li><li><b>Peer-to-peer:</b> every device is both client and server. Simple and cheap for a tiny network, but hard to control and secure.</li></ul>
<h3>Internet, intranet and extranet</h3><ul><li><b>Internet:</b> the global public network of networks.</li><li><b>Intranet:</b> a private internal company network (an employee portal, say).</li><li><b>Extranet:</b> part of the intranet opened to partners or customers with limited access.</li></ul>
<div class="analogy">Analogy: a network is a road system: devices = cities, links = roads, NIC = the city entrance.</div>`),
   terms:[T('Node','أي جهاز على الشبكة','Any device on the network'),T('Link','وسيط النقل','The transmission medium'),T('NIC','كارت الشبكة','Network card'),T('Client-Server','سيرفر يخدم عملاء','A server serving clients'),T('Peer-to-Peer','كل جهاز عميل وسيرفر','Every device is both'),T('Intranet / Extranet','داخلية / لشركاء','Internal / for partners')],
   mistakes:[B('خلط الإنترنت بالـ Web: الويب خدمة واحدة تشتغل فوق الإنترنت (HTTP).','Confusing the internet with the web: the web is one service running over the internet (HTTP).')],
   scene:{type:'flow',cfg:{w:640,h:300,nodes:[{id:'c1',x:80,y:60,label:'Client 1',icon:'💻',w:110},{id:'c2',x:80,y:240,label:'Client 2',icon:'📱',w:110},{id:'sw',x:300,y:150,label:'Switch',icon:'🔀',kind:'switch'},{id:'srv',x:540,y:150,label:'Server',sub:'web + files',icon:'🗄️',w:110}],links:[['c1','sw'],['c2','sw'],['sw','srv']],
     steps:[{ar:'Client 1 (NIC + MAC) بيطلب صفحة من السيرفر.',en:'Client 1 (NIC + MAC) requests a page from the server.',act:[['fly','c1>sw>srv','pri','request']]},{ar:'السيرفر بيرد بالصفحة.',en:'The server replies with the page.',act:[['fly','srv>sw>c1','ok','page']]},{ar:'Client 2 كمان بيطلب ملف: السيرفر بيخدم أكتر من عميل في نفس الوقت.',en:'Client 2 asks for a file too: the server serves many clients at once.',act:[['fly','c2>sw>srv','warn','file?'],['fly','srv>sw>c2','ok','file']]}]}},
   quiz:[Q(['إيه الـ NIC؟','What is a NIC?'],[['كارت الشبكة','The network card'],['كابل','A cable'],['راوتر','A router'],['برنامج','A program']],0,['وله MAC.','It has a MAC.']),Q(['نموذج فيه سيرفر مركزي بيخدم عملاء؟','Which model has a central server serving clients?'],[['Client-Server','Client-server'],['Peer-to-peer','Peer-to-peer'],['Ring','Ring'],['Bus','Bus']],0,['المركزي.','The central one.'])]});

  var ntypes=les('ntypes',['أنواع الشبكات','Network types'],['الشبكات بتتصنّف بالمساحة الجغرافية اللي بتغطيها.','Networks are classified by the area they cover.'],['Network types'],{
   explain:X(`<p>التصنيف بيعتمد على <b>المسافة والحجم</b>:</p><ul>
<li><b>PAN (Personal):</b> حوالين شخص واحد (بضع أمتار): بلوتوث بين موبايل وسماعة.</li>
<li><b>LAN (Local):</b> مبنى واحد أو مصنع، ملكيتك أنت وسرعة عالية. هو اللي هتشتغل عليه أغلب الوقت.</li>
<li><b>WLAN (Wireless LAN):</b> LAN لاسلكي (Wi-Fi).</li>
<li><b>CAN (Campus):</b> عدة مباني قريبة: جامعة أو مصنع كبير بعدة عنابر.</li>
<li><b>MAN (Metropolitan):</b> مدينة كاملة، غالباً تبع مزوّد خدمة.</li>
<li><b>WAN (Wide):</b> مدن وبلاد. الإنترنت أكبر WAN، وبتستأجر خطوطها من مزوّد.</li>
<li><b>SAN (Storage):</b> شبكة مخصصة لربط السيرفرات بالتخزين بسرعة عالية (Fibre Channel أو iSCSI).</li></ul>
<div class="callout">في الامتحان: LAN = ملكيتك وسريعة، WAN = مساحة كبيرة وغالباً بتؤجّرها.</div>`,`<p>Classification depends on <b>distance and size</b>:</p><ul>
<li><b>PAN (personal):</b> around one person (a few metres): Bluetooth between a phone and headphones.</li>
<li><b>LAN (local):</b> one building or factory, owned by you, high speed. What you will work on most.</li>
<li><b>WLAN (wireless LAN):</b> a LAN over Wi-Fi.</li>
<li><b>CAN (campus):</b> several nearby buildings: a university or a large plant.</li>
<li><b>MAN (metropolitan):</b> a whole city, usually a provider's.</li>
<li><b>WAN (wide):</b> cities and countries. The internet is the biggest WAN, and you rent its lines from a provider.</li>
<li><b>SAN (storage):</b> a dedicated network linking servers to storage at high speed (Fibre Channel or iSCSI).</li></ul>
<div class="callout">In the exam: LAN = owned by you and fast, WAN = large area and usually leased.</div>`),
   terms:[T('PAN','شخصية','Personal'),T('LAN','محلية','Local'),T('WLAN','لاسلكية','Wireless'),T('CAN','مجمع مباني','Campus'),T('MAN','مدينة','City'),T('WAN','واسعة','Wide'),T('SAN','تخزين','Storage')],
   quiz:[Q(['شبكة بتربط فرعين في مدينتين؟','A network linking two branches in two cities?'],[['WAN','WAN'],['PAN','PAN'],['LAN','LAN'],['SAN','SAN']],0,['مساحة واسعة.','A wide area.']),Q(['شبكة التخزين؟','The storage network?'],[['SAN','SAN'],['MAN','MAN'],['CAN','CAN'],['PAN','PAN']],0,['Storage Area Network.','Storage Area Network.'])]});

  var topos=les('topo',['الـ Topologies: شكل الشبكة','Network topologies'],['الـ Topology هو شكل توصيل الأجهزة، فيزيائياً أو منطقياً.','Topology is how devices are laid out, physically or logically.'],['Topologies'],{
   explain:X(`<p><b>Physical Topology</b> هو الشكل الفعلي للكابلات والأجهزة. <b>Logical Topology</b> هو الطريقة اللي الداتا بتمشي بيها (ممكن تختلف).</p>
<div class="figrow">${topoSvg('star','Star')}${topoSvg('bus','Bus')}${topoSvg('ring','Ring')}${topoSvg('mesh','Full Mesh')}</div>
<h3>الأنواع</h3><ul>
<li><b>Bus:</b> كابل واحد مشترك. رخيص بس لو الكابل قطع الشبكة كلها وقعت. قديم.</li>
<li><b>Star:</b> كل جهاز متوصّل بسويتش في النص. <b>الأشهر اليوم</b>. سهل الإدارة، وعطل جهاز مايأثرش على الباقي. نقطة الضعف: السويتش نفسه.</li>
<li><b>Ring:</b> كل جهاز متوصّل بجارين في حلقة. بيستخدم في بعض شبكات الفايبر (SONET).</li>
<li><b>Mesh:</b> كل جهاز متوصّل بباقي الأجهزة (Full) أو بعضها (Partial). أعلى Redundancy وأغلى. عدد الوصلات في Full Mesh = n(n−1)/2.</li>
<li><b>Point-to-Point:</b> وصلة مباشرة بين جهازين (مثلاً بين راوترين).</li>
<li><b>Hybrid:</b> خليط، وهو الواقع في الشركات (Star في كل طابق + Mesh بين السويتشات الأساسية).</li></ul>
<h3>مثال حساب</h3><p>5 أجهزة Full Mesh = 5×4/2 = <b>10</b> وصلات. 10 أجهزة = <b>45</b> وصلة. عشان كده الـ Full Mesh بيتستخدم للأجهزة المهمة بس.</p>
<div class="callout"><b>ملحوظة:</b> الإيثرنت اللي بتشوفه Star فيزيائياً، وزمان كان منطقياً Bus (الـ Hub). دلوقتي مع السويتش بقى Star حقيقي.</div>`,`<p><b>Physical topology</b> is the actual layout of cables and devices. <b>Logical topology</b> is how data actually flows (it can differ).</p>
<div class="figrow">${topoSvg('star','Star')}${topoSvg('bus','Bus')}${topoSvg('ring','Ring')}${topoSvg('mesh','Full mesh')}</div>
<h3>Types</h3><ul>
<li><b>Bus:</b> one shared cable. Cheap, but if the cable breaks the whole network falls. Legacy.</li>
<li><b>Star:</b> every device connects to a central switch. <b>The most common today</b>. Easy to manage and one device failing does not affect the rest. Weak point: the switch itself.</li>
<li><b>Ring:</b> each device connects to two neighbours in a loop. Used in some fibre networks (SONET).</li>
<li><b>Mesh:</b> every device connects to all others (full) or some (partial). The most redundant and most expensive. Links in a full mesh = n(n−1)/2.</li>
<li><b>Point-to-point:</b> a direct link between two devices (between two routers, say).</li>
<li><b>Hybrid:</b> a mix, which is reality in companies (star on every floor + mesh between core switches).</li></ul>
<h3>Quick maths</h3><p>5 devices full mesh = 5×4/2 = <b>10</b> links. 10 devices = <b>45</b> links. That is why full mesh is kept for critical devices.</p>
<div class="callout"><b>Note:</b> Ethernet looks like a physical star, and long ago was a logical bus (the hub). With switches it is now a true star.</div>`),
   terms:[T('Physical topology','الشكل الفعلي','The real layout'),T('Logical topology','مسار الداتا','The data path'),T('Star','حوالين سويتش','Around a switch'),T('Mesh','كله بكله','Everything linked'),T('n(n−1)/2','وصلات Full Mesh','Full-mesh links')],
   mistakes:[B('الخلط بين Physical و Logical: الطريقة اللي الكابلات متوصلة بيها غير الطريقة اللي الداتا بتتحرك بيها.','Mixing physical and logical: how cables are wired differs from how data moves.')],
   quiz:[Q(['كام وصلة في Full Mesh لـ 6 أجهزة؟','How many links in a full mesh of 6 devices?'],[['15','15'],['12','12'],['30','30'],['6','6']],0,['6×5/2 = 15.','6×5/2 = 15.']),Q(['أشهر topology اليوم؟','The most common topology today?'],[['Star','Star'],['Bus','Bus'],['Ring','Ring'],['Token','Token']],0,['Star حوالين سويتش.','Star around a switch.'])]});

  var devs=les('devices2',['كل أجهزة الشبكة','Every network device'],['من الـ Hub القديم لحد الـ Layer 3 Switch والـ Load Balancer: كل جهاز وطبقته.','From the old hub to the Layer 3 switch and load balancer: each device and its layer.'],['Network devices'],{
   explain:X(`<ul>
<li><b>Hub (Layer 1):</b> بيكرّر أي إشارة على كل البورتات. قديم: كل الأجهزة على نفس Collision domain. مابقاش مستخدم.</li>
<li><b>Repeater (L1):</b> بيقوّي الإشارة عشان تسافر أبعد.</li>
<li><b>Bridge (L2):</b> بيوصّل جزئين ويفلتر بالـ MAC. السويتش هو Bridge متعدد البورتات.</li>
<li><b>Switch (L2):</b> بيوجّه Frames بالـ MAC، وكل بورت = Collision domain منفصل.</li>
<li><b>Layer 3 Switch:</b> سويتش + توجيه IP (SVI و VLANs).</li>
<li><b>Router (L3):</b> بيوصّل شبكات بالـ IP ويفصل Broadcast domains.</li>
<li><b>Firewall:</b> بيفلتر الترافيك بقواعد (Stateful أو NGFW).</li>
<li><b>Access Point:</b> بيوصّل الأجهزة اللاسلكية بالشبكة السلكية. <b>Wireless Controller (WLC):</b> بيدير عدة APs مركزياً.</li>
<li><b>Modem:</b> بيحوّل بين إشارة الشبكة (رقمي) وإشارة الخط (DSL/كابل/فايبر ONT).</li>
<li><b>Load Balancer:</b> بيوزّع الطلبات على عدة سيرفرات.</li>
<li><b>NIC:</b> كارت الشبكة في كل جهاز.</li></ul>
<h3>Collision و Broadcast domains</h3><p><b>Collision domain:</b> مكان ممكن إشارتين يتصادموا فيه (الـ Hub = واحد كبير، السويتش = واحد لكل بورت). <b>Broadcast domain:</b> المنطقة اللي بيوصلها الـ Broadcast (الراوتر أو الـ VLAN بيفصلها).</p>
<div class="callout">السؤال الكلاسيكي: كام Collision domain وكام Broadcast domain في تصميم فيه سويتش بـ 8 بورتات وراوتر؟ احسب كل بورت سويتش = collision domain، وكل شبكة وراء الراوتر = broadcast domain.</div>`,`<ul>
<li><b>Hub (L1):</b> repeats every signal out all ports. Legacy: all devices share one collision domain. No longer used.</li>
<li><b>Repeater (L1):</b> regenerates the signal so it travels further.</li>
<li><b>Bridge (L2):</b> joins two segments and filters by MAC. A switch is a multi-port bridge.</li>
<li><b>Switch (L2):</b> forwards frames by MAC, and each port is its own collision domain.</li>
<li><b>Layer 3 switch:</b> a switch plus IP routing (SVIs and VLANs).</li>
<li><b>Router (L3):</b> joins networks by IP and separates broadcast domains.</li>
<li><b>Firewall:</b> filters traffic with rules (stateful or NGFW).</li>
<li><b>Access point:</b> joins wireless devices to the wired network. <b>Wireless controller (WLC):</b> manages many APs centrally.</li>
<li><b>Modem:</b> converts between network signal (digital) and line signal (DSL/cable/fibre ONT).</li>
<li><b>Load balancer:</b> spreads requests across several servers.</li>
<li><b>NIC:</b> the network card in every device.</li></ul>
<h3>Collision and broadcast domains</h3><p><b>Collision domain:</b> where two signals can collide (a hub = one big one, a switch = one per port). <b>Broadcast domain:</b> the area a broadcast reaches (a router or VLAN separates it).</p>
<div class="callout">The classic question: how many collision and broadcast domains in a design with an 8-port switch and a router? Count each switch port as a collision domain and each network behind a router as a broadcast domain.</div>`),
   terms:[T('Hub','تكرار بدون ذكاء','Dumb repeater'),T('Bridge','أول سويتش','The first switch'),T('L3 Switch','سويتش بيوجّه IP','A switch that routes IP'),T('WLC','متحكم الـ APs','AP controller'),T('Load balancer','موزّع طلبات','Request distributor'),T('Collision domain','نطاق التصادم','Collision scope')],
   quiz:[Q(['أنهي جهاز بيفصل الـ Broadcast domains؟','Which device separates broadcast domains?'],[['Router','Router'],['Hub','Hub'],['Repeater','Repeater'],['Cable','Cable']],0,['الراوتر (أو VLAN).','A router (or a VLAN).']),Q(['الـ Hub بيشتغل في أنهي طبقة؟','At which layer does a hub work?'],[['1','1'],['2','2'],['3','3'],['7','7']],0,['فيزيائي.','Physical.'])]});

  var perf=les('perf',['أداء الشبكة','Network performance'],['السرعة مش رقم واحد: الـ Bandwidth غير الـ Throughput غير الـ Latency.','Speed is not one number: bandwidth, throughput and latency differ.'],['Network performance'],{
   explain:X(`<ul>
<li><b>Bandwidth:</b> أقصى سعة نظرية للوصلة (مثلاً 1 Gbps). زي عدد حارات الطريق.</li>
<li><b>Throughput:</b> الداتا الفعلية اللي بتعدّي. دايماً أقل من الـ Bandwidth بسبب overhead والازدحام.</li>
<li><b>Latency:</b> زمن وصول الـ Packet (بالـ ms). بتتعمل ping تشوفه.</li>
<li><b>Jitter:</b> تذبذب الـ Latency. بيبوّظ المكالمات والفيديو.</li>
<li><b>Packet Loss:</b> نسبة الـ Packets الضايعة. بتسبب إعادة إرسال وبطء.</li>
<li><b>Bottleneck:</b> أضعف نقطة في المسار بتحدد السرعة كلها.</li>
<li><b>QoS:</b> إدّي ترافيك معين (الصوت) أولوية.</li></ul>
<h3>الجودة والاعتمادية</h3><ul><li><b>Availability:</b> نسبة الوقت اللي الشبكة شغالة فيه. "99.99%" = حوالي 52 دقيقة توقف في السنة.</li><li><b>Reliability:</b> بتشتغل صح بدون أعطال.</li><li><b>Scalability:</b> تكبر من غير ما تتبهدل.</li><li><b>Redundancy:</b> مسارات/أجهزة احتياطية.</li></ul>
<div class="callout">في الحياة: نت 100 Mbps لكن الملف بيحمّل بـ 40 Mbps. ده Throughput أقل من Bandwidth. والـ ping العالي = Latency.</div>`,`<ul>
<li><b>Bandwidth:</b> the theoretical maximum capacity of a link (1 Gbps, say). Like the number of road lanes.</li>
<li><b>Throughput:</b> the actual data passing. Always lower than bandwidth because of overhead and congestion.</li>
<li><b>Latency:</b> packet travel time (ms). Seen with ping.</li>
<li><b>Jitter:</b> variation in latency. It ruins calls and video.</li>
<li><b>Packet loss:</b> the percentage of lost packets. Causes retransmissions and slowness.</li>
<li><b>Bottleneck:</b> the weakest point on the path that caps the whole speed.</li>
<li><b>QoS:</b> give some traffic (voice) priority.</li></ul>
<h3>Quality and dependability</h3><ul><li><b>Availability:</b> the share of time the network is up. "99.99%" = about 52 minutes of downtime a year.</li><li><b>Reliability:</b> works correctly without faults.</li><li><b>Scalability:</b> grows without falling apart.</li><li><b>Redundancy:</b> backup paths and devices.</li></ul>
<div class="callout">Real life: a 100 Mbps line downloads at 40 Mbps. That is throughput below bandwidth. A high ping means high latency.</div>`),
   terms:[T('Bandwidth','السعة القصوى','Maximum capacity'),T('Throughput','الفعلي','Actual rate'),T('Latency','زمن الوصول','Delay'),T('Jitter','تذبذب الزمن','Delay variation'),T('Packet loss','فقد الحزم','Lost packets'),T('Bottleneck','عنق الزجاجة','The weakest link')],
   cmds:[['ping 8.8.8.8',B('قيس الـ Latency والـ Packet loss','Measure latency and packet loss')],['ping -t 8.8.8.8',B('ويندوز: ping مستمر','Windows: continuous ping')],['tracert 8.8.8.8',B('شوف المسار وأبطأ قفزة','See the path and the slowest hop')]],
   quiz:[Q(['الـ Throughput غالباً؟','Throughput is usually?'],[['أقل من Bandwidth','Lower than bandwidth'],['أعلى منه','Higher'],['نفسه دايماً','Always the same'],['مالوش علاقة','Unrelated']],0,['بسبب الـ overhead.','Because of overhead.']),Q(['إيه اللي بيبوّظ المكالمات الصوتية؟','What ruins voice calls?'],[['Jitter عالي','High jitter'],['لون الكابل','Cable colour'],['اسم الجهاز','Device name'],['عدد الأجهزة بس','Device count only']],0,['تذبذب الزمن.','Delay variation.'])]});

  var comm=les('comm',['أنماط الاتصال','Communication modes'],['الاتجاه (Simplex/Duplex) وعدد المستقبلين (Unicast/Broadcast/Multicast/Anycast).','Direction (simplex/duplex) and number of receivers (unicast/broadcast/multicast/anycast).'],['Communication types'],{
   explain:X(`<h3>الاتجاه</h3><ul><li><b>Simplex:</b> اتجاه واحد بس (البث التلفزيوني).</li><li><b>Half Duplex:</b> الاتجاهين بس مش في نفس الوقت (جهاز لاسلكي walkie-talkie، Hub قديم).</li><li><b>Full Duplex:</b> الاتجاهين في نفس الوقت (سويتش مع كابل UTP حديث). ده الطبيعي اليوم.</li></ul>
<h3>عدد المستقبلين</h3><ul><li><b>Unicast:</b> واحد لواحد. أغلب الترافيك.</li><li><b>Broadcast:</b> واحد للكل في الشبكة (ARP, DHCP Discover). عنوان MAC: FF:FF:FF:FF:FF:FF، وفي IPv4 آخر عنوان في الشبكة. الراوتر مابيمرّرهوش.</li><li><b>Multicast:</b> واحد لمجموعة مشتركة (IPv4: 224.0.0.0/4، مثلاً OSPF بيستخدم 224.0.0.5).</li><li><b>Anycast:</b> واحد لأقرب عضو في مجموعة بنفس العنوان (مثلاً DNS العام 8.8.8.8 موجود على سيرفرات كتير والأقرب بيرد).</li></ul>
<h3>سلكي ولاسلكي</h3><p><b>السلكي:</b> أسرع وأكثر استقراراً وأأمن. <b>اللاسلكي:</b> مرونة، لكن تداخل وسرعة أقل ومشاركة وسط الهوا (Half-duplex فعلياً).</p>`,`<h3>Direction</h3><ul><li><b>Simplex:</b> one direction only (TV broadcast).</li><li><b>Half duplex:</b> both directions but not at once (a walkie-talkie, an old hub).</li><li><b>Full duplex:</b> both directions at the same time (a switch with modern UTP). The norm today.</li></ul>
<h3>Number of receivers</h3><ul><li><b>Unicast:</b> one to one. Most traffic.</li><li><b>Broadcast:</b> one to everyone in the network (ARP, DHCP discover). MAC FF:FF:FF:FF:FF:FF, and in IPv4 the last address of the network. Routers do not forward it.</li><li><b>Multicast:</b> one to a subscribed group (IPv4: 224.0.0.0/4, e.g. OSPF uses 224.0.0.5).</li><li><b>Anycast:</b> one to the nearest member of a group sharing one address (public DNS 8.8.8.8 exists on many servers and the nearest answers).</li></ul>
<h3>Wired and wireless</h3><p><b>Wired:</b> faster, more stable, more secure. <b>Wireless:</b> flexible, but interference, lower speed and a shared medium (effectively half duplex).</p>`),
   terms:[T('Simplex','اتجاه واحد','One way'),T('Half duplex','بالتناوب','Taking turns'),T('Full duplex','الاتنين مع بعض','Both at once'),T('Unicast','1:1','1:1'),T('Broadcast','1:الكل','1:all'),T('Multicast','1:مجموعة','1:group'),T('Anycast','1:أقرب','1:nearest')],
   scene:{type:'flow',cfg:{w:640,h:320,nodes:[{id:'a',x:80,y:160,label:'A',icon:'💻',w:80},{id:'sw',x:290,y:160,label:'Switch',icon:'🔀',kind:'switch'},{id:'b',x:520,y:50,label:'B',icon:'💻',w:80},{id:'c',x:520,y:160,label:'C',icon:'💻',w:80},{id:'d',x:520,y:270,label:'D',icon:'💻',w:80}],links:[['a','sw'],['sw','b'],['sw','c'],['sw','d']],
     steps:[{ar:'Unicast: A بيبعت لـ C بس.',en:'Unicast: A sends to C only.',act:[['fly','a>sw>c','ok','unicast']]},{ar:'Broadcast: A بيبعت للكل.',en:'Broadcast: A sends to all.',act:[['fly','a>sw','warn','FF:FF..'],['fly','sw>b,sw>c,sw>d','warn','broadcast']]},{ar:'Multicast: A بيبعت لـ B و D اللي منضمّين للمجموعة بس.',en:'Multicast: A sends only to B and D, the group members.',act:[['fly','a>sw','pri','224.x'],['fly','sw>b,sw>d','pri','multicast'],['mark','c','bad',900]]},{ar:'Anycast: نفس العنوان على أكتر من جهاز والأقرب (C) بيرد.',en:'Anycast: one address on several devices and the nearest (C) answers.',act:[['fly','a>sw>c','ret','anycast'],['mark','c','ok']]}]}},
   quiz:[Q(['Full Duplex معناها؟','Full duplex means?'],[['إرسال واستقبال في نفس الوقت','Send and receive simultaneously'],['اتجاه واحد','One way only'],['بالتناوب','Taking turns'],['مفيش','Nothing']],0,['الاتجاهين معاً.','Both directions at once.']),Q(['الـ ARP request نوعه؟','An ARP request is?'],[['Broadcast','Broadcast'],['Unicast','Unicast'],['Anycast','Anycast'],['Simplex','Simplex']],0,['لأن الـ MAC مجهول.','Because the MAC is unknown.'])]});

  /* ===================== CH2 ===================== */
  var osi=les('osi',['نموذج OSI: الطبقات السبع','The OSI model: seven layers'],['كل طبقة ليها وظيفة وبروتوكولات معروفة، وده أساس التشخيص.','Each layer has a job and known protocols, the basis of troubleshooting.'],['OSI model'],{
   explain:X(`<p>نموذج <b>OSI</b> مرجعي من ISO بيقسّم الاتصال لـ 7 طبقات. من تحت لفوق:</p>
<table><tr><th>#</th><th>الطبقة</th><th>الوظيفة</th><th>أمثلة</th><th>PDU</th></tr>
<tr><td>1</td><td>Physical</td><td>إشارات وبتّات وكابلات</td><td>UTP, Fiber, Wi-Fi radio</td><td>Bits</td></tr>
<tr><td>2</td><td>Data Link</td><td>MAC، توصيل جوه الشبكة، FCS</td><td>Ethernet, 802.11, ARP*</td><td>Frame</td></tr>
<tr><td>3</td><td>Network</td><td>IP والتوجيه</td><td>IP, ICMP, OSPF</td><td>Packet</td></tr>
<tr><td>4</td><td>Transport</td><td>بين برنامجين: بورتات، موثوقية</td><td>TCP, UDP</td><td>Segment</td></tr>
<tr><td>5</td><td>Session</td><td>فتح وإدارة وقفل الجلسات</td><td>NetBIOS, RPC</td><td>Data</td></tr>
<tr><td>6</td><td>Presentation</td><td>ترميز، تشفير، ضغط</td><td>TLS*, JPEG, ASCII</td><td>Data</td></tr>
<tr><td>7</td><td>Application</td><td>واجهة الخدمة للبرنامج</td><td>HTTP, DNS, SMTP, FTP</td><td>Data</td></tr></table>
<p><small>* التصنيف بيختلف حسب المصدر: ARP بين 2 و 3، و TLS بين 5 و 6 و 7.</small></p>
<h3>إزاي تستفيد منه</h3><ul><li><b>كابل مفصول؟</b> L1. <b>VLAN غلط أو MAC؟</b> L2. <b>IP أو Gateway؟</b> L3. <b>Port محجوب أو TCP؟</b> L4. <b>صفحة بتفشل والباقي تمام؟</b> L7.</li></ul>
<div class="analogy">حفظ: <b>All People Seem To Need Data Processing</b> (7 لـ 1) أو Please Do Not Throw Sausage Pizza Away (1 لـ 7).</div>`,`<p>The <b>OSI</b> model, a reference from ISO, splits communication into 7 layers. Bottom to top:</p>
<table><tr><th>#</th><th>Layer</th><th>Job</th><th>Examples</th><th>PDU</th></tr>
<tr><td>1</td><td>Physical</td><td>Signals, bits, cables</td><td>UTP, fibre, Wi-Fi radio</td><td>Bits</td></tr>
<tr><td>2</td><td>Data Link</td><td>MAC, delivery inside a network, FCS</td><td>Ethernet, 802.11, ARP*</td><td>Frame</td></tr>
<tr><td>3</td><td>Network</td><td>IP and routing</td><td>IP, ICMP, OSPF</td><td>Packet</td></tr>
<tr><td>4</td><td>Transport</td><td>Between two programs: ports, reliability</td><td>TCP, UDP</td><td>Segment</td></tr>
<tr><td>5</td><td>Session</td><td>Open, manage and close sessions</td><td>NetBIOS, RPC</td><td>Data</td></tr>
<tr><td>6</td><td>Presentation</td><td>Encoding, encryption, compression</td><td>TLS*, JPEG, ASCII</td><td>Data</td></tr>
<tr><td>7</td><td>Application</td><td>Service interface for the program</td><td>HTTP, DNS, SMTP, FTP</td><td>Data</td></tr></table>
<p><small>* Classification varies by source: ARP sits between 2 and 3, TLS between 5, 6 and 7.</small></p>
<h3>How to use it</h3><ul><li><b>Cable unplugged?</b> L1. <b>Wrong VLAN or MAC?</b> L2. <b>IP or gateway?</b> L3. <b>Blocked port or TCP?</b> L4. <b>One web page fails but all else works?</b> L7.</li></ul>
<div class="analogy">Memory aid: <b>All People Seem To Need Data Processing</b> (7 to 1) or Please Do Not Throw Sausage Pizza Away (1 to 7).</div>`),
   terms:[T('Layer 1','فيزيائي','Physical'),T('Layer 2','ربط البيانات','Data link'),T('Layer 3','شبكة','Network'),T('Layer 4','نقل','Transport'),T('Layers 5-7','جلسة، عرض، تطبيق','Session, presentation, application')],
   mistakes:[B('وصف الراوتر بإنه Layer 2: هو Layer 3. السويتش العادي Layer 2.','Calling a router Layer 2: it is Layer 3. A regular switch is Layer 2.')],
   scene:{type:'seq',cfg:{items:[{i:'7️⃣',t:B('Application','Application'),d:B('HTTP DNS SMTP','HTTP DNS SMTP')},{i:'6️⃣',t:B('Presentation','Presentation'),d:B('ترميز وتشفير','Encoding, encryption')},{i:'5️⃣',t:B('Session','Session'),d:B('إدارة الجلسة','Session control')},{i:'4️⃣',t:B('Transport','Transport'),d:B('TCP UDP + Ports','TCP UDP + ports')},{i:'3️⃣',t:B('Network','Network'),d:B('IP + Router','IP + router')},{i:'2️⃣',t:B('Data Link','Data Link'),d:B('MAC + Switch','MAC + switch')},{i:'1️⃣',t:B('Physical','Physical'),d:B('كابلات وبتّات','Cables and bits')}],
     steps:[{ar:'الطبقة 7: واجهة الخدمة لبرنامجك.',en:'Layer 7: the service interface for your program.',on:[0]},{ar:'6 و 5: شكل الداتا وإدارة الجلسة.',en:'6 and 5: data format and session control.',on:[1,2]},{ar:'4: البورتات والموثوقية.',en:'4: ports and reliability.',on:[3]},{ar:'3: عناوين IP والتوجيه.',en:'3: IP addresses and routing.',on:[4],ok:[4]},{ar:'2: عناوين MAC والـ Frames.',en:'2: MAC addresses and frames.',on:[5],ok:[5]},{ar:'1: الإشارات على الكابل.',en:'1: signals on the cable.',on:[6],ok:[6]}]}},
   quiz:[Q(['TCP و UDP في أنهي طبقة؟','TCP and UDP sit at which layer?'],[['4','4'],['3','3'],['2','2'],['7','7']],0,['Transport.','Transport.']),Q(['مشكلة VLAN غالباً في أنهي طبقة؟','A VLAN problem is usually at which layer?'],[['2','2'],['1','1'],['4','4'],['7','7']],0,['Data Link.','Data Link.'])]});

  var tcpip=les('tcpip',['نموذج TCP/IP ومقارنته بـ OSI','The TCP/IP model vs OSI'],['TCP/IP هو النموذج العملي بـ 4 طبقات، وكل طبقة منه بتجمّع طبقات OSI.','TCP/IP is the practical 4-layer model; each layer groups OSI layers.'],['TCP/IP model'],{
   explain:X(`<p><b>TCP/IP</b> هو اللي الإنترنت بيشتغل بيه فعلياً. 4 طبقات:</p>
<table><tr><th>TCP/IP</th><th>يقابل OSI</th><th>وظيفته</th><th>أمثلة</th></tr>
<tr><td>Application</td><td>5 + 6 + 7</td><td>الخدمات للبرامج</td><td>HTTP, DNS, DHCP, SSH</td></tr>
<tr><td>Transport</td><td>4</td><td>توصيل بين برنامجين</td><td>TCP, UDP</td></tr>
<tr><td>Internet</td><td>3</td><td>العنونة والتوجيه</td><td>IP, ICMP</td></tr>
<tr><td>Network Access</td><td>1 + 2</td><td>الوصول للوسط</td><td>Ethernet, Wi-Fi</td></tr></table>
<h3>الفرق</h3><ul><li><b>OSI</b> نموذج <b>مرجعي نظري</b> بيفصّل أكتر (7).</li><li><b>TCP/IP</b> نموذج <b>عملي</b> مبني على بروتوكولات موجودة فعلاً.</li><li>Cisco بتستخدم أحياناً نسخة بـ 5 طبقات: تقسّم Network Access لـ Link و Physical.</li></ul>
<div class="callout"><b>للامتحان:</b> لازم تعرف تحط أي بروتوكول في الطبقة المناسبة في النموذجين.</div>`,`<p><b>TCP/IP</b> is what the internet really runs on. Four layers:</p>
<table><tr><th>TCP/IP</th><th>OSI equivalent</th><th>Job</th><th>Examples</th></tr>
<tr><td>Application</td><td>5 + 6 + 7</td><td>Services for programs</td><td>HTTP, DNS, DHCP, SSH</td></tr>
<tr><td>Transport</td><td>4</td><td>Delivery between programs</td><td>TCP, UDP</td></tr>
<tr><td>Internet</td><td>3</td><td>Addressing and routing</td><td>IP, ICMP</td></tr>
<tr><td>Network Access</td><td>1 + 2</td><td>Access to the medium</td><td>Ethernet, Wi-Fi</td></tr></table>
<h3>The difference</h3><ul><li><b>OSI</b> is a <b>theoretical reference</b> with more detail (7).</li><li><b>TCP/IP</b> is <b>practical</b>, built on protocols that really exist.</li><li>Cisco sometimes uses a 5-layer version: it splits Network Access into Link and Physical.</li></ul>
<div class="callout"><b>For the exam:</b> you must place any protocol in the right layer in both models.</div>`),
   terms:[T('Application','يقابل 5-6-7','Maps to 5-6-7'),T('Transport','يقابل 4','Maps to 4'),T('Internet','يقابل 3','Maps to 3'),T('Network Access','يقابل 1-2','Maps to 1-2')],
   scene:{type:'seq',cfg:{items:[{i:'🧾',t:B('Application','Application'),d:B('= OSI 7 + 6 + 5','= OSI 7 + 6 + 5')},{i:'🚚',t:B('Transport','Transport'),d:B('= OSI 4','= OSI 4')},{i:'🗺️',t:B('Internet','Internet'),d:B('= OSI 3','= OSI 3')},{i:'🔌',t:B('Network Access','Network Access'),d:B('= OSI 2 + 1','= OSI 2 + 1')}],
     steps:[{ar:'التطبيق بيجمع الثلاث طبقات العليا.',en:'Application groups the top three OSI layers.',on:[0]},{ar:'Transport بيقابل 4 لوحدها.',en:'Transport equals layer 4 alone.',on:[1]},{ar:'Internet هو الطبقة 3.',en:'Internet is layer 3.',on:[2]},{ar:'Network Access بيجمع 2 و 1.',en:'Network Access merges 2 and 1.',on:[3],ok:[3]}]}},
   quiz:[Q(['الـ IP في TCP/IP نموذج في طبقة؟','IP sits in which TCP/IP layer?'],[['Internet','Internet'],['Transport','Transport'],['Application','Application'],['Network Access','Network Access']],0,['تقابل Network.','It maps to Network.']),Q(['كام طبقة في TCP/IP الأساسي؟','How many layers in the basic TCP/IP?'],[['4','4'],['5','5'],['7','7'],['3','3']],0,['أربعة.','Four.'])]});

  var tx=les('tx',['انتقال الداتا: MAC وIP وPort','Data transmission: MAC, IP and port'],['الـ IP بيحدد الوجهة النهائية، الـ MAC بيحدد القفزة الجاية، والـ Port بيحدد البرنامج.','IP names the final destination, MAC names the next hop, and the port names the program.'],['Data transmission','Encapsulation'],{
   explain:X(`<p>لما PC بيكلّم سيرفر في شبكة تانية، 3 أنواع عناوين بتشتغل مع بعض:</p>
<ul><li><b>Port:</b> أنهي <b>برنامج</b> على الجهاز (مثلاً 443 للـ HTTPS). بيتحدد في الـ Segment.</li><li><b>IP:</b> الجهاز <b>النهائي</b> على الشبكة. بيفضل ثابت طول الطريق (إلا لو فيه NAT).</li><li><b>MAC:</b> القفزة <b>الجاية</b> بس. بيتغير عند كل راوتر.</li></ul>
<h3>خطوات الرحلة</h3><ol><li>PC بيعمل Encapsulation: Data ثم Segment (Port) ثم Packet (IP) ثم Frame (MAC).</li><li>الـ Destination MAC = MAC الـ <b>Default Gateway</b>.</li><li>الراوتر بيفك الـ Frame ويقرا الـ IP ويدوّر في جدوله، ثم <b>يغلّف Frame جديد</b> بـ MAC الجاي.</li><li>السيرفر في الآخر بيعمل Decapsulation ويسلّم الداتا للبرنامج حسب الـ Port.</li></ol>
<h3>Peer-to-Peer Communication بين الطبقات</h3><p>الـ Header اللي ضافته طبقة Transport عند المرسل بيقراه Transport عند المستقبل بس. كل طبقة "بتتكلم" مع نظيرتها.</p>
<div class="callout">الـ IP المصدر والوجهة ثابتين، والـ MAC بيتبدّل كل Hop. ده من أهم الأسئلة.</div>`,`<p>When a PC talks to a server in another network, three kinds of address work together:</p>
<ul><li><b>Port:</b> which <b>program</b> on the device (443 for HTTPS, say). Set in the segment.</li><li><b>IP:</b> the <b>final</b> device on the network. Stays constant along the path (unless NAT).</li><li><b>MAC:</b> only the <b>next</b> hop. It changes at every router.</li></ul>
<h3>The journey</h3><ol><li>The PC encapsulates: data, then segment (port), then packet (IP), then frame (MAC).</li><li>Destination MAC = the <b>default gateway’s</b> MAC.</li><li>The router opens the frame, reads the IP, checks its table, then <b>builds a new frame</b> with the next MAC.</li><li>The server finally decapsulates and hands data to the program by port.</li></ol>
<h3>Peer-to-peer communication between layers</h3><p>The header added by the transport layer at the sender is read only by the transport layer at the receiver. Each layer "talks" to its peer.</p>
<div class="callout">Source and destination IPs stay constant while the MAC changes every hop. This is a favourite exam point.</div>`),
   terms:[T('Hop','قفزة','One router hop'),T('Peer layers','الطبقة بتكلّم نظيرتها','A layer talks to its peer'),T('Next hop MAC','MAC القفزة الجاية','MAC of the next hop')],
   scene:{type:'flow',cfg:{w:640,h:300,nodes:[{id:'pc',x:70,y:150,label:'PC',sub:'10.0.0.5',icon:'💻'},{id:'r1',x:250,y:150,label:'R1',icon:'🧭',kind:'router'},{id:'r2',x:420,y:150,label:'R2',icon:'🧭',kind:'router'},{id:'srv',x:575,y:150,label:'Server',sub:'203.0.113.9',icon:'🗄️',w:104}],links:[['pc','r1'],['r1','r2'],['r2','srv']],
     table:{title:{ar:'الـ Frame على كل وصلة',en:'The frame on each link'},cols:['Link','Src MAC → Dst MAC','Src IP → Dst IP'],empty:{ar:'',en:''}},
     steps:[{ar:'PC ← R1: الـ MAC من PC لـ R1، والـ IP من PC للسيرفر.',en:'PC to R1: MAC from PC to R1, IP from PC to the server.',act:[['fly','pc>r1','pri','Frame 1'],['row',['PC→R1','PC → R1','10.0.0.5 → 203.0.113.9']]]},{ar:'R1 بيفتح الـ Frame ويقرا الـ IP ويغلّف Frame جديد.',en:'R1 opens the frame, reads the IP and builds a new frame.',act:[['mark','r1','warn'],['fly','r1>r2','pri','Frame 2'],['row',['R1→R2','R1 → R2','10.0.0.5 → 203.0.113.9']]]},{ar:'نفس الكلام عند R2.',en:'Same at R2.',act:[['mark','r2','warn'],['fly','r2>srv','ok','Frame 3'],['row',['R2→Srv','R2 → Server','10.0.0.5 → 203.0.113.9']]]},{ar:'لاحظ: الـ IP ماتغيّرش في الجدول، والـ MAC اتغيّر في كل سطر.',en:'Notice: the IP never changed in the table, while the MAC changed on every line.',act:[['note','srv',{ar:'IP ثابت · MAC بيتغير',en:'IP fixed · MAC changes'},'ok']]}]}},
   quiz:[Q(['أنهي عنوان بيتغير عند كل راوتر؟','Which address changes at every router?'],[['MAC','MAC'],['IP المصدر','Source IP'],['IP الوجهة','Destination IP'],['الـ Port','The port']],0,['MAC كل قفزة.','MAC each hop.']),Q(['الـ Port بيحدد؟','The port identifies?'],[['البرنامج','The program'],['الجهاز','The device'],['الراوتر','The router'],['الكابل','The cable']],0,['التطبيق على الجهاز.','The application on the device.'])]});

  /* ===================== CH3 ===================== */
  var copper=les('copper',['الكابلات النحاس: UTP وCat','Copper cables: UTP and categories'],['الـ UTP هو الكابل الأشهر، والـ Category بتحدد السرعة، وأقصى مسافة 100 متر.','UTP is the most common cable; the category sets speed; maximum run is 100 metres.'],['Copper cabling'],{
   explain:X(`<h3>الأنواع</h3><ul><li><b>UTP (Unshielded Twisted Pair):</b> 4 أزواج ملفوفة من غير حماية. رخيص وهو المستخدم في أغلب المكاتب.</li><li><b>STP / FTP:</b> نفس الفكرة بحماية (شيلد) من التداخل. STP بشيلد لكل زوج، FTP شيلد فويل حوالين الكل. بتحتاج تأريض صح.</li><li><b>Coaxial:</b> موصل مركزي وشيلد. بيستخدم في كاميرات HD-TVI/AHD وإنترنت الكابل.</li></ul>
<h3>الـ Categories</h3><table><tr><th>Cat</th><th>السرعة</th><th>التردد</th><th>ملاحظة</th></tr><tr><td>Cat5</td><td>100 Mbps</td><td>100 MHz</td><td>قديم</td></tr><tr><td>Cat5e</td><td>1 Gbps</td><td>100 MHz</td><td>الحد الأدنى اليوم</td></tr><tr><td>Cat6</td><td>1 Gbps (10G لحد 55م)</td><td>250 MHz</td><td>شائع</td></tr><tr><td>Cat6a</td><td>10 Gbps لـ 100م</td><td>500 MHz</td><td>للـ backbone</td></tr><tr><td>Cat7</td><td>10 Gbps</td><td>600 MHz</td><td>مشيّلد، مش معيار TIA</td></tr><tr><td>Cat8</td><td>25/40 Gbps</td><td>2000 MHz</td><td>30م، داتا سنتر</td></tr></table>
<h3>المسافة والتداخل</h3><p>الحد الأقصى لوصلة إيثرنت نحاس هو <b>100 متر</b> (90 متر كابل ثابت + 10 متر patch cords). أكتر من كده: سويتش وسيط أو فايبر.</p><ul><li><b>EMI:</b> تداخل كهرومغناطيسي من موتورات وإضاءة. ابعد عن كابلات الكهربا.</li><li><b>Crosstalk (NEXT):</b> تداخل بين الأزواج. لفّ الأزواج بيقلله، وعشان كده ماتفكّش اللف أكتر من اللازم عند التوصيل.</li></ul>`,`<h3>Types</h3><ul><li><b>UTP (unshielded twisted pair):</b> 4 twisted pairs with no shield. Cheap and used in most offices.</li><li><b>STP / FTP:</b> the same with shielding against interference. STP shields each pair, FTP has a foil around all. Needs proper grounding.</li><li><b>Coaxial:</b> a centre conductor plus a shield. Used for HD-TVI/AHD cameras and cable internet.</li></ul>
<h3>Categories</h3><table><tr><th>Cat</th><th>Speed</th><th>Frequency</th><th>Note</th></tr><tr><td>Cat5</td><td>100 Mbps</td><td>100 MHz</td><td>Legacy</td></tr><tr><td>Cat5e</td><td>1 Gbps</td><td>100 MHz</td><td>Today’s minimum</td></tr><tr><td>Cat6</td><td>1 Gbps (10G up to 55 m)</td><td>250 MHz</td><td>Common</td></tr><tr><td>Cat6a</td><td>10 Gbps to 100 m</td><td>500 MHz</td><td>Backbone</td></tr><tr><td>Cat7</td><td>10 Gbps</td><td>600 MHz</td><td>Shielded, not a TIA standard</td></tr><tr><td>Cat8</td><td>25/40 Gbps</td><td>2000 MHz</td><td>30 m, data centre</td></tr></table>
<h3>Distance and interference</h3><p>The maximum copper Ethernet run is <b>100 metres</b> (90 m fixed cable + 10 m patch cords). Beyond that: an intermediate switch or fibre.</p><ul><li><b>EMI:</b> electromagnetic interference from motors and lighting. Keep away from power cables.</li><li><b>Crosstalk (NEXT):</b> interference between pairs. Twisting reduces it, so do not untwist more than needed when terminating.</li></ul>`),
   terms:[T('UTP','ملفوف بدون شيلد','Twisted, unshielded'),T('STP / FTP','بشيلد','Shielded'),T('Coax','محوري','Coaxial'),T('EMI','تداخل خارجي','External interference'),T('Crosstalk','تداخل بين الأزواج','Pair-to-pair interference'),T('100 m','الحد الأقصى','Maximum run')],
   mistakes:[B('كابل أطول من 100م بيعمل أخطاء CRC وسرعة ضعيفة. مش دايماً بيفصل خالص.','A run over 100 m causes CRC errors and low speed, not always a total failure.')],
   quiz:[Q(['أقصى مسافة لكابل UTP إيثرنت؟','Maximum UTP Ethernet distance?'],[['100 م','100 m'],['50 م','50 m'],['1 كم','1 km'],['10 م','10 m']],0,['100 متر.','100 metres.']),Q(['أدنى Cat لـ Gigabit؟','Minimum category for Gigabit?'],[['Cat5e','Cat5e'],['Cat3','Cat3'],['Cat5','Cat5'],['Cat1','Cat1']],0,['Cat5e.','Cat5e.'])]});

  var wiring=les('wiring',['توصيلات الإيثرنت: RJ45 وT568','Ethernet wiring: RJ45 and T568'],['ترتيب الألوان T568A/T568B، والفرق بين Straight وCrossover وRollover.','T568A/T568B colour orders, and straight vs crossover vs rollover.'],['Cable termination','Cable testing'],{
   explain:X(`<p>الـ <b>RJ45</b> هو الفيشة. الأزواج الـ 4 بتتوصّل بترتيب ألوان معياري. فيه معياران:</p>
<div class="figrow">${pin('A')}${pin('B')}</div>
<h3>أنواع التوصيل</h3><ul><li><b>Straight-Through:</b> نفس المعيار على الطرفين (غالباً T568B). لتوصيل أجهزة <b>مختلفة</b>: PC ↔ Switch، Switch ↔ Router.</li><li><b>Crossover:</b> T568A على طرف و T568B على التاني. لتوصيل أجهزة <b>متشابهة</b> قديماً: Switch ↔ Switch، PC ↔ PC. الأجهزة الحديثة بتستخدم <b>Auto-MDIX</b> فبتتصلّح لوحدها.</li><li><b>Rollover (Console):</b> الترتيب معكوس بالكامل (1↔8، 2↔7...). كابل أزرق للـ Console لإدارة سويتش أو راوتر.</li></ul>
<h3>الكبس خطوة بخطوة</h3><ol><li>شيل الغلاف الخارجي حوالي 2.5 سم.</li><li>افرد الأزواج ورتّب الألوان حسب المعيار.</li><li>قصّ الأسلاك بالتساوي (حوالي 1.2 سم تظهر).</li><li>دخّلها في الفيشة لحد ما تلمس الآخر.</li><li>اكبس بالـ Crimping tool.</li><li>اختبر بـ <b>Cable tester</b>: 8 لمبات بالترتيب.</li></ol>
<div class="callout"><b>سلك Pair لازم يفضل ملفوف:</b> الزوج 3-6 (أبيض أخضر + أخضر في B) مقسوم في المعيارين، ودي أشهر غلطة: تبقى الألوان مظبوطة بس الأزواج مش صح، فالسرعة تقع.</div>`,`<p><b>RJ45</b> is the plug. The 4 pairs are terminated in a standard colour order. Two standards exist:</p>
<div class="figrow">${pin('A')}${pin('B')}</div>
<h3>Cable types</h3><ul><li><b>Straight-through:</b> the same standard at both ends (usually T568B). For <b>different</b> devices: PC ↔ switch, switch ↔ router.</li><li><b>Crossover:</b> T568A at one end and T568B at the other. For <b>like</b> devices in the old days: switch ↔ switch, PC ↔ PC. Modern devices use <b>auto-MDIX</b> and adapt by themselves.</li><li><b>Rollover (console):</b> fully reversed (1↔8, 2↔7...). A blue console cable for managing a switch or router.</li></ul>
<h3>Crimping step by step</h3><ol><li>Strip about 2.5 cm of the outer jacket.</li><li>Untwist the pairs and order the colours by the standard.</li><li>Trim the wires evenly (about 1.2 cm showing).</li><li>Push them into the plug until they touch the end.</li><li>Crimp with the tool.</li><li>Test with a <b>cable tester</b>: 8 lights in order.</li></ol>
<div class="callout"><b>Pairs must stay twisted:</b> pair 3-6 is split in both standards. A classic mistake: the colours look right but the pairs are wrong, so speed collapses.</div>`),
   terms:[T('RJ45','فيشة الإيثرنت','Ethernet plug'),T('T568A / T568B','معياران لترتيب الألوان','Two colour standards'),T('Straight-through','نفس المعيار على الطرفين','Same standard both ends'),T('Crossover','A على طرف و B على التاني','A on one end, B on the other'),T('Rollover','كابل Console','Console cable'),T('Auto-MDIX','تصحيح تلقائي','Automatic correction')],
   quiz:[Q(['كابل Switch ↔ PC هو؟','A switch to PC cable is?'],[['Straight-through','Straight-through'],['Crossover','Crossover'],['Rollover','Rollover'],['Coax','Coax']],0,['أجهزة مختلفة.','Different devices.']),Q(['كابل الـ Console الأزرق اسمه؟','The blue console cable is?'],[['Rollover','Rollover'],['Crossover','Crossover'],['Straight','Straight'],['Fiber','Fibre']],0,['Rollover.','Rollover.'])]});

  var fiberL=les('fiber',['الفايبر أوبتيك','Fibre optics'],['الفايبر بيشيل الداتا ضوء: أبعد وأسرع ومحصّن من التداخل الكهربي.','Fibre carries data as light: further, faster, and immune to electrical interference.'],['Fiber optics'],{
   explain:X(`<p>الفايبر بيبعت <b>نبضات ضوء</b> جوه خيط زجاج رفيع. مفيش EMI، وبيوصل لمسافات كبيرة.</p>
${fiber()}
<h3>Single Mode و Multimode</h3><table><tr><th></th><th>Single-Mode (SMF)</th><th>Multimode (MMF)</th></tr><tr><td>القلب (Core)</td><td>9 µm</td><td>50 أو 62.5 µm</td></tr><tr><td>المصدر</td><td>ليزر</td><td>LED أو VCSEL</td></tr><tr><td>المسافة</td><td>كيلومترات (مثلاً 10 كم فأكثر)</td><td>مئات الأمتار (OM3 حوالي 300م على 10G)</td></tr><tr><td>اللون الشائع للغلاف</td><td>أصفر</td><td>برتقالي أو Aqua</td></tr><tr><td>التكلفة</td><td>مكلف في الأجهزة</td><td>أرخص</td></tr></table>
<h3>الموصلات والمرسلات</h3><ul><li><b>SC</b> (مربع push-pull)، <b>LC</b> (صغير، الأشهر مع SFP)، <b>ST</b> (bayonet دوّار قديم)، <b>FC</b> (لولبي).</li><li><b>SFP</b> 1G، <b>SFP+</b> 10G، <b>QSFP</b> 40G (QSFP28 = 100G). قابلة للتغيير (Hot-swap) وبتتحدد حسب المسافة والنوع.</li></ul>
<h3>الأعطال</h3><ul><li><b>Attenuation:</b> فقد الإشارة (dB) مع المسافة والوصلات.</li><li>التراب على الموصل أكبر سبب. نضّفه.</li><li>انحناءة حادة بتسرّب الضوء.</li><li><b>Splicing:</b> لحام الفايبر (Fusion) أو ميكانيكي. و<b>الاختبار</b> بـ Power meter أو OTDR.</li></ul>
<div class="callout"><b>أمان:</b> ماتبصّش في طرف فايبر شغال: الليزر ممكن يضر العين.</div>`,`<p>Fibre sends <b>light pulses</b> through a thin glass strand. No EMI, and it reaches long distances.</p>
${fiber()}
<h3>Single-mode and multimode</h3><table><tr><th></th><th>Single-mode (SMF)</th><th>Multimode (MMF)</th></tr><tr><td>Core</td><td>9 µm</td><td>50 or 62.5 µm</td></tr><tr><td>Source</td><td>Laser</td><td>LED or VCSEL</td></tr><tr><td>Distance</td><td>Kilometres (10 km and more)</td><td>Hundreds of metres (OM3 about 300 m at 10G)</td></tr><tr><td>Common jacket colour</td><td>Yellow</td><td>Orange or aqua</td></tr><tr><td>Cost</td><td>Costly optics</td><td>Cheaper</td></tr></table>
<h3>Connectors and transceivers</h3><ul><li><b>SC</b> (square push-pull), <b>LC</b> (small, the usual one with SFP), <b>ST</b> (older twist bayonet), <b>FC</b> (screw).</li><li><b>SFP</b> 1G, <b>SFP+</b> 10G, <b>QSFP</b> 40G (QSFP28 = 100G). Hot-swappable and chosen by distance and type.</li></ul>
<h3>Faults</h3><ul><li><b>Attenuation:</b> signal loss (dB) with distance and joints.</li><li>Dirt on the connector is the top cause. Clean it.</li><li>A sharp bend leaks light.</li><li><b>Splicing:</b> fusion or mechanical. <b>Testing</b> with a power meter or OTDR.</li></ul>
<div class="callout"><b>Safety:</b> never look into a live fibre end: lasers can hurt the eye.</div>`),
   terms:[T('SMF / MMF','أحادي / متعدد المسار','Single / multi mode'),T('Core / Cladding','القلب / الغلاف الزجاجي','Core / glass cladding'),T('LC / SC / ST / FC','أنواع الموصلات','Connector types'),T('SFP / SFP+ / QSFP','مرسلات 1G / 10G / 40G','1G / 10G / 40G transceivers'),T('Attenuation','فقد الإشارة','Signal loss'),T('OTDR','جهاز اختبار الفايبر','Fibre test instrument')],
   quiz:[Q(['فايبر لمسافة 10 كم؟','Fibre for a 10 km run?'],[['Single-Mode','Single-mode'],['Multimode OM1','Multimode OM1'],['UTP','UTP'],['Coax','Coax']],0,['ليزر على قلب 9µm.','Laser on a 9µm core.']),Q(['SFP+ سرعته؟','SFP+ speed?'],[['10G','10G'],['1G','1G'],['100M','100M'],['40G','40G']],0,['10 Gbps.','10 Gbps.'])]});

  var eth=les('eth',['معايير الإيثرنت والـ Frame','Ethernet standards and the frame'],['إيثرنت = IEEE 802.3. كل سرعة ليها اسم، والـ Frame ليه شكل ثابت.','Ethernet = IEEE 802.3. Each speed has a name and the frame has a fixed format.'],['Ethernet','Interface troubleshooting'],{
   explain:X(`<h3>المعايير الشائعة (IEEE 802.3)</h3><table><tr><th>الاسم</th><th>السرعة</th><th>الوسط</th></tr><tr><td>10BASE-T</td><td>10 Mbps</td><td>UTP Cat3+</td></tr><tr><td>100BASE-TX (Fast)</td><td>100 Mbps</td><td>UTP Cat5</td></tr><tr><td>1000BASE-T (Gigabit)</td><td>1 Gbps</td><td>UTP Cat5e+</td></tr><tr><td>10GBASE-T</td><td>10 Gbps</td><td>Cat6a</td></tr><tr><td>1000BASE-LX/SX</td><td>1 Gbps</td><td>فايبر</td></tr><tr><td>10GBASE-SR/LR</td><td>10 Gbps</td><td>فايبر MMF/SMF</td></tr></table>
<h3>الـ Ethernet Frame</h3><p>الحقول بالترتيب: <b>Preamble</b> (7 بايت) + <b>SFD</b> (1) + <b>Destination MAC</b> (6) + <b>Source MAC</b> (6) + <b>Type/Length</b> (2) + <b>Data</b> (46-1500) + <b>FCS</b> (4).</p><ul><li>أقل حجم Frame = <b>64 بايت</b>، وأقصى = 1518 (من غير الـ VLAN tag).</li><li><b>MTU</b> = أقصى payload = <b>1500 بايت</b>. (Jumbo frames حوالي 9000 اختيارياً).</li><li><b>FCS</b> بيكتشف التلف: لو غلط الـ Frame بيتمسح.</li></ul>
<h3>Auto-negotiation والـ Speed/Duplex</h3><p>الجهازين بيتفقوا لوحدهم على أعلى سرعة و duplex مشتركين. لو طرف ثابت (hard-coded) والتاني auto، ممكن يحصل <b>Duplex mismatch</b>: بطء شديد، <b>late collisions</b>، وأخطاء CRC.</p>
<h3>تشخيص البورت</h3><ul><li><code>show interfaces g0/1</code>: الحالة، السرعة، duplex، وعدادات الأخطاء.</li><li><b>CRC / input errors:</b> كابل أو duplex أو تداخل.</li><li><b>up/up</b> سليم، <b>up/down</b> مشكلة L2، <b>down/down</b> مشكلة فيزيائية (كابل).</li></ul>`,`<h3>Common standards (IEEE 802.3)</h3><table><tr><th>Name</th><th>Speed</th><th>Medium</th></tr><tr><td>10BASE-T</td><td>10 Mbps</td><td>UTP Cat3+</td></tr><tr><td>100BASE-TX (Fast)</td><td>100 Mbps</td><td>UTP Cat5</td></tr><tr><td>1000BASE-T (Gigabit)</td><td>1 Gbps</td><td>UTP Cat5e+</td></tr><tr><td>10GBASE-T</td><td>10 Gbps</td><td>Cat6a</td></tr><tr><td>1000BASE-LX/SX</td><td>1 Gbps</td><td>Fibre</td></tr><tr><td>10GBASE-SR/LR</td><td>10 Gbps</td><td>MMF/SMF fibre</td></tr></table>
<h3>The Ethernet frame</h3><p>Fields in order: <b>Preamble</b> (7 bytes) + <b>SFD</b> (1) + <b>Destination MAC</b> (6) + <b>Source MAC</b> (6) + <b>Type/Length</b> (2) + <b>Data</b> (46-1500) + <b>FCS</b> (4).</p><ul><li>Minimum frame = <b>64 bytes</b>, maximum = 1518 (without the VLAN tag).</li><li><b>MTU</b> = maximum payload = <b>1500 bytes</b> (optional jumbo frames about 9000).</li><li><b>FCS</b> detects corruption: a bad frame is dropped.</li></ul>
<h3>Auto-negotiation and speed/duplex</h3><p>The two ends agree by themselves on the highest common speed and duplex. If one side is hard-coded and the other is auto, you may get a <b>duplex mismatch</b>: heavy slowness, <b>late collisions</b> and CRC errors.</p>
<h3>Port diagnosis</h3><ul><li><code>show interfaces g0/1</code>: status, speed, duplex and error counters.</li><li><b>CRC / input errors:</b> cable, duplex or interference.</li><li><b>up/up</b> healthy, <b>up/down</b> an L2 problem, <b>down/down</b> a physical (cable) problem.</li></ul>`),
   terms:[T('802.3','معيار إيثرنت','Ethernet standard'),T('MTU','أقصى payload = 1500','Max payload = 1500'),T('FCS','فحص التلف','Corruption check'),T('Auto-negotiation','اتفاق تلقائي على السرعة','Automatic speed agreement'),T('Duplex mismatch','عدم توافق duplex','Duplex disagreement'),T('CRC error','frame تالف','Damaged frame')],
   mistakes:[B('تثبيت السرعة على طرف وترك الطرف التاني auto: بيعمل duplex mismatch. ثبّت الاتنين أو سيب الاتنين auto.','Hard-coding one side and leaving the other auto causes a duplex mismatch. Fix both or leave both auto.')],
   cmds:[['show interfaces g0/1',B('حالة وأخطاء البورت','Port status and errors')],['show interfaces status',B('ملخص كل البورتات','All ports summary')],['speed 100',B('ثبّت السرعة','Fix the speed')],['duplex full',B('ثبّت الـ duplex','Fix the duplex')]],
   quiz:[Q(['أقصى payload في Ethernet عادي؟','Maximum payload in standard Ethernet?'],[['1500 بايت','1500 bytes'],['64 بايت','64 bytes'],['9000 بايت','9000 bytes'],['1518 payload','1518 payload']],0,['MTU = 1500.','MTU = 1500.']),Q(['البورت up/down غالباً؟','A port in up/down state is usually?'],[['مشكلة L2','An L2 problem'],['كابل مقطوع','A cut cable'],['سليم','Healthy'],['مقفول إدارياً','Admin shut']],0,['line up, protocol down.','Line up, protocol down.'])]});

  L._ch1={intro:intro,ntypes:ntypes,topo:topos,devices2:devs,perf:perf,comm:comm,osi:osi,tcpip:tcpip,tx:tx,copper:copper,wiring:wiring,fiber:fiberL,eth:eth};
  var t=L.tracks.filter(function(x){return x.id==='ccna'})[0];
  Object.keys(L._ch1).forEach(function(k){var l=L._ch1[k];l.track='ccna';L.lessons['ccna--'+k]=l});
})();
