/* CCNA chapters 6-8 gaps: switching basics/methods/interfaces, inter-VLAN routing, STP versions. */
(function(){var L=KT.learn,B=L.B,Q=L.Q,T=L.T;
  var SRC={name:"Jeremy's IT Lab: CCNA",url:'https://www.jeremysitlab.com/'};
  function les(id,t,i,sk,c){return{id:id,title:B(t[0],t[1]),idea:B(i[0],i[1]),skills:sk,source:SRC,c:c,track:'ccna'}}
  var out={};

  out.swbasics=les('swbasics',['أساسيات السويتش','Switching basics'],['السويتش جهاز Layer 2 بيوصّل الأجهزة جوه الشبكة ويبعت الـ Frame للجهاز الصح بس.','A switch is a layer 2 device that connects hosts in a network and sends each frame only to the right one.'],['Switch basics'],{
   explain:B(`<h3>السويتش بيعمل إيه؟</h3><p>السويتش بيوصّل الأجهزة في <b>LAN</b> واحدة. بيشتغل على الطبقة 2: بيقرا <b>MAC address</b> في الـ Frame ويقرر يبعته لفين. عكس الـ Hub اللي كان بيبعت لكل البورتات.</p>
<h3>الفروق عن الـ Hub</h3><ul><li><b>Collision domain:</b> كل بورت في السويتش Collision domain لوحده (مفيش تصادمات في Full-duplex). الـ Hub كله Collision domain واحد.</li><li><b>Broadcast domain:</b> السويتش بيعدّي الـ Broadcast لكل البورتات في نفس الـ VLAN. اللي بيفصل الـ Broadcast هو <b>الراوتر</b> أو الـ VLAN.</li><li><b>Duplex:</b> Full-duplex (إرسال واستقبال في نفس الوقت) على كل بورت.</li></ul>
<h3>إزاي بيقرر؟ (باختصار، التفاصيل في درس MAC)</h3><ol><li><b>Learn:</b> بيسجّل الـ Source MAC والبورت اللي جه منه.</li><li><b>Forward:</b> لو الـ Destination MAC معروف يبعت للبورت ده بس.</li><li><b>Flood:</b> لو مجهول أو Broadcast يبعته لكل البورتات إلا اللي جه منه.</li><li><b>Filter:</b> لو الوجهة على نفس البورت اللي جه منه يرميه.</li></ol>
<h3>أنواع السويتشات</h3><ul><li><b>Unmanaged:</b> بيتوصّل وبيشتغل، مفيهوش إعدادات (البيت).</li><li><b>Managed:</b> بتتحكم فيه بـ CLI/Web (الشركات): VLAN وSTP وSecurity.</li><li><b>Layer 3 Switch:</b> بيوجّه IP كمان بسرعة الهاردوير.</li><li><b>PoE:</b> بيدّي كهربا للـ AP والكاميرات والتليفونات على نفس كابل الشبكة.</li></ul>
<h3>الـ Switch Fabric</h3><p>السويتش جواه "طريق" داخلي سريع (switching fabric) بيخلّي أكتر من محادثة تحصل في نفس اللحظة بدون ما يبطّؤوا بعض، بسرعة Wire-speed.</p>
<div class="analogy">تشبيه: الـ Hub مدير بينادي في الميكروفون للكل. السويتش موظف استقبال بيعرف مكتب كل واحد ويوصّل الرسالة له بس.</div>`,`<h3>What does a switch do?</h3><p>A switch connects devices in one <b>LAN</b>. It works at layer 2: it reads the <b>MAC address</b> in the frame and decides where to send it, unlike a hub that sent to every port.</p>
<h3>Differences from a hub</h3><ul><li><b>Collision domain:</b> every switch port is its own collision domain (no collisions in full duplex). A whole hub is one collision domain.</li><li><b>Broadcast domain:</b> a switch passes broadcasts to every port in the same VLAN. What separates broadcasts is a <b>router</b> or a VLAN.</li><li><b>Duplex:</b> full duplex (send and receive at once) on every port.</li></ul>
<h3>How it decides (short, details in the MAC lesson)</h3><ol><li><b>Learn:</b> record the source MAC and the port it came from.</li><li><b>Forward:</b> if the destination MAC is known, send to that port only.</li><li><b>Flood:</b> if unknown or broadcast, send out all ports except the incoming one.</li><li><b>Filter:</b> if the destination is on the same port it arrived on, drop it.</li></ol>
<h3>Kinds of switches</h3><ul><li><b>Unmanaged:</b> plug and play, no settings (home).</li><li><b>Managed:</b> controlled by CLI/web (business): VLAN, STP, security.</li><li><b>Layer 3 switch:</b> also routes IP at hardware speed.</li><li><b>PoE:</b> powers APs, cameras and phones over the same network cable.</li></ul>
<h3>The switch fabric</h3><p>Inside is a fast internal path (the switching fabric) letting several conversations happen at once without slowing each other, at wire speed.</p>
<div class="analogy">Analogy: a hub is a manager shouting into a microphone to everyone. A switch is a receptionist who knows every desk and delivers the message to that desk only.</div>`),
   terms:[T('Collision domain','نطاق التصادم','Collision scope'),T('Broadcast domain','نطاق الـ Broadcast','Broadcast scope'),T('Full-duplex','إرسال واستقبال معاً','Send and receive together'),T('PoE','كهربا على كابل الشبكة','Power over Ethernet'),T('Switch fabric','الدائرة الداخلية','Internal switching path')],
   mistakes:[B('اعتبار السويتش بيفصل الـ Broadcast: ده الراوتر/VLAN.','Thinking a switch splits broadcasts: that is the router or VLAN.')],
   cmds:[['show mac address-table','جدول الـ MAC','The MAC table'],['show interfaces status','حالة البورتات','Port status']],
   quiz:[Q(['السويتش بيشتغل على أنهي طبقة؟','At which layer does a switch work?'],[['2','2'],['1','1'],['3','3'],['4','4']],0,['Data Link.','Data Link.']),Q(['إيه اللي بيفصل الـ Broadcast domains؟','What separates broadcast domains?'],[['Router أو VLAN','A router or VLAN'],['Hub','Hub'],['Repeater','Repeater'],['كابل','A cable']],0,['الطبقة 3 أو VLAN.','Layer 3 or VLAN.']),Q(['MAC مجهول الوجهة. السويتش يعمل؟','Destination MAC unknown. The switch does?'],[['Flood','Flood'],['Drop','Drop'],['Forward لبورت واحد','Forward to one port'],['يرجّعه','Returns it']],0,['لكل البورتات إلا الداخل منه.','Out all ports except the incoming one.'])]});

  out.swmethods=les('swmethods',['طرق التحويل: Store-and-Forward و Cut-Through','Switching methods: store-and-forward and cut-through'],['السويتش ممكن يستنى الـ Frame كله يتأكد منه، أو يبدأ يبعت أول ما يعرف الوجهة.','A switch can wait for the whole frame and verify it, or start forwarding as soon as it knows the destination.'],['Switching methods'],{
   explain:B(`<h3>الفكرة</h3><p>الـ Frame بيوصل للسويتش بت ورا بت. السؤال: يستنى لحد أي نقطة قبل ما يبدأ يبعت؟</p>
<table><thead><tr><th>الطريقة</th><th>بيستنى</th><th>المميزات</th><th>العيوب</th></tr></thead><tbody><tr><td><b>Store-and-Forward</b></td><td>الـ Frame كله + بيحسب FCS</td><td>بيرمي الـ Frames التالفة (Error checking)، وبيسمح بتغيير سرعة بين بورتين</td><td>Latency أعلى (بيعتمد على حجم الـ Frame)</td></tr><tr><td><b>Cut-Through</b></td><td>أول 6 بايت (الـ Destination MAC) بس</td><td>Latency قليل جداً</td><td>بيبعت حتى الـ Frames التالفة، مفيهوش error checking</td></tr><tr><td><b>Fragment-Free</b></td><td>أول 64 بايت</td><td>بيرمي الـ Collision fragments (الأصغر من 64B)</td><td>وسط بينهم</td></tr></tbody></table>
<h3>مين المستخدم؟</h3><p><b>Store-and-Forward</b> هو الأساس في سويتشات Cisco (وفي الـ CCNA هو الإجابة الافتراضية). الـ Cut-through بيظهر في بيئات الـ Low latency زي مراكز البيانات والـ Trading.</p>
<h3>الـ FCS</h3><p>آخر 4 بايت في الـ Frame هو <b>FCS</b> (CRC). السويتش بيحسبه ويقارنه: لو مختلف الـ Frame اتشوّه والسويتش بيرميه (في Store-and-Forward).</p>
<div class="analogy">تشبيه: Store-and-Forward زي موظف بيقرا الجواب كله ويتأكد إنه سليم قبل ما يسلمه. Cut-Through بيبص على العنوان على الظرف ويسلمه فوراً.</div>`,`<h3>The idea</h3><p>A frame reaches the switch bit by bit. The question: how much does it wait for before it starts forwarding?</p>
<table><thead><tr><th>Method</th><th>Waits for</th><th>Pros</th><th>Cons</th></tr></thead><tbody><tr><td><b>Store-and-Forward</b></td><td>The whole frame + computes the FCS</td><td>Drops corrupt frames (error checking); allows speed changes between ports</td><td>Higher latency (grows with frame size)</td></tr><tr><td><b>Cut-Through</b></td><td>Only the first 6 bytes (destination MAC)</td><td>Very low latency</td><td>Forwards even corrupt frames; no error checking</td></tr><tr><td><b>Fragment-Free</b></td><td>The first 64 bytes</td><td>Drops collision fragments (under 64 B)</td><td>A middle ground</td></tr></tbody></table>
<h3>Which is used?</h3><p><b>Store-and-forward</b> is the basis on Cisco switches (and the default answer in the CCNA). Cut-through appears in low-latency settings such as data centres and trading.</p>
<h3>The FCS</h3><p>The last 4 bytes of a frame are the <b>FCS</b> (a CRC). The switch calculates and compares: if it differs the frame is damaged and dropped (in store-and-forward).</p>
<div class="analogy">Analogy: store-and-forward is a clerk who reads the whole letter and checks it before handing it on. Cut-through glances at the address on the envelope and passes it immediately.</div>`),
   terms:[T('FCS','فحص الـ Frame (CRC)','Frame check (CRC)'),T('Latency','التأخير','Delay'),T('Store-and-Forward','استنى كله وافحص','Wait for all and check'),T('Cut-Through','ابعت بعد الـ MAC','Forward after the MAC'),T('Fragment-Free','أول 64 بايت','First 64 bytes')],
   mistakes:[B('اعتبار Cut-Through بيفحص الأخطاء.','Assuming cut-through checks errors.')],
   cmds:[],
   scene:{type:'flow',cfg:{w:640,h:260,nodes:[{id:'a',x:70,y:130,label:'A',icon:'💻',w:80},{id:'sw',x:320,y:130,label:'Switch',icon:'🔀',kind:'switch'},{id:'b',x:570,y:130,label:'B',icon:'🖥️',w:80}],links:[['a','sw'],['sw','b']],
     steps:[{ar:'Cut-Through: السويتش قرا أول 6 بايت (الـ MAC) وبدأ يبعت فوراً.',en:'Cut-through: the switch read the first 6 bytes (the MAC) and starts forwarding right away.',act:[['fly','a>sw','pri','header'],['fly','sw>b','pri','header']]},{ar:'الـ Frame ممكن يكون تالف وماحدش اكتشف.',en:'The frame may be corrupt and nobody noticed.',act:[['note','b',{ar:'ممكن تالف ⚠',en:'maybe corrupt ⚠'},'warn']]},{ar:'Store-and-Forward: استنى الـ Frame كله وحسب الـ FCS.',en:'Store-and-forward: it waited for the whole frame and computed the FCS.',act:[['fly','a>sw','ok','full frame'],['mark','sw','warn'],['note','sw',{ar:'FCS ✓',en:'FCS ✓'},'ok']]},{ar:'بعدها بس بعت. لو FCS غلط كان رماه.',en:'Only then did it forward. A bad FCS would have been dropped.',act:[['fly','sw>b','ok','full frame']]}]}},
   quiz:[Q(['أنهي طريقة بتفحص الـ FCS؟','Which method checks the FCS?'],[['Store-and-Forward','Store-and-forward'],['Cut-Through','Cut-through'],['كلاهما','Both'],['ولا واحدة','Neither']],0,['بتستنى الـ Frame كله.','It waits for the whole frame.']),Q(['أقل Latency؟','Lowest latency?'],[['Cut-Through','Cut-through'],['Store-and-Forward','Store-and-forward'],['Fragment-Free','Fragment-free'],['كلهم زي بعض','All the same']],0,['بيبعت بعد الـ MAC.','Forwards after the MAC.'])]});

  out.swint=les('swint',['واجهات السويتش: Speed و Duplex و الإعداد','Switch interfaces: speed, duplex and configuration'],['إعداد بورتات السويتش وقراءة حالتها وحل مشاكل الـ Duplex.','Configuring switch ports, reading their status and fixing duplex problems.'],['Interfaces','Duplex mismatch'],{
   explain:B(`<h3>أنواع البورتات</h3><ul><li><b>FastEthernet (fa0/1):</b> 100 Mbps. <b>GigabitEthernet (g0/1):</b> 1 Gbps. <b>TenGigabit (te1/0/1):</b> 10 Gbps.</li><li><b>SFP:</b> فتحة مودول بتركّب فيها فايبر أو نحاس.</li></ul>
<h3>إعداد interface</h3><pre>SW1(config)# interface g0/1
SW1(config-if)# description Link to R1
SW1(config-if)# speed 1000
SW1(config-if)# duplex full
SW1(config-if)# no shutdown
SW1(config)# interface range fa0/1 - 24
SW1(config-if-range)# switchport mode access</pre>
<ul><li><code>description</code> وثّق البورت (مهم جداً في الشغل).</li><li><code>interface range</code> تعدّل أكتر من بورت مرة واحدة.</li><li><code>shutdown</code> / <code>no shutdown</code> قفل/فتح البورت.</li></ul>
<h3>Auto-negotiation</h3><p>البورتين بيتفقوا لوحدهم على أعلى سرعة و Duplex مشتركين. الأفضل تسيبه <b>auto</b> على الطرفين.</p>
<h3>Duplex mismatch</h3><p>لو طرف <b>Full</b> والتاني <b>Half</b> (غالباً لأن أحدهم ثابت يدوي والتاني auto) النتيجة: اتصال بطيء جداً، <b>Late collisions</b> و <b>CRC errors</b> متزايدة. الحل: خلّي الطرفين auto أو الاتنين ثابتين بنفس القيمة.</p>
<h3>إزاي تقرا الحالة</h3><pre>SW1# show interfaces status
Port  Name       Status     Vlan Duplex Speed Type
Gi0/1 Link to R1 connected  trunk a-full a-1000 10/100/1000BaseTX</pre><p>الحرف <code>a-</code> يعني auto-negotiated. <code>show interfaces g0/1</code> بتديك العدادات: <b>input errors</b> و <b>CRC</b> و <b>collisions</b> و <b>runts</b> و <b>giants</b>.</p>
<h3>الحالات</h3><ul><li><b>connected:</b> شغال. <b>notconnect:</b> مفيش كابل/جهاز.</li><li><b>disabled:</b> عليه shutdown.</li><li><b>err-disabled:</b> السويتش قفله بسبب خرق أمان (Port-security أو BPDU Guard). علاجه: صلّح السبب ثم <code>shutdown</code> و <code>no shutdown</code>.</li></ul>
<h3>Auto-MDIX</h3><p>السويتشات الحديثة بتكتشف نوع الكابل (Straight أو Crossover) وتظبط نفسها، فمابقاش لازم تفرّق.</p>
<div class="analogy">تشبيه: Duplex mismatch زي اتنين بيتكلموا في تليفون، واحد بيسمع ويتكلم مع بعض والتاني بيستنى دوره: هيحصل تداخل وتقطيع.</div>`,`<h3>Port types</h3><ul><li><b>FastEthernet (fa0/1):</b> 100 Mbps. <b>GigabitEthernet (g0/1):</b> 1 Gbps. <b>TenGigabit (te1/0/1):</b> 10 Gbps.</li><li><b>SFP:</b> a module slot taking fibre or copper modules.</li></ul>
<h3>Configuring an interface</h3><pre>SW1(config)# interface g0/1
SW1(config-if)# description Link to R1
SW1(config-if)# speed 1000
SW1(config-if)# duplex full
SW1(config-if)# no shutdown
SW1(config)# interface range fa0/1 - 24
SW1(config-if-range)# switchport mode access</pre>
<ul><li><code>description</code> documents the port (vital at work).</li><li><code>interface range</code> edits many ports at once.</li><li><code>shutdown</code> / <code>no shutdown</code> close/open the port.</li></ul>
<h3>Auto-negotiation</h3><p>The two ports agree on the highest speed and duplex they share. Best to leave <b>auto</b> on both ends.</p>
<h3>Duplex mismatch</h3><p>If one end is <b>full</b> and the other <b>half</b> (usually one end hard-set and the other auto), you get a very slow link, with growing <b>late collisions</b> and <b>CRC errors</b>. Fix: both auto, or both fixed to the same value.</p>
<h3>Reading the status</h3><pre>SW1# show interfaces status
Port  Name       Status     Vlan Duplex Speed Type
Gi0/1 Link to R1 connected  trunk a-full a-1000 10/100/1000BaseTX</pre><p>The prefix <code>a-</code> means auto-negotiated. <code>show interfaces g0/1</code> gives the counters: <b>input errors</b>, <b>CRC</b>, <b>collisions</b>, <b>runts</b>, <b>giants</b>.</p>
<h3>States</h3><ul><li><b>connected:</b> working. <b>notconnect:</b> no cable/device.</li><li><b>disabled:</b> has shutdown.</li><li><b>err-disabled:</b> the switch shut it for a violation (port security or BPDU Guard). Fix the cause, then <code>shutdown</code> and <code>no shutdown</code>.</li></ul>
<h3>Auto-MDIX</h3><p>Modern switches detect the cable type (straight or crossover) and adapt, so you rarely care.</p>
<div class="analogy">Analogy: a duplex mismatch is two people on a phone, one who can listen and talk at once and one who waits for turns: overlap and cut-outs.</div>`),
   terms:[T('Auto-negotiation','اتفاق تلقائي','Automatic agreement'),T('Duplex mismatch','Full في طرف و Half في التاني','Full one end, half the other'),T('CRC error','Frame تالف','Corrupt frame'),T('err-disabled','مقفول بسبب خرق','Shut due to violation'),T('SFP','مودول قابل للتركيب','Pluggable module')],
   mistakes:[B('تثبيت السرعة في طرف وترك التاني auto.','Hard-setting one end and leaving the other on auto.'),B('نسيان no shutdown بعد التعديل.','Forgetting no shutdown after changes.')],
   cmds:[['interface range fa0/1 - 24','تعديل مجموعة بورتات','Edit a group of ports'],['description Link to R1','وصف البورت','Describe the port'],['duplex full','Duplex ثابت','Fixed duplex'],['show interfaces status','ملخص البورتات','Port summary'],['show interfaces g0/1','تفاصيل وعدادات','Details and counters'],['show interfaces status err-disabled','البورتات المقفولة','Err-disabled ports']],
   quiz:[Q(['أعراض Duplex mismatch؟','Symptoms of a duplex mismatch?'],[['بطء + late collisions و CRC','Slowness + late collisions and CRC'],['مفيش لينك','No link'],['IP مكرر','Duplicate IP'],['DNS فاشل','DNS failure']],0,['اللينك up بس سيء.','Link up but bad.']),Q(['بورت err-disabled. بعد إصلاح السبب؟','A port is err-disabled. After fixing the cause?'],[['shutdown ثم no shutdown','shutdown then no shutdown'],['reload','reload'],['clear arp','clear arp'],['ولا حاجة','Nothing']],0,['ده بيرجّعه.','This restores it.']),Q(['"a-full" في show interfaces status معناها؟','"a-full" in show interfaces status means?'],[['Full اتفاق تلقائي','Full, auto-negotiated'],['Full ثابت','Full, fixed'],['Half','Half'],['Auto-MDIX','Auto-MDIX']],0,['a = auto.','a = auto.'])]});

  out.intervlan=les('intervlan',['التوجيه بين VLANs','Inter-VLAN routing'],['الـ VLANs بتفصل الـ Broadcast، فمحتاج راوتر عشان جهاز في VLAN يكلّم جهاز في VLAN تاني.','VLANs separate broadcasts, so a router is needed for a host in one VLAN to talk to a host in another.'],['Inter-VLAN routing','Router-on-a-stick','SVI'],{
   explain:B(`<h3>المشكلة</h3><p>كل VLAN = شبكة IP لوحدها (مثلاً VLAN 10 = <code>192.168.10.0/24</code> و VLAN 20 = <code>192.168.20.0/24</code>). السويتش (Layer 2) مايقدرش ينقل بينهم. لازم <b>Layer 3</b>.</p>
<h3>3 طرق</h3><ol><li><b>Legacy:</b> كابل منفصل من الراوتر لكل VLAN. بيستهلك بورتات (قديم ومابيتستخدمش).</li><li><b>Router-on-a-stick (ROAS):</b> كابل واحد Trunk بين السويتش والراوتر، والراوتر عليه <b>Sub-interfaces</b> واحد لكل VLAN.</li><li><b>Layer 3 Switch (SVI):</b> السويتش نفسه بيوجّه بـ <b>Switch Virtual Interfaces</b>. الأسرع والأشهر في الشركات.</li></ol>
<h3>Router-on-a-stick</h3><pre>SW1(config)# interface g0/1
SW1(config-if)# switchport mode trunk

R1(config)# interface g0/0
R1(config-if)# no shutdown
R1(config)# interface g0/0.10
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 192.168.10.1 255.255.255.0
R1(config)# interface g0/0.20
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# ip address 192.168.20.1 255.255.255.0</pre><ul><li>الـ Sub-interface رقمها اختياري، بس الأفضل يطابق الـ VLAN.</li><li><code>encapsulation dot1Q 10</code> بتربطه بـ VLAN 10.</li><li>الـ IP ده هو الـ <b>Default Gateway</b> بتاع VLAN 10.</li><li>الـ Native VLAN: <code>encapsulation dot1Q 99 native</code> أو على الـ physical interface.</li></ul>
<p><b>عيبه:</b> كل الترافيك بين الـ VLANs بيعدي على لينك واحد (Bottleneck).</p>
<h3>Layer 3 Switch بـ SVI</h3><pre>SW1(config)# ip routing
SW1(config)# interface vlan 10
SW1(config-if)# ip address 192.168.10.1 255.255.255.0
SW1(config-if)# no shutdown
SW1(config)# interface vlan 20
SW1(config-if)# ip address 192.168.20.1 255.255.255.0
SW1(config-if)# no shutdown</pre><p>مهم: <code>ip routing</code> + الـ VLAN لازم تكون موجودة وفيها بورت up على الأقل عشان الـ SVI يبقى up.</p>
<p>ولو عايز بورت راوتر حقيقي على L3 Switch: <code>no switchport</code> وبعدين <code>ip address</code> (Routed port).</p>
<h3>التحقق</h3><p><code>show ip route</code> (شبكات connected)، <code>show vlan brief</code>، <code>show interfaces trunk</code>، <code>show ip interface brief</code>، وبعدين ping بين جهازين في VLANs مختلفة.</p>
<div class="analogy">تشبيه: كل VLAN دور في عمارة، السويتش يوصّل ناس نفس الدور. عشان تروح دور تاني محتاج "أسانسير" (الراوتر).</div>`,`<h3>The problem</h3><p>Each VLAN is its own IP network (say VLAN 10 = <code>192.168.10.0/24</code>, VLAN 20 = <code>192.168.20.0/24</code>). A layer 2 switch cannot move traffic between them. You need <b>layer 3</b>.</p>
<h3>Three ways</h3><ol><li><b>Legacy:</b> one separate cable from the router per VLAN. Wastes ports (obsolete).</li><li><b>Router-on-a-stick (ROAS):</b> one trunk cable between switch and router, with a <b>sub-interface</b> on the router per VLAN.</li><li><b>Layer 3 switch (SVI):</b> the switch itself routes with <b>switch virtual interfaces</b>. The fastest and the usual choice in companies.</li></ol>
<h3>Router-on-a-stick</h3><pre>SW1(config)# interface g0/1
SW1(config-if)# switchport mode trunk

R1(config)# interface g0/0
R1(config-if)# no shutdown
R1(config)# interface g0/0.10
R1(config-subif)# encapsulation dot1Q 10
R1(config-subif)# ip address 192.168.10.1 255.255.255.0
R1(config)# interface g0/0.20
R1(config-subif)# encapsulation dot1Q 20
R1(config-subif)# ip address 192.168.20.1 255.255.255.0</pre><ul><li>The sub-interface number is arbitrary, but matching the VLAN is best.</li><li><code>encapsulation dot1Q 10</code> ties it to VLAN 10.</li><li>That IP is the <b>default gateway</b> of VLAN 10.</li><li>Native VLAN: <code>encapsulation dot1Q 99 native</code>, or on the physical interface.</li></ul>
<p><b>Drawback:</b> all inter-VLAN traffic crosses one link (a bottleneck).</p>
<h3>Layer 3 switch with SVIs</h3><pre>SW1(config)# ip routing
SW1(config)# interface vlan 10
SW1(config-if)# ip address 192.168.10.1 255.255.255.0
SW1(config-if)# no shutdown
SW1(config)# interface vlan 20
SW1(config-if)# ip address 192.168.20.1 255.255.255.0
SW1(config-if)# no shutdown</pre><p>Important: <code>ip routing</code> + the VLAN must exist and have at least one up port for the SVI to come up.</p>
<p>For a true router port on an L3 switch: <code>no switchport</code> then <code>ip address</code> (a routed port).</p>
<h3>Verifying</h3><p><code>show ip route</code> (connected networks), <code>show vlan brief</code>, <code>show interfaces trunk</code>, <code>show ip interface brief</code>, then ping between hosts in different VLANs.</p>
<div class="analogy">Analogy: each VLAN is a floor in a building; the switch connects people on the same floor. To reach another floor you need a "lift" (the router).</div>`),
   terms:[T('Router-on-a-stick','راوتر بـ trunk واحد','Router with one trunk'),T('Sub-interface','interface منطقي لكل VLAN','Logical interface per VLAN'),T('SVI','interface VLAN على L3 switch','VLAN interface on an L3 switch'),T('Default gateway','عنوان الراوتر في الـ VLAN','Router address in the VLAN'),T('Routed port','no switchport','no switchport')],
   mistakes:[B('نسيان Trunk على لينك الراوتر.','Forgetting the trunk on the router link.'),B('نسيان ip routing على الـ L3 Switch.','Forgetting ip routing on the L3 switch.'),B('Gateway الجهاز مش IP الـ Sub-interface/SVI.','The host gateway not matching the sub-interface/SVI IP.')],
   cmds:[['interface g0/0.10','Sub-interface','Sub-interface'],['encapsulation dot1Q 10','ربطه بـ VLAN 10','Tie it to VLAN 10'],['ip routing','تفعيل التوجيه على L3 switch','Enable routing on an L3 switch'],['interface vlan 10','SVI','SVI'],['show ip interface brief','تأكيد الحالة','Verify status']],
   scene:{type:'flow',cfg:{w:640,h:300,nodes:[{id:'a',x:70,y:60,label:'PC-A',sub:'VLAN 10',icon:'💻',w:110},{id:'b',x:70,y:240,label:'PC-B',sub:'VLAN 20',icon:'💻',w:110},{id:'sw',x:320,y:150,label:'Switch',sub:'trunk g0/1',icon:'🔀',kind:'switch',w:120},{id:'r',x:570,y:150,label:'R1',sub:'g0/0.10 · g0/0.20',icon:'🧭',kind:'router',w:140}],links:[['a','sw'],['b','sw'],['sw','r']],
     steps:[{ar:'PC-A (VLAN 10) عايز يكلّم PC-B (VLAN 20): مش نفس الشبكة، فيبعت للـ Gateway.',en:'PC-A (VLAN 10) wants PC-B (VLAN 20): a different network, so it sends to its gateway.',act:[['fly','a>sw','pri','dst B → GW']]},{ar:'السويتش بيبعته على الـ Trunk بـ tag VLAN 10.',en:'The switch sends it over the trunk tagged VLAN 10.',act:[['fly','sw>r','pri','tag 10']]},{ar:'الراوتر بيستقبله على g0/0.10 ويوجّه لـ g0/0.20.',en:'The router receives it on g0/0.10 and routes it out g0/0.20.',act:[['mark','r','warn'],['note','r',{ar:'10 → 20',en:'10 → 20'},'warn']]},{ar:'يرجع على نفس الـ Trunk بـ tag VLAN 20.',en:'It returns on the same trunk tagged VLAN 20.',act:[['fly','r>sw','ok','tag 20']]},{ar:'السويتش يسلّمه لـ PC-B.',en:'The switch delivers it to PC-B.',act:[['fly','sw>b','ok','delivered']]}]}},
   quiz:[Q(['إيه الأمر اللي بيربط Sub-interface بـ VLAN؟','Which command ties a sub-interface to a VLAN?'],[['encapsulation dot1Q','encapsulation dot1Q'],['switchport access','switchport access'],['vlan 10','vlan 10'],['trunk allowed','trunk allowed']],0,['على الراوتر.','On the router.']),Q(['ROAS محتاج على السويتش؟','ROAS needs on the switch?'],[['Trunk للراوتر','A trunk to the router'],['Access','Access'],['EtherChannel','EtherChannel'],['ولا حاجة','Nothing']],0,['كل الـ VLANs على لينك.','All VLANs on one link.']),Q(['أنهي أسرع؟','Which is fastest?'],[['L3 Switch (SVI)','L3 switch (SVI)'],['ROAS','ROAS'],['Legacy','Legacy'],['كلهم زي بعض','All equal']],0,['هاردوير.','Hardware.']),Q(['L3 Switch من غير ip routing؟','An L3 switch without ip routing?'],[['مش هيوجّه','Will not route'],['هيوجّه','Will route'],['هيعمل Flood','Will flood'],['STP يقفله','STP blocks it']],0,['SVI بس بدون توجيه.','SVIs but no routing.'])]});

  out.stpver=les('stpver',['إصدارات STP: PVST+ و Rapid-PVST+ و MST','STP versions: PVST+, Rapid-PVST+ and MST'],['STP الأصلي بطيء، وفيه إصدارات أسرع وبتشتغل لكل VLAN.','Original STP is slow; newer versions are faster and run per VLAN.'],['STP versions','Rapid PVST+'],{
   explain:B(`<h3>ليه فيه إصدارات؟</h3><p>الـ STP الأصلي (802.1D) بياخد <b>30 إلى 50 ثانية</b> عشان يتقارب بعد تغيير في الشبكة (Listening 15s + Learning 15s + Max-age 20s). ده كتير. وكمان بيعمل Spanning tree واحد لكل الشبكة فمفيش Load balancing.</p>
<table><thead><tr><th>الإصدار</th><th>المعيار</th><th>الفكرة</th><th>سرعة</th></tr></thead><tbody><tr><td><b>STP</b></td><td>802.1D</td><td>Tree واحد لكل الـ VLANs (CST)</td><td>بطيء (30–50s)</td></tr><tr><td><b>PVST+</b></td><td>Cisco</td><td>Tree منفصل لكل VLAN</td><td>بطيء</td></tr><tr><td><b>RSTP</b></td><td>802.1w</td><td>تقارب سريع، Tree واحد</td><td>ثواني</td></tr><tr><td><b>Rapid-PVST+</b></td><td>Cisco</td><td>RSTP لكل VLAN (الافتراضي الموصى بيه)</td><td>سريع</td></tr><tr><td><b>MSTP</b></td><td>802.1s</td><td>أكتر من VLAN في Instance واحد</td><td>سريع، يقلل الحمل</td></tr></tbody></table>
<h3>PVST+ ولماذا مهم</h3><p>كل VLAN ليه Root Bridge خاص: ممكن تخلي VLAN 10 يعدّي على لينك و VLAN 20 على اللينك التاني (<b>Load balancing</b>) بدل ما لينك يفضل Blocked كله.</p>
<h3>RSTP: إيه اللي اتغيّر؟</h3><ul><li>حالات البورت 3 بدل 5: <b>Discarding</b> و <b>Learning</b> و <b>Forwarding</b>.</li><li>أدوار: <b>Root</b> و <b>Designated</b> و <b>Alternate</b> (بديل جاهز للـ Root port) و <b>Backup</b>.</li><li>بدل الانتظار بالمؤقتات، البورتات بتتفق مع بعض بـ <b>Proposal/Agreement</b> فيتقارب في ثواني.</li><li>الـ Edge ports (PortFast) بتروح Forwarding فوراً.</li></ul>
<h3>MSTP</h3><p>بتجمّع كل مجموعة VLANs في Instance واحدة بدل Tree لكل VLAN. بتوفر موارد في الشبكات الكبيرة، بس أعقد.</p>
<h3>الإعداد</h3><pre>SW1(config)# spanning-tree mode rapid-pvst
SW1(config)# spanning-tree vlan 10 root primary
SW1(config)# spanning-tree vlan 20 root secondary
SW1# show spanning-tree vlan 10</pre>
<div class="analogy">تشبيه: STP القديم زي إشارة مرور بتغيّر كل 30 ثانية. Rapid زي سواقين بيتفقوا مع بعض فوراً.</div>`,`<h3>Why versions?</h3><p>Original STP (802.1D) takes <b>30 to 50 seconds</b> to converge after a change (listening 15s + learning 15s + max-age 20s). That is long. It also builds one spanning tree for the whole network, so no load balancing.</p>
<table><thead><tr><th>Version</th><th>Standard</th><th>Idea</th><th>Speed</th></tr></thead><tbody><tr><td><b>STP</b></td><td>802.1D</td><td>One tree for all VLANs (CST)</td><td>Slow (30–50s)</td></tr><tr><td><b>PVST+</b></td><td>Cisco</td><td>A separate tree per VLAN</td><td>Slow</td></tr><tr><td><b>RSTP</b></td><td>802.1w</td><td>Fast convergence, one tree</td><td>Seconds</td></tr><tr><td><b>Rapid-PVST+</b></td><td>Cisco</td><td>RSTP per VLAN (the recommended default)</td><td>Fast</td></tr><tr><td><b>MSTP</b></td><td>802.1s</td><td>Several VLANs in one instance</td><td>Fast, lighter load</td></tr></tbody></table>
<h3>Why PVST+ matters</h3><p>Each VLAN gets its own root bridge: you can send VLAN 10 over one link and VLAN 20 over the other (<b>load balancing</b>) instead of one link sitting blocked for everything.</p>
<h3>RSTP: what changed?</h3><ul><li>Three port states instead of five: <b>discarding</b>, <b>learning</b>, <b>forwarding</b>.</li><li>Roles: <b>root</b>, <b>designated</b>, <b>alternate</b> (a ready backup to the root port) and <b>backup</b>.</li><li>Instead of waiting on timers, ports negotiate with a <b>proposal/agreement</b> handshake, so it converges in seconds.</li><li>Edge ports (PortFast) go to forwarding immediately.</li></ul>
<h3>MSTP</h3><p>Groups sets of VLANs into one instance instead of a tree per VLAN. Saves resources in big networks, but is more complex.</p>
<h3>Configuration</h3><pre>SW1(config)# spanning-tree mode rapid-pvst
SW1(config)# spanning-tree vlan 10 root primary
SW1(config)# spanning-tree vlan 20 root secondary
SW1# show spanning-tree vlan 10</pre>
<div class="analogy">Analogy: old STP is a traffic light that changes every 30 seconds. Rapid is drivers agreeing with each other instantly.</div>`),
   terms:[T('PVST+','Tree لكل VLAN','A tree per VLAN'),T('RSTP','802.1w سريع','Fast 802.1w'),T('MSTP','802.1s Instances','802.1s instances'),T('Alternate port','بديل الـ Root port','Backup for the root port'),T('Convergence','استقرار الشبكة بعد تغيير','Settling after a change')],
   mistakes:[B('الخلط بين PVST+ و RSTP: الأول per-VLAN والتاني سرعة. Rapid-PVST+ بيجمع الاتنين.','Mixing PVST+ and RSTP: one is per-VLAN, the other is speed. Rapid-PVST+ combines both.')],
   cmds:[['spanning-tree mode rapid-pvst','تفعيل Rapid-PVST+','Enable Rapid-PVST+'],['spanning-tree vlan 10 root primary','Root لـ VLAN 10','Root for VLAN 10'],['show spanning-tree','حالة STP','STP status']],
   quiz:[Q(['الإصدار السريع لكل VLAN؟','The fast per-VLAN version?'],[['Rapid-PVST+','Rapid-PVST+'],['STP','STP'],['PVST+','PVST+'],['CST','CST']],0,['Cisco.','Cisco.']),Q(['كام Port state في RSTP؟','How many port states in RSTP?'],[['3','3'],['5','5'],['2','2'],['4','4']],0,['Discarding, Learning, Forwarding.','Discarding, learning, forwarding.']),Q(['الـ Alternate port في RSTP؟','The alternate port in RSTP?'],[['بديل جاهز للـ Root port','A ready backup for the root port'],['بورت Root','The root port'],['بورت مقفول بالأمان','A port shut by security'],['Edge port','An edge port']],0,['تقارب أسرع.','Faster convergence.'])]});

  Object.keys(out).forEach(function(k){L.lessons['ccna--'+k]=out[k]});
})();
