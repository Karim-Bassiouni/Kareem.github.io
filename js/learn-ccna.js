/* CCNA track, unit 1: network fundamentals. Written in my own words; each lesson links to the source it follows. */
(function(){var L=KT.learn;
  var SRC={name:"Jeremy's IT Lab: CCNA",url:'https://www.jeremysitlab.com/'};
  function B(a,e){return{ar:a,en:e}}
  var net={w:640,h:330};
  function mac(a,b){return{ar:a,en:b}}

  /* ---- shared text for the bits scene ---- */
  function bitsT(stepsAr,stepsEn,lang){return{ar:{ip:'عنوان الـ IP',ipN:'',mask:'الماسك',maskN:'',net:'عنوان الشبكة',netN:'',bc:'البرودكاست',bcN:'',range:'نطاق الأجهزة',rangeN:'',cnt:'عدد الأجهزة',cntN:'',lgN:'بتّات الشبكة (ثابتة)',lgH:'بتّات الأجهزة (بتتغير)',steps:stepsAr},
    en:{ip:'IP address',ipN:'',mask:'Mask',maskN:'',net:'Network address',netN:'',bc:'Broadcast',bcN:'',range:'Usable range',rangeN:'',cnt:'Host count',cntN:'',lgN:'network bits (fixed)',lgH:'host bits (change)',steps:stepsEn}}}

  var U1={id:'u1',name:B('الوحدة 1: أساسيات الشبكات','Unit 1: Network fundamentals'),blurb:B('الأجهزة، الطبقات، العناوين، وإزاي الداتا بتوصل من جهاز لجهاز.','Devices, layers, addresses, and how data gets from one device to another.'),lessons:[

  /* 1 ---------------------------------------------------------------- */
  {id:'devices',title:B('الشبكة وأجهزتها: سويتش وراوتر وغيرهم','Networks and their devices: switch, router and friends'),
   idea:B('السويتش بيوصّل الأجهزة جوه شبكة واحدة، والراوتر بيوصّل الشبكات ببعض.','A switch connects devices inside one network; a router connects networks to each other.'),
   skills:['Networking fundamentals'],source:SRC,
   c:{explain:B(`
<p>الشبكة ببساطة هي <b>أجهزة بتتكلم مع بعض</b>. عشان ده يحصل محتاجين: جهاز يبعت (كمبيوتر)، جهاز يستقبل (سيرفر مثلاً)، وحاجة في النص توصّلهم. الحاجة اللي في النص هي أجهزة الشبكة.</p>
<h3>الأجهزة الأساسية</h3>
<ul>
<li><b>Endpoint (الجهاز الطرفي):</b> أي جهاز بيبدأ أو بينهي الاتصال: لاب توب، موبايل، طابعة، كاميرا IP، سيرفر.</li>
<li><b>Switch (السويتش):</b> بيوصّل الأجهزة اللي في <b>نفس الشبكة المحلية (LAN)</b>. بيشتغل بعناوين الـ MAC، وبيبعت الداتا للجهاز المطلوب بس.</li>
<li><b>Router (الراوتر):</b> بيوصّل <b>شبكة بشبكة تانية</b>، وبيشتغل بعناوين الـ IP. لما جهازك يكلم حاجة برّا شبكتك (إنترنت مثلاً) الراوتر هو الباب اللي بيعدّي منه.</li>
<li><b>Firewall (الفايروول):</b> بيفلتر الترافيك: يسمح بحاجات ويمنع حاجات حسب قواعد.</li>
<li><b>Access Point (الأكسس بوينت):</b> بيوصّل الأجهزة اللاسلكية (Wi-Fi) بالشبكة السلكية.</li>
</ul>
<div class="analogy">تشبيه: السويتش زي <b>موظف الاستقبال جوه عمارة واحدة</b> بيعرف كل ساكن في أنهي شقة. الراوتر زي <b>بوابة العمارة</b>: أي حد رايح عمارة تانية لازم يعدّي عليها.</div>
<h3>LAN و WAN</h3>
<p><b>LAN</b> شبكة محلية في مكان واحد (مكتب، مصنع، بيت). <b>WAN</b> شبكة واسعة بتربط أماكن بعيدة ببعض (فرعين، أو شركتك والإنترنت). الإنترنت نفسه هو WAN ضخمة.</p>
<h3>اللي لازم تاخد بالك منه</h3>
<p>الراوتر اللي في البيت عندنا غالباً <b>3 أجهزة في علبة واحدة</b>: راوتر + سويتش (البورتات) + أكسس بوينت (الواي فاي). في الشغل بنفصلهم، وعشان كده لازم تفهم دور كل واحد لوحده.</p>`,`
<p>A network is simply <b>devices talking to each other</b>. For that you need a sender (a computer), a receiver (a server, say) and something in the middle that connects them. That middle part is the network devices.</p>
<h3>The core devices</h3>
<ul>
<li><b>Endpoint:</b> any device that starts or ends a conversation: laptop, phone, printer, IP camera, server.</li>
<li><b>Switch:</b> connects devices inside the <b>same local network (LAN)</b>. It works with MAC addresses and sends data only to the device that needs it.</li>
<li><b>Router:</b> connects <b>one network to another</b> and works with IP addresses. When your PC talks to something outside your network (the internet, say), the router is the door it goes through.</li>
<li><b>Firewall:</b> filters traffic: allows some things and blocks others based on rules.</li>
<li><b>Access Point:</b> joins wireless (Wi-Fi) devices to the wired network.</li>
</ul>
<div class="analogy">Analogy: a switch is the <b>receptionist inside one building</b> who knows which flat every resident lives in. A router is the <b>building gate</b>: anyone going to a different building has to pass through it.</div>
<h3>LAN and WAN</h3>
<p>A <b>LAN</b> is a local network in one place (office, factory, home). A <b>WAN</b> links far-apart places (two branches, or your company and the internet). The internet itself is one huge WAN.</p>
<h3>Watch out</h3>
<p>The box at home is usually <b>three devices in one</b>: router + switch (the ports) + access point (the Wi-Fi). At work they are separate, which is why you must understand each role on its own.</p>`),
   terms:[['LAN',B('شبكة محلية في مكان واحد','Local network in one place')],['WAN',B('شبكة واسعة بتربط أماكن بعيدة','Network linking distant sites')],['Switch',B('بيوصّل أجهزة نفس الشبكة بعناوين MAC','Connects devices in one network using MAC addresses')],['Router',B('بيوصّل شبكات ببعض بعناوين IP','Connects networks using IP addresses')],['Firewall',B('بيسمح ويمنع الترافيك بقواعد','Allows or blocks traffic by rules')],['Endpoint',B('جهاز طرفي: كمبيوتر، سيرفر، كاميرا...','End device: PC, server, camera...')]],
   mistakes:[B('<b>الغلط:</b> "السويتش بيوصّل شبكتين ببعض". <b>الصح:</b> ده شغل الراوتر. السويتش (العادي) بيشتغل جوه شبكة واحدة.','<b>Wrong:</b> "a switch connects two networks". <b>Right:</b> that is a router’s job. A regular switch works inside one network.'),B('الامتحان بيسأل كتير: أنهي جهاز بيشتغل بـ MAC وأنهي بـ IP. السويتش = MAC، الراوتر = IP.','The exam often asks which device uses MAC and which uses IP. Switch = MAC, router = IP.')],
   scene:{type:'flow',cfg:{w:640,h:330,
     nodes:[{id:'p1',x:80,y:70,label:'PC1',icon:'💻'},{id:'p2',x:80,y:255,label:'PC2',icon:'💻'},{id:'sw',x:270,y:162,label:'Switch',icon:'🔀',kind:'switch'},{id:'r',x:440,y:162,label:'Router',icon:'🧭',kind:'router'},{id:'net',x:578,y:162,label:'Internet',icon:'☁️',w:92}],
     links:[['p1','sw'],['p2','sw'],['sw','r'],['r','net']],
     steps:[
      {ar:'PC1 عايز يكلّم PC2. الاتنين في نفس الشبكة (LAN)، فالسويتش لوحده كفاية.',en:'PC1 wants to talk to PC2. Both are in the same LAN, so the switch alone is enough.',act:[['fly','p1>sw>p2','pri','PC1→PC2'],['mark','sw','ok']]},
      {ar:'الراوتر ماتدخلش هنا خالص. الداتا اتحركت جوه الشبكة بس.',en:'The router was not involved at all. The data stayed inside the network.',act:[['note','sw',{ar:'LAN فقط',en:'LAN only'},'ok']]},
      {ar:'دلوقتي PC1 عايز يفتح موقع على الإنترنت. ده برّا شبكته، فالطلب بيعدّي على السويتش ثم الراوتر.',en:'Now PC1 wants a website on the internet. That is outside its network, so the request goes through the switch, then the router.',act:[['fly','p1>sw>r','pri','request'],['mark','r','warn']]},
      {ar:'الراوتر هو اللي بيطلّع الطلب للإنترنت (الـ WAN).',en:'The router is what sends the request out to the internet (the WAN).',act:[['fly','r>net','ret','request'],['note','r',{ar:'بوابة للخارج',en:'gateway out'},'warn']]},
      {ar:'الرد بيرجع بنفس الطريق: إنترنت ثم راوتر ثم سويتش ثم PC1.',en:'The reply comes back the same way: internet, router, switch, PC1.',act:[['fly','net>r>sw>p1','ok','reply']]}]}},
   quiz:[{q:B('أنهي جهاز بيوصّل شبكة بشبكة تانية؟','Which device connects one network to another?'),o:[B('السويتش','Switch'),B('الراوتر','Router'),B('الأكسس بوينت','Access point'),B('الكابل','Cable')],a:1,e:B('الراوتر بيشتغل بالـ IP وبيربط الشبكات.','A router works with IP and links networks.')},
         {q:B('PC1 بيكلّم PC2 وهما على نفس السويتش وفي نفس الشبكة. هل الراوتر لازم يدخل؟','PC1 talks to PC2, both on the same switch and network. Must the router be involved?'),o:[B('أيوه دايماً','Yes, always'),B('لأ، السويتش كفاية','No, the switch is enough'),B('بس لو الداتا كبيرة','Only for large data'),B('بس بالليل','Only at night')],a:1,e:B('الراوتر بنحتاجه بس لما الهدف برّا الشبكة.','The router is only needed when the target is outside the network.')},
         {q:B('السويتش بيقرر يبعت الداتا فين بناءً على إيه؟','What does a switch use to decide where to send data?'),o:[B('عنوان IP','IP address'),B('عنوان MAC','MAC address'),B('اسم الجهاز','Device name'),B('رقم البورت TCP','TCP port')],a:1,e:B('السويتش (Layer 2) بيشتغل بعناوين MAC.','A switch (Layer 2) works with MAC addresses.')}]}},

  /* 2 ---------------------------------------------------------------- */
  {id:'layers',title:B('نموذج OSI و TCP/IP: الداتا بتتغلّف إزاي','OSI and TCP/IP: how data gets wrapped'),
   idea:B('الاتصال مقسّم لطبقات، وكل طبقة بتضيف "ظرف" حوالين الداتا قبل ما تتبعت.','Communication is split into layers, and each layer adds an "envelope" around the data before it is sent.'),
   skills:['OSI model','TCP/IP'],source:SRC,
   c:{explain:B(`
<p>عشان الأجهزة والبرامج من شركات مختلفة تتكلم مع بعض، الاتصال اتقسّم لـ <b>طبقات (Layers)</b>. كل طبقة ليها شغل واحد واضح، وبتعتمد على اللي تحتها. لو حصلت مشكلة، تعرف تدوّر في أنهي طبقة.</p>
<h3>نموذج OSI (7 طبقات) من فوق لتحت</h3>
<ol>
<li><b>Application (7):</b> البرنامج اللي بتتعامل معاه: المتصفح، الإيميل. بروتوكولات: HTTP, DNS, SMTP.</li>
<li><b>Presentation (6):</b> شكل الداتا: ترميز، تشفير، ضغط.</li>
<li><b>Session (5):</b> فتح الجلسة وإدارتها وقفلها.</li>
<li><b>Transport (4):</b> توصيل بين برنامج وبرنامج، بالـ Ports. TCP (موثوق) أو UDP (سريع).</li>
<li><b>Network (3):</b> العناوين (IP) والتوجيه بين الشبكات. هنا بيشتغل الراوتر.</li>
<li><b>Data Link (2):</b> التوصيل جوه الشبكة المحلية بعناوين MAC. هنا بيشتغل السويتش.</li>
<li><b>Physical (1):</b> الكابلات والإشارات والبتّات (0 و 1).</li>
</ol>
<div class="analogy">حفظ الترتيب من تحت لفوق: <b>P</b>lease <b>D</b>o <b>N</b>ot <b>T</b>hrow <b>S</b>ausage <b>P</b>izza <b>A</b>way.</div>
<h3>نموذج TCP/IP (اللي الإنترنت بيمشي عليه فعلاً)</h3>
<p>أبسط: <b>Application</b> (بيجمع 5-6-7)، <b>Transport</b>، <b>Internet</b> (= Network)، <b>Link</b> (Data Link + Physical). كورس CCNA بيستخدم الاتنين، فلازم تعرفهم.</p>
<h3>التغليف (Encapsulation)</h3>
<p>لما جهاز يبعت داتا، كل طبقة بتضيف <b>Header</b> (وأحياناً Trailer) حوالين اللي جاي من فوقها. ولكل مرحلة اسم:</p>
<ul>
<li>الداتا من البرنامج: <b>Data</b></li>
<li>بعد ما Transport يضيف TCP header: <b>Segment</b></li>
<li>بعد ما Network يضيف IP header: <b>Packet</b></li>
<li>بعد ما Data Link يضيف Ethernet header و FCS: <b>Frame</b></li>
<li>على السلك: <b>Bits</b></li>
</ul>
<p>الجهاز المستقبل بيعمل العكس بالظبط (<b>Decapsulation</b>): كل طبقة تفتح الـ header بتاعها وتسلّم الباقي للي فوقها لحد ما الداتا توصل للبرنامج.</p>
<div class="callout"><b>ملحوظة مهمة:</b> الـ Header فيه معلومات التوصيل: عناوين، أرقام بورتات. لما بتقول "الراوتر بيفتح الـ packet" يعني بيقرأ الـ IP header عشان يعرف يوجّه.</div>`,`
<p>So that devices and software from different vendors can talk, communication is split into <b>layers</b>. Each layer has one clear job and relies on the one below. When something breaks, you can ask: in which layer?</p>
<h3>The OSI model (7 layers), top to bottom</h3>
<ol>
<li><b>Application (7):</b> the program you use: browser, mail. Protocols: HTTP, DNS, SMTP.</li>
<li><b>Presentation (6):</b> data format: encoding, encryption, compression.</li>
<li><b>Session (5):</b> opening, managing and closing sessions.</li>
<li><b>Transport (4):</b> delivery between programs using ports. TCP (reliable) or UDP (fast).</li>
<li><b>Network (3):</b> addressing (IP) and routing between networks. Routers work here.</li>
<li><b>Data Link (2):</b> delivery inside the local network using MAC addresses. Switches work here.</li>
<li><b>Physical (1):</b> cables, signals and bits (0s and 1s).</li>
</ol>
<div class="analogy">To remember bottom to top: <b>P</b>lease <b>D</b>o <b>N</b>ot <b>T</b>hrow <b>S</b>ausage <b>P</b>izza <b>A</b>way.</div>
<h3>The TCP/IP model (what the internet really uses)</h3>
<p>Simpler: <b>Application</b> (covers 5-6-7), <b>Transport</b>, <b>Internet</b> (= Network), <b>Link</b> (Data Link + Physical). CCNA uses both, so know both.</p>
<h3>Encapsulation</h3>
<p>When a device sends data, each layer adds a <b>header</b> (sometimes a trailer) around what came from above. Each stage has a name:</p>
<ul>
<li>Data from the application: <b>Data</b></li>
<li>After Transport adds the TCP header: <b>Segment</b></li>
<li>After Network adds the IP header: <b>Packet</b></li>
<li>After Data Link adds the Ethernet header and FCS: <b>Frame</b></li>
<li>On the wire: <b>Bits</b></li>
</ul>
<p>The receiver does the exact opposite (<b>decapsulation</b>): each layer opens its own header and passes the rest up until the data reaches the application.</p>
<div class="callout"><b>Important:</b> the header carries delivery information: addresses and port numbers. "A router opens the packet" means it reads the IP header to decide where to route.</div>`),
   terms:[['Encapsulation',B('كل طبقة بتضيف header حوالين الداتا','Each layer adds a header around the data')],['PDU',B('وحدة الداتا في كل طبقة: Segment / Packet / Frame / Bits','The unit of data at each layer: Segment / Packet / Frame / Bits')],['TCP',B('نقل موثوق: بيتأكد إن كل حاجة وصلت','Reliable transport: makes sure everything arrived')],['UDP',B('نقل سريع بدون تأكيد (صوت، فيديو، DNS)','Fast transport without confirmation (voice, video, DNS)')],['Port',B('رقم بيحدد البرنامج المقصود: 80 ويب، 443 HTTPS، 53 DNS، 22 SSH','Number selecting the target program: 80 web, 443 HTTPS, 53 DNS, 22 SSH')],['FCS',B('تشيك في آخر الـ Frame بيكتشف التلف','Check at the end of a frame that detects corruption')]],
   mistakes:[B('<b>غلط شائع:</b> الخلط بين Segment و Packet و Frame. اربطهم بالطبقة: Transport = Segment، Network = Packet، Data Link = Frame.','<b>Common mix-up:</b> Segment vs Packet vs Frame. Tie each to a layer: Transport = Segment, Network = Packet, Data Link = Frame.'),B('في الامتحان: "الراوتر بيشتغل في أنهي Layer؟" = 3. "السويتش؟" = 2.','In the exam: "which layer does a router work at?" = 3. "A switch?" = 2.')],
   scene:{type:'layers',cfg:{steps:[
      {ar:'برنامجك (المتصفح مثلاً) سلّم الداتا لطبقة التطبيق. لسه مفيش headers.',en:'Your program (a browser, say) hands data to the application layer. No headers yet.',show:['data'],pdu:{ar:'Data',en:'Data'},side:'s',layer:0},
      {ar:'طبقة Transport ضافت TCP header (فيه رقم البورت). بقت Segment.',en:'The Transport layer added a TCP header (with the port number). It is now a Segment.',show:['tcp','data'],pdu:{ar:'Segment',en:'Segment'},side:'s',layer:1},
      {ar:'طبقة Network ضافت IP header (عنوان المصدر والوجهة). بقت Packet.',en:'The Network layer added an IP header (source and destination address). It is now a Packet.',show:['ip','tcp','data'],pdu:{ar:'Packet',en:'Packet'},side:'s',layer:2},
      {ar:'طبقة Data Link ضافت Ethernet header (عناوين MAC) و FCS في الآخر. بقت Frame.',en:'The Data Link layer added an Ethernet header (MAC addresses) and an FCS at the end. It is now a Frame.',show:['eth','ip','tcp','data','fcs'],pdu:{ar:'Frame',en:'Frame'},side:'s',layer:3},
      {ar:'طبقة Physical حوّلت الـ Frame لإشارات (Bits) على السلك.',en:'The Physical layer turned the frame into signals (bits) on the wire.',show:['eth','ip','tcp','data','fcs'],bits:true,pdu:{ar:'Bits',en:'Bits'},side:'s',layer:4},
      {ar:'المستقبل استلم الـ Bits على الطبقة الفيزيائية.',en:'The receiver gets the bits at its Physical layer.',show:['eth','ip','tcp','data','fcs'],bits:true,pdu:{ar:'Bits',en:'Bits'},side:'r',layer:4},
      {ar:'Data Link بيفتح الـ Ethernet header ويتأكد من الـ FCS ويشيلهم.',en:'Data Link opens the Ethernet header, checks the FCS and removes them.',show:['eth','ip','tcp','data','fcs'],pdu:{ar:'Frame',en:'Frame'},side:'r',layer:3},
      {ar:'Network بيقرأ الـ IP header ويشيله. فاضل Segment.',en:'Network reads the IP header and removes it. A Segment is left.',show:['tcp','data'],pdu:{ar:'Segment',en:'Segment'},side:'r',layer:2},
      {ar:'Transport بيقرأ البورت ويشيل الـ TCP header ويسلّم للبرنامج الصح.',en:'Transport reads the port, removes the TCP header and hands the data to the right program.',show:['data'],pdu:{ar:'Data',en:'Data'},side:'r',layer:1},
      {ar:'الداتا وصلت للبرنامج زي ما كانت بالظبط.',en:'The data reached the program exactly as it was sent.',show:['data'],pdu:{ar:'Data',en:'Data'},side:'r',layer:0}]}},
   quiz:[{q:B('اسم الوحدة بعد ما طبقة Network تضيف IP header؟','What is the unit called after the Network layer adds the IP header?'),o:[B('Segment','Segment'),B('Packet','Packet'),B('Frame','Frame'),B('Bits','Bits')],a:1,e:B('IP header = Packet.','IP header = Packet.')},
         {q:B('الراوتر بيشتغل في أنهي طبقة OSI؟','Which OSI layer does a router work at?'),o:[B('الطبقة 1','Layer 1'),B('الطبقة 2','Layer 2'),B('الطبقة 3','Layer 3'),B('الطبقة 4','Layer 4')],a:2,e:B('الطبقة 3 (Network) فيها عناوين الـ IP والتوجيه.','Layer 3 (Network) holds IP addressing and routing.')},
         {q:B('رقم البورت بيتحط في header أنهي طبقة؟','Which layer’s header carries the port number?'),o:[B('Transport','Transport'),B('Network','Network'),B('Data Link','Data Link'),B('Physical','Physical')],a:0,e:B('البورتات بتاعة TCP/UDP يعني طبقة Transport.','Ports belong to TCP/UDP, which is the Transport layer.')}]}},

  /* 3 ---------------------------------------------------------------- */
  {id:'mac',title:B('السويتش بيتعلّم عناوين MAC إزاي','How a switch learns MAC addresses'),
   idea:B('السويتش بيبص على عنوان المرسِل في كل frame ويسجّله في جدول، وبعد كده يبعت للجهاز الصح بس.','A switch reads the sender address of every frame, records it in a table, and from then on sends only to the right device.'),
   skills:['Switching','MAC address table'],source:SRC,
   c:{explain:B(`
<p>كل كارت شبكة ليه عنوان فيزيائي فريد اسمه <b>MAC address</b>: 48 بت بتتكتب 12 خانة هيكس، زي <code>AAAA.BBBB.CCCC</code>. أول نصفه (24 بت) بيحدد الشركة المصنّعة (OUI).</p>
<p>السويتش مش مبرمج بالأجهزة اللي متوصلة بيه. بيتعلّم لوحده من الترافيك، بالقواعد دي:</p>
<h3>القواعد التلاتة</h3>
<ol>
<li><b>Learn (تعلّم):</b> أي frame داخل على بورت، السويتش بيسجّل <b>الـ Source MAC</b> مع رقم البورت في <b>MAC address table</b>.</li>
<li><b>Forward (وجّه):</b> لو الـ Destination MAC موجود في الجدول، الـ frame بيتبعت <b>للبورت ده بس</b>.</li>
<li><b>Flood (غرّق):</b> لو الـ Destination MAC <b>مش</b> في الجدول (Unknown Unicast)، أو لو الـ frame Broadcast، بيتبعت على <b>كل البورتات ما عدا اللي جه منه</b>.</li>
</ol>
<p>الجهاز المقصود لما يرد، السويتش يتعلّم عنوانه هو كمان، ومن بعدها الاتصال بيبقى مباشر بين الاتنين بس.</p>
<h3>Aging</h3>
<p>السجلات مش دايمة: لو جهاز سكت <b>300 ثانية</b> (الافتراضي في Cisco) السجل بيتمسح. ده عشان لو الجهاز اتنقل لبورت تاني الجدول يتحدّث.</p>
<div class="callout tip"><b>ليه ده مهم؟</b> بدل ما كل الأجهزة تسمع كل الترافيك (زي الـ hub القديم)، كل بورت بقى ليه قناة خاصة. ده بيزوّد السرعة والأمان.</div>`,`
<p>Every network card has a unique physical address called a <b>MAC address</b>: 48 bits written as 12 hex digits like <code>AAAA.BBBB.CCCC</code>. The first half (24 bits) identifies the manufacturer (OUI).</p>
<p>A switch is not told which devices are plugged in. It learns from traffic using three rules:</p>
<h3>The three rules</h3>
<ol>
<li><b>Learn:</b> for any frame arriving on a port, the switch records the <b>source MAC</b> with that port number in the <b>MAC address table</b>.</li>
<li><b>Forward:</b> if the <b>destination MAC</b> is in the table, the frame goes out <b>that port only</b>.</li>
<li><b>Flood:</b> if the destination MAC is <b>not</b> in the table (unknown unicast), or the frame is a broadcast, it is sent out <b>every port except the one it came in on</b>.</li>
</ol>
<p>When the target replies, the switch learns its address too, and from then on the conversation is direct between the two only.</p>
<h3>Aging</h3>
<p>Entries are not permanent: if a device is silent for <b>300 seconds</b> (the Cisco default) the entry is removed. That keeps the table correct if a device moves to another port.</p>
<div class="callout tip"><b>Why it matters:</b> instead of every device hearing all the traffic (like the old hub), each port gets its own private channel. That improves speed and security.</div>`),
   terms:[['MAC address',B('عنوان فيزيائي 48 بت للكارت','48-bit physical address of a NIC')],['MAC address table',B('جدول السويتش: MAC مقابل بورت (CAM table)','Switch table: MAC to port (CAM table)')],['Flooding',B('إرسال الـ frame على كل البورتات ما عدا اللي جه منه','Sending a frame out all ports except the incoming one')],['Unknown unicast',B('وجهته مش في الجدول فبيتعمله flood','Destination not in table, so it is flooded')],['Broadcast',B('FFFF.FFFF.FFFF: لكل الأجهزة','FFFF.FFFF.FFFF: for all devices')],['Aging time',B('300 ثانية افتراضياً قبل مسح السجل','300 seconds by default before an entry is removed')]],
   mistakes:[B('<b>غلط شائع:</b> السويتش بيتعلّم من الـ Destination. <b>الصح:</b> بيتعلّم من الـ <b>Source</b> وبيوجّه حسب الـ Destination.','<b>Common mistake:</b> thinking a switch learns from the destination. It learns from the <b>source</b> and forwards by the destination.'),B('الـ Broadcast مش بيتسجّل في الجدول أبداً لأنه مش Source حقيقي.','A broadcast address is never added to the table because it is never a real source.')],
   cmds:[['show mac address-table',B('اعرض الجدول كله','Show the whole table')],['show mac address-table dynamic',B('اعرض السجلات اللي اتعلّمت تلقائياً بس','Show only dynamically learned entries')],['clear mac address-table dynamic',B('امسح السجلات الديناميكية وسيب السويتش يتعلّم من الأول','Clear dynamic entries and let the switch relearn')],['show mac address-table aging-time',B('اعرض مدة الـ aging','Show the aging time')]],
   scene:{type:'flow',cfg:{w:640,h:330,
     nodes:[{id:'A',x:80,y:70,label:'A',sub:'AAAA',icon:'💻'},{id:'B',x:80,y:255,label:'B',sub:'BBBB',icon:'💻'},{id:'C',x:560,y:70,label:'C',sub:'CCCC',icon:'💻'},{id:'D',x:560,y:255,label:'D',sub:'DDDD',icon:'🖨️'},{id:'SW',x:320,y:162,label:'Switch',icon:'🔀',kind:'switch'}],
     links:[['A','SW'],['B','SW'],['C','SW'],['D','SW']],
     table:{title:{ar:'جدول الـ MAC في السويتش',en:'Switch MAC table'},cols:['MAC','Port'],empty:{ar:'الجدول فاضي. السويتش لسه ما اتعلّمش حاجة.',en:'The table is empty. The switch has learned nothing yet.'}},
     steps:[
      {ar:'A بيبعت frame لـ D. السويتش بيبص على الـ Source: "ده AAAA جاي من البورت 1" ويسجّله.',en:'A sends a frame to D. The switch looks at the source: "this is AAAA, from port 1" and records it.',act:[['fly','A>SW','pri','A→D'],['row',['AAAA','Fa0/1']],['note','SW',{ar:'اتعلّم A',en:'learned A'},'ok']]},
      {ar:'بيدوّر على D في الجدول فمش لاقيه (Unknown unicast). فبيعمل Flood: يبعت على كل البورتات ما عدا بورت A.',en:'It looks for D in the table and does not find it (unknown unicast). So it floods: out every port except A’s.',act:[['mark','SW','warn'],['fly','SW>B,SW>C,SW>D','warn','A→D']]},
      {ar:'B و C بيشوفوا إن الـ frame مش ليهم فبيتجاهلوه. D هو المقصود.',en:'B and C see the frame is not for them and ignore it. D is the target.',act:[['mark','B','bad',900],['mark','C','bad',900],['mark','D','ok']]},
      {ar:'D بيرد على A. السويتش بيتعلّم DDDD من البورت 4.',en:'D replies to A. The switch learns DDDD on port 4.',act:[['fly','D>SW','ret','D→A'],['row',['DDDD','Fa0/4']],['note','SW',{ar:'اتعلّم D',en:'learned D'},'ok']]},
      {ar:'A موجود في الجدول، فالرد بيروح لـ A بس: Unicast مباشر، من غير Flood.',en:'A is in the table, so the reply goes to A only: direct unicast, no flooding.',act:[['fly','SW>A','ok','D→A']]},
      {ar:'من هنا، أي frame من A لـ D بيمشي مباشرة بين الاتنين. B و C مابيسمعوش حاجة.',en:'From now on, a frame from A to D goes straight between the two. B and C hear nothing.',act:[['fly','A>SW>D','ok','A→D'],['note','SW',{ar:'Forward',en:'forward'},'ok']]}]}},
   quiz:[{q:B('السويتش بيتعلّم عنوان الـ MAC من أنهي حقل؟','From which field does a switch learn a MAC address?'),o:[B('Destination MAC','Destination MAC'),B('Source MAC','Source MAC'),B('عنوان IP','IP address'),B('رقم البورت TCP','TCP port number')],a:1,e:B('بيتعلّم من الـ Source، وبيوجّه حسب الـ Destination.','It learns from the source and forwards by destination.')},
         {q:B('وصل frame والـ Destination MAC مش في الجدول. إيه اللي بيحصل؟','A frame arrives and its destination MAC is not in the table. What happens?'),o:[B('بيتمسح','It is dropped'),B('بيتبعت على كل البورتات ما عدا بورت الدخول','It is sent out all ports except the incoming one'),B('بيرجع للمرسِل','It goes back to the sender'),B('بيتبعت للراوتر بس','It goes to the router only')],a:1,e:B('ده الـ Flooding.','That is flooding.')},
         {q:B('المدة الافتراضية للـ aging في Cisco؟','Default aging time on Cisco?'),o:[B('30 ثانية','30 seconds'),B('60 ثانية','60 seconds'),B('300 ثانية','300 seconds'),B('ساعة','One hour')],a:2,e:B('300 ثانية (5 دقايق).','300 seconds (5 minutes).')}]}},

  /* 4 ---------------------------------------------------------------- */
  {id:'ipv4',title:B('عنوان IPv4 والـ Subnet Mask','IPv4 addresses and the subnet mask'),
   idea:B('عنوان الـ IP له جزئين: شبكة وجهاز، والماسك هو اللي بيحدد فين الفاصل بينهم.','An IP address has two parts: network and host, and the mask decides where the split is.'),
   skills:['IPv4 addressing'],source:SRC,
   c:{explain:B(`
<p>عنوان IPv4 هو <b>32 بت</b> بنكتبه كـ 4 أرقام (octets) بينهم نقط، كل رقم من 0 لـ 255، زي <code>192.168.1.130</code>. كل رقم هو 8 بتّات.</p>
<h3>الشبكة والجهاز</h3>
<p>العنوان بيتقسم: <b>جزء الشبكة (Network)</b> ده زي اسم الشارع، و<b>جزء الجهاز (Host)</b> ده زي رقم العمارة. كل الأجهزة في نفس الشبكة بيشتركوا في جزء الشبكة.</p>
<h3>الـ Subnet Mask</h3>
<p>الماسك هو اللي بيقول كام بت للشبكة: <b>1</b> يعني "ده جزء شبكة"، و<b>0</b> يعني "ده جزء جهاز". الماسك دايماً 1s متتالية وبعدها 0s. بنكتبه إما <code>255.255.255.0</code> أو بشكل مختصر <b>/24</b> (عدد الـ 1s).</p>
<h3>إزاي نطلّع عنوان الشبكة</h3>
<p>بنعمل <b>AND</b> بين العنوان والماسك بت ببت. اللي بيطلع هو <b>Network address</b>: أول عنوان في الشبكة وماينفعش يتحط على جهاز. وآخر عنوان (كل بتّات الجهاز = 1) هو <b>Broadcast</b> وبرضه مش لجهاز. اللي بينهم هو العناوين اللي ينفع نديها لأجهزة.</p>
<h3>عناوين خاصة لازم تحفظها</h3>
<ul>
<li><b>Private:</b> <code>10.0.0.0/8</code> و <code>172.16.0.0/12</code> و <code>192.168.0.0/16</code>. مش بتتوجّه على الإنترنت.</li>
<li><b>Loopback:</b> <code>127.0.0.1</code>: الجهاز بيكلّم نفسه.</li>
<li><b>APIPA:</b> <code>169.254.x.x</code>: الجهاز مالقاش DHCP فادّى نفسه عنوان. لو شفته يبقى فيه مشكلة DHCP.</li>
</ul>
<p>جرّب بنفسك في الأنيميشن تحت: غيّر الـ IP والـ prefix وشوف الجدول بيتغير إزاي.</p>`,`
<p>An IPv4 address is <b>32 bits</b> written as 4 numbers (octets) separated by dots, each 0 to 255, like <code>192.168.1.130</code>. Each number is 8 bits.</p>
<h3>Network and host</h3>
<p>The address splits in two: the <b>network part</b> is like the street name and the <b>host part</b> is like the building number. All devices in the same network share the network part.</p>
<h3>The subnet mask</h3>
<p>The mask says how many bits belong to the network: <b>1</b> means "network bit", <b>0</b> means "host bit". A mask is always consecutive 1s followed by 0s. It is written as <code>255.255.255.0</code> or in short form <b>/24</b> (the count of 1s).</p>
<h3>Finding the network address</h3>
<p>Do a bitwise <b>AND</b> between the address and the mask. The result is the <b>network address</b>: the first address in the network, which can not be given to a device. The last address (all host bits = 1) is the <b>broadcast</b>, also not for a device. Everything in between can be assigned to devices.</p>
<h3>Special addresses to memorise</h3>
<ul>
<li><b>Private:</b> <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, <code>192.168.0.0/16</code>. Not routed on the internet.</li>
<li><b>Loopback:</b> <code>127.0.0.1</code>: the device talking to itself.</li>
<li><b>APIPA:</b> <code>169.254.x.x</code>: the device found no DHCP and gave itself an address. Seeing it means a DHCP problem.</li>
</ul>
<p>Try it yourself in the animation below: change the IP and the prefix and watch the table change.</p>`),
   terms:[['Octet',B('8 بتّات، رقم واحد من الأربعة','8 bits, one of the four numbers')],['Subnet mask',B('بيحدد بتّات الشبكة (1) وبتّات الجهاز (0)','Marks network bits (1) and host bits (0)')],['Prefix /n',B('عدد بتّات الشبكة','Number of network bits')],['Network address',B('أول عنوان: كل بتّات الجهاز 0','First address: all host bits 0')],['Broadcast address',B('آخر عنوان: كل بتّات الجهاز 1','Last address: all host bits 1')],['Default gateway',B('الراوتر اللي الجهاز بيعدّي منه لشبكات تانية','The router the device uses to reach other networks')]],
   mistakes:[B('<b>غلط شائع:</b> إعطاء جهاز عنوان الشبكة أو الـ Broadcast. الاتنين محجوزين.','<b>Common mistake:</b> assigning the network or broadcast address to a device. Both are reserved.'),B('جهازين مختلفين في الماسك لكن نفس الشبكة "ظاهرياً" مش هيتكلموا مباشرة. الماسك لازم يتوافق.','Two devices with mismatched masks will not talk directly even if the network looks the same. Masks must agree.')],
   cmds:[['ipconfig /all',B('ويندوز: اعرض الـ IP والماسك والـ gateway والـ DNS','Windows: show IP, mask, gateway and DNS')],['ip addr',B('لينكس: اعرض العناوين','Linux: show addresses')],['show ip interface brief',B('Cisco: حالة وعناوين البورتات','Cisco: interface status and addresses')]],
   scene:{type:'bits',cfg:{ip:'192.168.1.130',prefix:24,t:bitsT([
      'ده عنوان الجهاز. كل رقم متحوّل لـ 8 بتّات.',
      'الماسك: الأزرق (1) بتّات الشبكة والأصفر (0) بتّات الجهاز.',
      'عنوان الشبكة = IP AND Mask. كل بتّات الجهاز بتتصفّر.',
      'الـ Broadcast: كل بتّات الجهاز بتتحوّل لـ 1.',
      'الأجهزة بين أول عنوان بعد الشبكة وآخر عنوان قبل الـ Broadcast.',
      'عدد الأجهزة = 2 أُس عدد بتّات الجهاز − 2. اسحب الـ prefix وشوف الرقم بيتغير.'],
      ['This is the device address. Each number is shown as 8 bits.',
      'The mask: blue (1) bits are network, yellow (0) bits are host.',
      'Network address = IP AND mask. All host bits become 0.',
      'Broadcast: all host bits become 1.',
      'Usable hosts sit between the first address after the network and the last before broadcast.',
      'Host count = 2^(host bits) − 2. Drag the prefix and watch the number change.'])}},
   quiz:[{q:B('الماسك /24 معناه كام بت للشبكة؟','How many network bits in a /24 mask?'),o:[B('8','8'),B('16','16'),B('24','24'),B('32','32')],a:2,e:B('/24 يعني 24 واحد = 255.255.255.0.','/24 means 24 ones = 255.255.255.0.')},
         {q:B('أنهي عنوان من دول Private؟','Which of these is a private address?'),o:[B('8.8.8.8','8.8.8.8'),B('172.20.5.1','172.20.5.1'),B('172.32.0.1','172.32.0.1'),B('11.0.0.1','11.0.0.1')],a:1,e:B('النطاق الخاص 172.16.0.0 لـ 172.31.255.255.','The private range is 172.16.0.0 to 172.31.255.255.')},
         {q:B('جهاز أخد عنوان 169.254.10.5. ده معناه إيه غالباً؟','A device got 169.254.10.5. What does that usually mean?'),o:[B('الشبكة سريعة','The network is fast'),B('مفيش DHCP رد عليه','No DHCP server answered'),B('ده عنوان إنترنت عام','It is a public internet address'),B('ده الراوتر','It is the router')],a:1,e:B('ده APIPA: بيدّي الجهاز نفسه عنوان لما DHCP مايردش.','That is APIPA: the device self-assigns when DHCP does not answer.')}]}},

  /* 5 ---------------------------------------------------------------- */
  {id:'subnet',title:B('الـ Subnetting: تقسيم الشبكة','Subnetting: splitting a network'),
   idea:B('بنستلف بتّات من جزء الجهاز عشان نقسّم شبكة كبيرة لشبكات أصغر.','We borrow bits from the host part to split one big network into smaller ones.'),
   skills:['Subnetting','VLSM'],source:SRC,
   c:{explain:B(`
<p>ليه نقسّم؟ شبكة واحدة كبيرة معناها Broadcast كتير وأمان ضعيف وإدارة صعبة. فبنقسّمها لـ <b>Subnets</b> أصغر (مثلاً قسم لكل شبكة: IT وحسابات وكاميرات).</p>
<h3>الفكرة</h3>
<p>بنزوّد الـ prefix: ناخد بتّات من جزء الجهاز ونحوّلها لجزء شبكة. كل بت بنستلفه <b>بيضاعف عدد الشبكات</b> و<b>بيقسّم عدد الأجهزة على 2</b>.</p>
<h3>القوانين اللي هتستخدمها كل مرة</h3>
<ul>
<li>عدد الأجهزة في الـ Subnet = <b>2<sup>h</sup> − 2</b> (h = بتّات الجهاز، ناقص اتنين للـ Network والـ Broadcast).</li>
<li>عدد الـ Subnets بعد الاستلاف = <b>2<sup>n</sup></b> (n = البتّات المستلفة).</li>
<li><b>Block size</b> (حجم الكتلة) = 256 − قيمة الأوكتت الأخير في الماسك المهم.</li>
</ul>
<h3>مثال محلول: 192.168.1.130/26</h3>
<ol>
<li>/26 يعني 26 بت شبكة، يبقى h = 32 − 26 = <b>6</b>. عدد الأجهزة = 2⁶ − 2 = <b>62</b>.</li>
<li>الماسك = <code>255.255.255.192</code>. Block size = 256 − 192 = <b>64</b>.</li>
<li>الشبكات بتبدأ من: 0 ثم 64 ثم 128 ثم 192.</li>
<li>130 واقع بين 128 و 191، يبقى <b>الشبكة = 192.168.1.128</b>.</li>
<li>الـ Broadcast = اللي قبل الشبكة اللي بعدها = <b>192.168.1.191</b>.</li>
<li>الأجهزة من <b>.129</b> لحد <b>.190</b>.</li>
</ol>
<div class="callout tip"><b>اختصار تحبه:</b> اعرف حجم الكتلة، واطلع أقرب مضاعف له تحت العنوان. ده عنوان الشبكة. جرّب /27 (32) و /28 (16) و /30 (4) بنفس الطريقة.</div>
<h3>لينكات نقطة-لنقطة</h3>
<p>بين راوترين محتاج جهازين بس، فبنستخدم <b>/30</b> (2 جهاز).</p>`,`
<p>Why split? One huge network means lots of broadcast, weak security and hard management. So we divide it into smaller <b>subnets</b> (for example one per department: IT, accounts, cameras).</p>
<h3>The idea</h3>
<p>We increase the prefix: take bits from the host part and turn them into network bits. Each borrowed bit <b>doubles the number of networks</b> and <b>halves the hosts in each</b>.</p>
<h3>The formulas you will use every time</h3>
<ul>
<li>Hosts per subnet = <b>2<sup>h</sup> − 2</b> (h = host bits, minus two for the network and broadcast).</li>
<li>Number of subnets after borrowing = <b>2<sup>n</sup></b> (n = borrowed bits).</li>
<li><b>Block size</b> = 256 − the value of the interesting octet in the mask.</li>
</ul>
<h3>Worked example: 192.168.1.130/26</h3>
<ol>
<li>/26 means 26 network bits, so h = 32 − 26 = <b>6</b>. Hosts = 2⁶ − 2 = <b>62</b>.</li>
<li>Mask = <code>255.255.255.192</code>. Block size = 256 − 192 = <b>64</b>.</li>
<li>Networks start at: 0, 64, 128, 192.</li>
<li>130 falls between 128 and 191, so the <b>network = 192.168.1.128</b>.</li>
<li>Broadcast = one less than the next network = <b>192.168.1.191</b>.</li>
<li>Hosts run from <b>.129</b> to <b>.190</b>.</li>
</ol>
<div class="callout tip"><b>Shortcut you will like:</b> know the block size, then find the nearest multiple of it below the address. That is the network address. Try /27 (32), /28 (16) and /30 (4) the same way.</div>
<h3>Point-to-point links</h3>
<p>Between two routers you need only two addresses, so we use <b>/30</b> (2 hosts).</p>`),
   terms:[['Subnet',B('شبكة فرعية من شبكة أكبر','A smaller network carved from a bigger one')],['Borrowed bits',B('بتّات اتاخدت من جزء الجهاز للشبكة','Host bits turned into network bits')],['Block size',B('الفرق بين بداية كل subnet والتانية','The step between one subnet start and the next')],['2^h − 2',B('عدد الأجهزة المتاحة','Usable host count')],['VLSM',B('تقسيم بأحجام مختلفة حسب احتياج كل شبكة','Splitting with different sizes to fit each network')],['/30',B('أصغر شبكة عملية لوصلة بين راوترين','Smallest practical network for a router link')]],
   mistakes:[B('<b>غلط شائع:</b> نسيان "ناقص 2". عدد الأجهزة القابلة للاستخدام دايماً أقل بـ 2 من حجم الشبكة.','<b>Common mistake:</b> forgetting "minus 2". Usable hosts are always two fewer than the network size.'),B('<b>في الامتحان:</b> كل سؤال subnetting بيتحل بنفس الخطوات: h، حجم الكتلة، الشبكة، الـ Broadcast، النطاق. اتمرّن عليها لحد ما تبقى تلقائية.','<b>In the exam:</b> every subnetting question uses the same steps: h, block size, network, broadcast, range. Practise until automatic.')],
   scene:{type:'bits',cfg:{ip:'192.168.1.130',prefix:26,t:bitsT([
      'الـ IP هو 192.168.1.130 والـ prefix /26.',
      'الماسك /26: آخر أوكتت فيه 2 بت للشبكة و 6 بت للجهاز (255.255.255.192).',
      'AND بيطلّع عنوان الشبكة 192.168.1.128. لاحظ إن بتّات الجهاز اتصفّرت.',
      'كل بتّات الجهاز = 1 بتديك الـ Broadcast: 192.168.1.191.',
      'النطاق من .129 لـ .190.',
      '6 بتّات جهاز: 2⁶ − 2 = 62. اسحب الـ prefix لـ /27 وشوف النص بالظبط.'],
      ['The IP is 192.168.1.130 with prefix /26.',
      '/26 mask: the last octet has 2 network bits and 6 host bits (255.255.255.192).',
      'AND gives the network address 192.168.1.128. Notice the host bits went to zero.',
      'All host bits = 1 gives the broadcast: 192.168.1.191.',
      'The range is .129 to .190.',
      '6 host bits: 2⁶ − 2 = 62. Drag the prefix to /27 and see it halve.'])}},
   quiz:[{q:B('شبكة /27 فيها كام جهاز قابل للاستخدام؟','How many usable hosts in a /27?'),o:[B('30','30'),B('32','32'),B('14','14'),B('62','62')],a:0,e:B('h = 5 يعني 2⁵ − 2 = 30.','h = 5, so 2⁵ − 2 = 30.')},
         {q:B('أنهي شبكة بيقع فيها 192.168.1.200/26؟','Which network does 192.168.1.200/26 belong to?'),o:[B('192.168.1.128','192.168.1.128'),B('192.168.1.192','192.168.1.192'),B('192.168.1.64','192.168.1.64'),B('192.168.1.0','192.168.1.0')],a:1,e:B('حجم الكتلة 64، و 200 بين 192 و 255، يبقى الشبكة .192.','Block size 64, and 200 sits between 192 and 255, so the network is .192.')},
         {q:B('أنسب prefix لوصلة بين راوترين؟','Best prefix for a link between two routers?'),o:[B('/24','/24'),B('/28','/28'),B('/30','/30'),B('/16','/16')],a:2,e:B('/30 فيها جهازين بس، وده المطلوب.','/30 gives exactly two hosts, which is what is needed.')}]}},

  /* 6 ---------------------------------------------------------------- */
  {id:'arp',title:B('الـ ARP والـ Default Gateway','ARP and the default gateway'),
   idea:B('الـ ARP بيحوّل عنوان IP لعنوان MAC، والـ Gateway هو باب الخروج لأي شبكة تانية.','ARP turns an IP address into a MAC address, and the gateway is the way out to any other network.'),
   skills:['ARP','Default gateway'],source:SRC,
   c:{explain:B(`
<p>الجهاز عنده IP الوجهة، بس الـ Frame اللي بيتبعت جوه الشبكة المحلية محتاج <b>MAC الوجهة</b>. إزاي يعرفه؟ بـ <b>ARP (Address Resolution Protocol)</b>.</p>
<h3>خطوات الـ ARP</h3>
<ol>
<li>الجهاز بيسأل بـ <b>Broadcast</b> (لكل الأجهزة): "مين عنده IP ده؟ قولي الـ MAC بتاعه".</li>
<li>الجهاز صاحب العنوان بس بيرد <b>Unicast</b> بالـ MAC بتاعه.</li>
<li>الجهاز بيخزّن الإجابة في <b>ARP cache</b> فمايسألش تاني لفترة.</li>
</ol>
<h3>طيب لو الوجهة برّا شبكتي؟</h3>
<p>الجهاز بيعمل AND بين IP الوجهة والماسك بتاعه ويشوف: <b>نفس الشبكة؟</b></p>
<ul>
<li><b>أيوه:</b> يعمل ARP للجهاز نفسه.</li>
<li><b>لأ:</b> يبعت للـ <b>Default Gateway</b> (الراوتر)، يعني يعمل ARP لـ IP الـ gateway ويبعت الـ frame لـ MAC الراوتر.</li>
</ul>
<div class="callout"><b>نقطة مهمة جداً:</b> الـ <b>IP الوجهة</b> بيفضل زي ما هو طول الطريق (عنوان السيرفر مثلاً)، لكن الـ <b>MAC الوجهة</b> بيتغير عند كل قفزة: أول قفزة MAC الراوتر، وبعدها MAC الجهاز اللي بعده، وهكذا.</div>
<h3>لو الـ Gateway غلط أو مش موجود</h3>
<p>الجهاز هيكلّم جيرانه في نفس الشبكة تمام، لكن <b>مش هيقدر يطلع برّا</b>. دي من أشهر مشاكل الـ Help Desk: "الإنترنت واقع بس الشبكة الداخلية شغالة" وتلاقي الـ gateway ناقص أو غلط.</p>`,`
<p>The device knows the destination IP, but a frame sent inside the local network needs the <b>destination MAC</b>. How does it find it? With <b>ARP (Address Resolution Protocol)</b>.</p>
<h3>ARP steps</h3>
<ol>
<li>The device asks by <b>broadcast</b> (to everyone): "who has this IP? tell me your MAC".</li>
<li>Only the owner of that address answers by <b>unicast</b> with its MAC.</li>
<li>The device stores the answer in its <b>ARP cache</b> so it does not ask again for a while.</li>
</ol>
<h3>What if the destination is outside my network?</h3>
<p>The device ANDs the destination IP with its own mask and checks: <b>same network?</b></p>
<ul>
<li><b>Yes:</b> ARP for the target itself.</li>
<li><b>No:</b> send to the <b>default gateway</b> (the router), meaning ARP for the gateway’s IP and send the frame to the router’s MAC.</li>
</ul>
<div class="callout"><b>Very important:</b> the <b>destination IP</b> stays the same the whole way (the server’s address, say), but the <b>destination MAC</b> changes at every hop: first the router’s MAC, then the next device’s MAC, and so on.</div>
<h3>If the gateway is wrong or missing</h3>
<p>The device talks to its neighbours fine but <b>can not get out</b>. A classic Help Desk case: "internal network works, internet is down", and the gateway is missing or wrong.</p>`),
   terms:[['ARP',B('بيحوّل IP لـ MAC جوه الشبكة المحلية','Maps IP to MAC inside the local network')],['ARP cache',B('ذاكرة الأجهزة للإجابات (arp -a)','The device’s memory of answers (arp -a)')],['Broadcast MAC',B('FF:FF:FF:FF:FF:FF: لكل الأجهزة','FF:FF:FF:FF:FF:FF: to all devices')],['Default gateway',B('IP الراوتر على نفس الشبكة','The router’s IP on the same network')],['Hop',B('قفزة: كل راوتر في الطريق','One router along the path')]],
   mistakes:[B('<b>غلط شائع:</b> ظن إن الـ MAC الوجهة هو MAC السيرفر البعيد. <b>الصح:</b> هو MAC الراوتر (الـ gateway) لو السيرفر برّا الشبكة.','<b>Common mistake:</b> thinking the destination MAC is the far server’s MAC. It is the router’s (gateway’s) MAC when the server is outside the network.'),B('الـ ARP لـ IPv4 بس. في IPv6 الدور ده بيعمله Neighbor Discovery.','ARP is for IPv4 only. IPv6 does this job with Neighbor Discovery.')],
   cmds:[['arp -a',B('ويندوز/لينكس: اعرض الـ ARP cache','Windows/Linux: show the ARP cache')],['arp -d *',B('ويندوز: امسح الـ cache (كمد أدمن)','Windows: clear the cache (admin prompt)')],['show ip arp',B('Cisco: جدول الـ ARP','Cisco: the ARP table')],['ipconfig | findstr Gateway',B('ويندوز: اعرض الـ gateway','Windows: show the gateway')]],
   scene:{type:'flow',cfg:{w:640,h:330,
     nodes:[{id:'p1',x:76,y:162,label:'PC1',sub:'.10',icon:'💻'},{id:'sw',x:255,y:162,label:'Switch',icon:'🔀',kind:'switch'},{id:'p2',x:440,y:62,label:'PC2',sub:'.20',icon:'💻'},{id:'r',x:440,y:262,label:'Router',sub:'.1',icon:'🧭',kind:'router'},{id:'net',x:588,y:262,label:'Internet',icon:'☁️',w:84}],
     links:[['p1','sw'],['sw','p2'],['sw','r'],['r','net']],
     table:{title:{ar:'جدول ARP على PC1',en:'ARP cache on PC1'},cols:['IP','MAC'],empty:{ar:'الـ ARP cache فاضي.',en:'The ARP cache is empty.'}},
     steps:[
      {ar:'PC1 (192.168.1.10/24) عايز يكلّم 192.168.1.20. نفس الشبكة، فهيسأل ARP عن الـ MAC بتاعه.',en:'PC1 (192.168.1.10/24) wants to reach 192.168.1.20. Same network, so it will ARP for its MAC.',act:[['mark','p1','warn']]},
      {ar:'ARP Request كـ Broadcast: "مين عنده 192.168.1.20؟" السويتش بيعمله Flood.',en:'ARP request as a broadcast: "who has 192.168.1.20?" The switch floods it.',act:[['fly','p1>sw','warn','who has .20?'],['fly','sw>p2,sw>r','warn','who has .20?']]},
      {ar:'PC2 بس هو صاحب العنوان فبيرد Unicast بالـ MAC بتاعه. الراوتر بيتجاهل الطلب.',en:'Only PC2 owns that address, so it answers by unicast with its MAC. The router ignores it.',act:[['mark','r','bad',900],['fly','p2>sw>p1','ok','.20 is at BB:02']]},
      {ar:'PC1 خزّن الإجابة في ARP cache.',en:'PC1 stored the answer in its ARP cache.',act:[['row',['192.168.1.20','BB:02']],['note','p1',{ar:'اتخزّن',en:'cached'},'ok']]},
      {ar:'دلوقتي PC1 عايز يكلّم 8.8.8.8. ده برّا شبكته (AND بالماسك مش بيطابق)، فهيبعت للـ Gateway 192.168.1.1.',en:'Now PC1 wants 8.8.8.8. That is outside its network (the mask AND does not match), so it sends to the gateway 192.168.1.1.',act:[['mark','p1','warn']]},
      {ar:'ARP للـ Gateway: بيسأل ويرد الراوتر بالـ MAC بتاعه، وبيتخزّن.',en:'ARP for the gateway: the router answers with its MAC, which is cached.',act:[['fly','p1>sw>r','warn','who has .1?'],['fly','r>sw>p1','ok','.1 is at AA:01'],['row',['192.168.1.1','AA:01']]]},
      {ar:'الـ Frame بيتبعت بـ MAC الراوتر، بس الـ IP الوجهة لسه 8.8.8.8. الراوتر هو اللي بيكمل الطريق.',en:'The frame goes with the router’s MAC, but the destination IP is still 8.8.8.8. The router carries on from there.',act:[['fly','p1>sw>r','pri','to 8.8.8.8'],['fly','r>net','ret','to 8.8.8.8'],['note','r',{ar:'MAC بتاعه، IP بتاع 8.8.8.8',en:'frame MAC = router, IP = 8.8.8.8'},'pri']]}]}},
   quiz:[{q:B('الـ ARP بيحوّل إيه لإيه؟','What does ARP translate to what?'),o:[B('اسم لـ IP','Name to IP'),B('IP لـ MAC','IP to MAC'),B('MAC لـ IP','MAC to IP'),B('بورت لـ IP','Port to IP')],a:1,e:B('ARP: IP إلى MAC.','ARP: IP to MAC.')},
         {q:B('جهاز بيبعت لعنوان برّا شبكته. الـ Destination MAC في الـ Frame بيبقى MAC مين؟','A device sends to an address outside its network. Whose MAC is the destination MAC in the frame?'),o:[B('السيرفر البعيد','The remote server'),B('الراوتر (Gateway)','The router (gateway)'),B('السويتش','The switch'),B('FF:FF:FF:FF:FF:FF','FF:FF:FF:FF:FF:FF')],a:1,e:B('الـ frame رايح للراوتر، والراوتر يكمّل.','The frame goes to the router, which continues the journey.')},
         {q:B('الـ ARP Request بيتبعت إزاي؟','How is an ARP request sent?'),o:[B('Unicast','Unicast'),B('Broadcast','Broadcast'),B('Multicast فقط','Multicast only'),B('بالـ TCP','Over TCP')],a:1,e:B('Broadcast لأن الجهاز لسه مايعرفش الـ MAC.','Broadcast, because the device does not know the MAC yet.')}]}}
  ]};
  var t=L.tracks.filter(function(x){return x.id==='ccna'})[0];t.units=[U1];L.addTrack(t);
})();
