/* CCNA chapters 18-20: security fundamentals, QoS, management and monitoring. */
(function(){var L=KT.learn,B=L.B,Q=L.Q,T=L.T;
  var SRC={name:"Jeremy's IT Lab: CCNA",url:'https://www.jeremysitlab.com/'};
  function les(id,t,i,sk,c){return{id:id,title:B(t[0],t[1]),idea:B(i[0],i[1]),skills:sk,source:SRC,c:c,track:'ccna'}}
  var out={};

  out.secconc=les('secconc',['مفاهيم الأمان: CIA و AAA','Security concepts: CIA and AAA'],['الأمان مبني على 3 أهداف (سرية، سلامة، إتاحة) وعلى مصادقة وتفويض ومحاسبة.','Security rests on three goals (confidentiality, integrity, availability) and on authentication, authorization and accounting.'],['CIA triad','AAA','Defense in depth'],{
   explain:B(`<h3>ثالوث CIA</h3><ul><li><b>Confidentiality (السرية):</b> الداتا يشوفها المصرّح لهم بس. الأدوات: التشفير، ACL، كلمات السر.</li><li><b>Integrity (السلامة):</b> الداتا ماتتعدّلش بدون إذن. الأدوات: Hash (SHA)، التوقيع الرقمي.</li><li><b>Availability (الإتاحة):</b> الخدمة شغالة وقت الحاجة. الأدوات: Redundancy، Backup، حماية DoS.</li></ul>
<h3>مصطلحات</h3><ul><li><b>Asset:</b> اللي بتحميه (داتا، سيرفر).</li><li><b>Vulnerability:</b> ثغرة/ضعف.</li><li><b>Threat:</b> خطر محتمل يستغلها.</li><li><b>Exploit:</b> الأداة/الطريقة اللي بتستغل الثغرة.</li><li><b>Risk:</b> احتمال × تأثير. بنقلله بـ <b>Mitigation</b>.</li></ul>
<h3>AAA</h3><ul><li><b>Authentication:</b> مين أنت؟ (اسم مستخدم/كلمة سر/شهادة).</li><li><b>Authorization:</b> مسموحلك بإيه؟ (صلاحيات).</li><li><b>Accounting:</b> إيه اللي عملته؟ (Logs للمراجعة).</li></ul>
<p>البروتوكولات: <b>RADIUS</b> (UDP 1812/1813، بيشفّر كلمة السر فقط، معيار مفتوح، شائع في Wi-Fi و VPN) و <b>TACACS+</b> (TCP 49، Cisco، بيشفّر الـ payload كله، بيفصل الـ 3 A، الأفضل لإدارة الأجهزة).</p>
<h3>عوامل المصادقة</h3><ul><li>حاجة <b>تعرفها</b> (باسورد).</li><li>حاجة <b>تملكها</b> (موبايل، كارت).</li><li>حاجة <b>أنت</b> (بصمة).</li></ul><p><b>MFA</b> = عاملين أو أكتر. أقوى بكتير.</p>
<h3>Defense in Depth</h3><p>طبقات حماية متعددة (حماية مادية ← شبكة ← جهاز ← تطبيق ← مستخدم) فاختراق طبقة مايهدّش كل حاجة. مبدأ <b>Least Privilege</b>: كل واحد بأقل صلاحية تكفي شغله.</p>
<h3>كلمات السر</h3><p>طويلة (Passphrase)، مش متكررة، مدير باسوردات، MFA. وتخزينها بـ Hash مع Salt.</p>
<div class="analogy">تشبيه: CIA أهداف الحارس. AAA البوابة: بتتأكد منك، وتحدد تدخل أنهي أوضة، وتسجّل دخولك.</div>`,`<h3>The CIA triad</h3><ul><li><b>Confidentiality:</b> only authorized people see the data. Tools: encryption, ACLs, passwords.</li><li><b>Integrity:</b> data is not altered without permission. Tools: hashes (SHA), digital signatures.</li><li><b>Availability:</b> the service is up when needed. Tools: redundancy, backups, DoS protection.</li></ul>
<h3>Terms</h3><ul><li><b>Asset:</b> what you protect (data, server).</li><li><b>Vulnerability:</b> a weakness.</li><li><b>Threat:</b> a potential danger that could exploit it.</li><li><b>Exploit:</b> the tool/method that uses the vulnerability.</li><li><b>Risk:</b> likelihood × impact. Reduced by <b>mitigation</b>.</li></ul>
<h3>AAA</h3><ul><li><b>Authentication:</b> who are you? (username/password/certificate).</li><li><b>Authorization:</b> what may you do? (permissions).</li><li><b>Accounting:</b> what did you do? (logs for audit).</li></ul>
<p>Protocols: <b>RADIUS</b> (UDP 1812/1813, encrypts only the password, open standard, common for Wi-Fi and VPN) and <b>TACACS+</b> (TCP 49, Cisco, encrypts the whole payload, separates the three As, best for device administration).</p>
<h3>Authentication factors</h3><ul><li>Something you <b>know</b> (password).</li><li>Something you <b>have</b> (phone, card).</li><li>Something you <b>are</b> (fingerprint).</li></ul><p><b>MFA</b> = two or more. Much stronger.</p>
<h3>Defense in depth</h3><p>Multiple layers (physical → network → device → application → user) so breaching one does not bring everything down. The <b>least privilege</b> principle: everyone gets the minimum access their job needs.</p>
<h3>Passwords</h3><p>Long (passphrases), not reused, a password manager, MFA. Stored as salted hashes.</p>
<div class="analogy">Analogy: CIA are the guard's goals. AAA is the gate: it verifies you, decides which room you may enter, and logs your entry.</div>`),
   terms:[T('CIA','سرية/سلامة/إتاحة','Confidentiality/integrity/availability'),T('AAA','هوية/صلاحية/سجل','Identity/permission/log'),T('RADIUS','UDP 1812','UDP 1812'),T('TACACS+','TCP 49','TCP 49'),T('MFA','أكتر من عامل','Multiple factors')],
   mistakes:[B('الخلط بين Authentication و Authorization.','Mixing authentication and authorization.'),B('باسورد واحد لكل الأنظمة.','One password for every system.')],
   cmds:[['aaa new-model','تفعيل AAA على Cisco','Enable AAA on Cisco']],
   quiz:[Q(['Hash بيحمي؟','A hash protects?'],[['Integrity','Integrity'],['Confidentiality','Confidentiality'],['Availability','Availability'],['Accounting','Accounting']],0,['اكتشاف التعديل.','Detecting change.']),Q(['البروتوكول اللي بيفصل الـ 3 A؟','Which protocol separates the three As?'],[['TACACS+','TACACS+'],['RADIUS','RADIUS'],['SNMP','SNMP'],['NTP','NTP']],0,['TCP 49.','TCP 49.']),Q(['Least Privilege؟','Least privilege?'],[['أقل صلاحية تكفي','The minimum access needed'],['أعلى صلاحية','Maximum access'],['بدون باسورد','No password'],['Admin للكل','Admin for all']],0,['مبدأ أساسي.','A core principle.'])]});

  out.secthreat=les('secthreat',['التهديدات والهجمات','Threats and attacks'],['أنواع الهجمات الشائعة على الشبكات والمستخدمين، وإزاي تتعرف عليها.','The common attacks on networks and users and how to recognise them.'],['Malware','Social engineering','Network attacks'],{
   explain:B(`<h3>Malware (برمجيات خبيثة)</h3><ul><li><b>Virus:</b> بيلصق نفسه بملف وينتشر بتشغيله.</li><li><b>Worm:</b> بينتشر لوحده عبر الشبكة بدون تدخل.</li><li><b>Trojan:</b> متنكر كبرنامج مفيد.</li><li><b>Ransomware:</b> بيشفّر ملفاتك ويطلب فدية.</li><li><b>Spyware / Keylogger:</b> تجسس وتسجيل ضغطات.</li><li><b>Botnet:</b> أجهزة مخترقة بيتحكم فيها المهاجم عن بُعد.</li></ul>
<h3>الهندسة الاجتماعية (Social Engineering)</h3><ul><li><b>Phishing:</b> إيميل مزيف يخدعك تدخل بياناتك. <b>Spear phishing</b> موجّه لشخص محدد. <b>Whaling</b> لكبار المديرين. <b>Smishing</b> بـ SMS. <b>Vishing</b> بمكالمة.</li><li><b>Pretexting:</b> قصة مفبركة ("أنا من الدعم الفني").</li><li><b>Tailgating:</b> يدخل ورا موظف من باب مؤمّن.</li><li><b>Baiting:</b> فلاشة مرميّة.</li></ul><p>العنصر البشري أضعف حلقة، والتدريب أهم دفاع.</p>
<h3>هجمات الشبكة</h3><table><thead><tr><th>الهجوم</th><th>الفكرة</th><th>الدفاع</th></tr></thead><tbody><tr><td><b>DoS / DDoS</b></td><td>إغراق الخدمة بطلبات فتقع</td><td>Rate limiting، CDN، Anti-DDoS</td></tr><tr><td><b>Man-in-the-Middle</b></td><td>يتوسط الاتصال ويقرا/يعدّل</td><td>تشفير (TLS)، DAI</td></tr><tr><td><b>ARP spoofing/poisoning</b></td><td>ARP مزيف عشان يحوّل الترافيك</td><td>Dynamic ARP Inspection</td></tr><tr><td><b>MAC flooding</b></td><td>إغراق جدول الـ MAC فالسويتش بيتصرف كـ Hub</td><td>Port security</td></tr><tr><td><b>DHCP spoofing / starvation</b></td><td>DHCP مزيف أو استنزاف العناوين</td><td>DHCP snooping</td></tr><tr><td><b>VLAN hopping</b></td><td>القفز لـ VLAN تانية (double tagging/DTP)</td><td>تعطيل DTP، Native VLAN غير مستخدمة</td></tr><tr><td><b>Password attacks</b></td><td>Brute force، Dictionary</td><td>باسورد قوي، قفل الحساب، MFA</td></tr><tr><td><b>SQL injection / XSS</b></td><td>حقن كود في مواقع</td><td>WAF، تحقق المدخلات</td></tr><tr><td><b>Rogue AP / Evil twin</b></td><td>AP مزيف</td><td>802.1X، WIPS</td></tr><tr><td><b>Zero-day</b></td><td>ثغرة مجهولة بدون باتش</td><td>طبقات حماية، تقسيم</td></tr></tbody></table>
<h3>أنواع المهاجمين</h3><p>Script kiddie، Hacktivist، مجرم سيبراني، Insider (من الداخل: مقصود أو بالخطأ)، دولة (APT).</p>
<h3>الـ Attack Surface</h3><p>كل نقطة ممكن يدخل منها المهاجم (بورتات مفتوحة، خدمات، مستخدمين). تقليلها = أمان أفضل.</p>
<div class="analogy">تشبيه: الهجمات زي اللصوص: واحد يكسر الباب (Brute force)، واحد يتنكر كعامل صيانة (Social engineering)، وواحد يغرق المدخل بزحمة (DDoS).</div>`,`<h3>Malware</h3><ul><li><b>Virus:</b> attaches to a file and spreads when run.</li><li><b>Worm:</b> spreads by itself across the network with no action.</li><li><b>Trojan:</b> disguised as useful software.</li><li><b>Ransomware:</b> encrypts your files and demands payment.</li><li><b>Spyware / keylogger:</b> spying and recording keystrokes.</li><li><b>Botnet:</b> compromised devices remotely controlled by an attacker.</li></ul>
<h3>Social engineering</h3><ul><li><b>Phishing:</b> a fake email tricking you into entering data. <b>Spear phishing</b> targets one person. <b>Whaling</b> targets executives. <b>Smishing</b> uses SMS. <b>Vishing</b> uses calls.</li><li><b>Pretexting:</b> an invented story ("I am from tech support").</li><li><b>Tailgating:</b> following an employee through a secured door.</li><li><b>Baiting:</b> a dropped USB stick.</li></ul><p>The human is the weakest link, and training is the best defence.</p>
<h3>Network attacks</h3><table><thead><tr><th>Attack</th><th>Idea</th><th>Defence</th></tr></thead><tbody><tr><td><b>DoS / DDoS</b></td><td>Flood a service so it falls over</td><td>Rate limiting, CDN, anti-DDoS</td></tr><tr><td><b>Man-in-the-middle</b></td><td>Sits in the path, reads/changes traffic</td><td>Encryption (TLS), DAI</td></tr><tr><td><b>ARP spoofing/poisoning</b></td><td>Fake ARP to redirect traffic</td><td>Dynamic ARP inspection</td></tr><tr><td><b>MAC flooding</b></td><td>Floods the MAC table so the switch acts as a hub</td><td>Port security</td></tr><tr><td><b>DHCP spoofing / starvation</b></td><td>A rogue DHCP server or exhausting addresses</td><td>DHCP snooping</td></tr><tr><td><b>VLAN hopping</b></td><td>Jumping to another VLAN (double tagging/DTP)</td><td>Disable DTP, unused native VLAN</td></tr><tr><td><b>Password attacks</b></td><td>Brute force, dictionary</td><td>Strong passwords, lockout, MFA</td></tr><tr><td><b>SQL injection / XSS</b></td><td>Injecting code into websites</td><td>WAF, input validation</td></tr><tr><td><b>Rogue AP / evil twin</b></td><td>A fake AP</td><td>802.1X, WIPS</td></tr><tr><td><b>Zero-day</b></td><td>An unknown, unpatched flaw</td><td>Layered defence, segmentation</td></tr></tbody></table>
<h3>Attacker types</h3><p>Script kiddie, hacktivist, cybercriminal, insider (accidental or intentional), nation-state (APT).</p>
<h3>Attack surface</h3><p>Every point an attacker could enter (open ports, services, users). Shrinking it improves security.</p>
<div class="analogy">Analogy: attacks are burglars: one breaks the door (brute force), one disguises as a maintenance worker (social engineering), one blocks the entrance with a crowd (DDoS).</div>`),
   terms:[T('Phishing','إيميل مزيف','A fake email'),T('Ransomware','تشفير بفدية','Encrypt for ransom'),T('DDoS','إغراق موزّع','Distributed flood'),T('MITM','وسيط خفي','Hidden middleman'),T('Zero-day','ثغرة بلا باتش','No patch yet')],
   mistakes:[B('الاعتقاد إن الهجمات كلها تقنية: أغلبها بشرية.','Believing attacks are all technical: most are human.'),B('عدم تحديث الأنظمة.','Not patching systems.')],
   cmds:[],
   quiz:[Q(['ينتشر لوحده عبر الشبكة؟','Spreads by itself across the network?'],[['Worm','Worm'],['Virus','Virus'],['Trojan','Trojan'],['Keylogger','Keylogger']],0,['بدون تدخل.','No user action.']),Q(['دفاع MAC flooding؟','Defence against MAC flooding?'],[['Port security','Port security'],['DHCP snooping','DHCP snooping'],['DAI','DAI'],['NTP','NTP']],0,['تحديد عدد الـ MAC.','Limits MAC count.']),Q(['إيميل موجّه لمدير الشركة؟','An email aimed at a company executive?'],[['Whaling','Whaling'],['Smishing','Smishing'],['Vishing','Vishing'],['Baiting','Baiting']],0,['الحوت.','The big fish.'])]});

  out.sectech=les('sectech',['تقنيات الأمان: Firewall و IPS و Port Security و DHCP Snooping و DAI','Security technologies: firewalls, IPS, port security, DHCP snooping, DAI'],['الأدوات اللي بتحمي الشبكة على مستوى الحدود وعلى مستوى السويتش.','The tools protecting the network at the edge and on the switch.'],['Firewall','IPS','Port security','DAI'],{
   explain:B(`<h3>على الحدود (Perimeter)</h3><ul><li><b>Firewall:</b> بيفلتر الترافيك بقواعد (مصدر/وجهة/بورت). أنواع: <b>Packet filter</b> (ACL)، <b>Stateful</b> (بيتتبع الجلسات)، <b>Next-Generation Firewall (NGFW)</b>: بيفهم التطبيقات (Layer 7) والمستخدمين ويدمج IPS و Anti-malware و URL filtering (FortiGate, Palo Alto, Cisco Firepower).</li><li><b>IDS</b> (Intrusion Detection): بيراقب وبيحذّر (Passive). <b>IPS</b> (Prevention): بيحجب الهجوم فوراً (Inline).</li><li><b>DMZ:</b> منطقة وسط بين الإنترنت والشبكة الداخلية للسيرفرات العامة (ويب/إيميل).</li><li><b>Proxy / Web filter / Email security / WAF</b>.</li><li><b>VPN</b> (درس سابق).</li></ul>
<h3>على الأجهزة (Endpoint)</h3><p>Antivirus/EDR، تحديثات منتظمة، تشفير القرص (BitLocker)، Firewall محلي، NAC (فحص الجهاز قبل ما يدخل الشبكة).</p>
<h3>على السويتش (Layer 2)</h3><h4>Port Security</h4><p>بيحدد كام MAC مسموح على البورت وإيه عنده.</p><pre>SW(config-if)# switchport mode access
SW(config-if)# switchport port-security
SW(config-if)# switchport port-security maximum 2
SW(config-if)# switchport port-security mac-address sticky
SW(config-if)# switchport port-security violation shutdown</pre><p>أوضاع الخرق: <b>shutdown</b> (الافتراضي، البورت err-disabled)، <b>restrict</b> (بيرمي ويسجّل)، <b>protect</b> (بيرمي بدون تسجيل). <b>Sticky</b> بيتعلّم الـ MAC ويحفظه.</p>
<h4>DHCP Snooping</h4><p>بيحدد البورتات <b>Trusted</b> (اللي ناحية DHCP server الحقيقي) و <b>Untrusted</b> (المستخدمين)، وبيرمي أي رد DHCP (Offer/Ack) جاي من Untrusted. وبيبني <b>binding table</b> (IP–MAC–Port–VLAN).</p><pre>SW(config)# ip dhcp snooping
SW(config)# ip dhcp snooping vlan 10
SW(config-if)# ip dhcp snooping trust   (على بورت السيرفر/الـ uplink)</pre>
<h4>Dynamic ARP Inspection (DAI)</h4><p>بيستخدم جدول الـ DHCP Snooping يتحقق إن كل ARP صحيح (IP↔MAC). بيمنع ARP spoofing. <code>ip arp inspection vlan 10</code> و <code>ip arp inspection trust</code> على الـ uplink.</p>
<h4>غيرهم</h4><ul><li><b>BPDU Guard / Root Guard:</b> حماية الـ STP.</li><li><b>IP Source Guard:</b> يمنع تزوير IP.</li><li><b>Storm control:</b> يحدد الـ Broadcast.</li><li><b>802.1X:</b> مصادقة بورت السويتش.</li><li>تعطيل البورتات الغير مستخدمة ووضعها في VLAN خاص.</li></ul>
<div class="analogy">تشبيه: Firewall بوابة المجمع. Port security حارس كل شقة بيعرف مين ساكن. DHCP Snooping بيمنع أي حد يدّي مفاتيح مزيفة.</div>`,`<h3>At the perimeter</h3><ul><li><b>Firewall:</b> filters traffic by rules (source/destination/port). Types: <b>packet filter</b> (ACL), <b>stateful</b> (tracks sessions), <b>next-generation firewall (NGFW)</b>: understands applications (layer 7) and users and bundles IPS, anti-malware, URL filtering (FortiGate, Palo Alto, Cisco Firepower).</li><li><b>IDS</b> (detection): monitors and alerts (passive). <b>IPS</b> (prevention): blocks attacks immediately (inline).</li><li><b>DMZ:</b> a zone between the internet and the internal network for public servers (web/email).</li><li><b>Proxy / web filter / email security / WAF</b>.</li><li><b>VPN</b> (earlier lesson).</li></ul>
<h3>On endpoints</h3><p>Antivirus/EDR, regular updates, disk encryption (BitLocker), a local firewall, NAC (check a device before it joins).</p>
<h3>On the switch (layer 2)</h3><h4>Port security</h4><p>Limits how many MACs a port allows and which.</p><pre>SW(config-if)# switchport mode access
SW(config-if)# switchport port-security
SW(config-if)# switchport port-security maximum 2
SW(config-if)# switchport port-security mac-address sticky
SW(config-if)# switchport port-security violation shutdown</pre><p>Violation modes: <b>shutdown</b> (default, port goes err-disabled), <b>restrict</b> (drops and logs), <b>protect</b> (drops silently). <b>Sticky</b> learns and saves MACs.</p>
<h4>DHCP snooping</h4><p>Marks ports <b>trusted</b> (toward the real DHCP server) or <b>untrusted</b> (users) and drops any DHCP reply (offer/ack) arriving on an untrusted port. It builds a <b>binding table</b> (IP–MAC–port–VLAN).</p><pre>SW(config)# ip dhcp snooping
SW(config)# ip dhcp snooping vlan 10
SW(config-if)# ip dhcp snooping trust   (on the server/uplink port)</pre>
<h4>Dynamic ARP inspection (DAI)</h4><p>Uses the DHCP-snooping table to verify every ARP (IP↔MAC) is valid, stopping ARP spoofing. <code>ip arp inspection vlan 10</code> and <code>ip arp inspection trust</code> on uplinks.</p>
<h4>Others</h4><ul><li><b>BPDU Guard / Root Guard:</b> protect STP.</li><li><b>IP Source Guard:</b> stops IP spoofing.</li><li><b>Storm control:</b> limits broadcast.</li><li><b>802.1X:</b> port-based authentication.</li><li>Shut unused ports and park them in an isolated VLAN.</li></ul>
<div class="analogy">Analogy: the firewall is the compound gate. Port security is a guard at each flat who knows the residents. DHCP snooping stops anyone handing out fake keys.</div>`),
   terms:[T('NGFW','فايروول بيفهم التطبيقات','App-aware firewall'),T('IDS / IPS','كشف / منع','Detect / prevent'),T('DMZ','منطقة السيرفرات العامة','Zone for public servers'),T('Sticky MAC','تعلّم وحفظ الـ MAC','Learn and save the MAC'),T('Trusted port','بورت موثوق (DHCP server)','Port toward the real server')],
   mistakes:[B('نسيان trust على الـ uplink فبيقطع DHCP.','Forgetting trust on the uplink and breaking DHCP.'),B('Port security على Trunk.','Port security on a trunk.')],
   cmds:[['switchport port-security maximum 2','أقصى MAC','Max MAC count'],['switchport port-security violation shutdown','رد الفعل عند الخرق','Reaction on violation'],['show port-security interface g0/1','حالة Port security','Port-security status'],['ip dhcp snooping','تفعيل Snooping','Enable snooping'],['show ip dhcp snooping binding','جدول الـ binding','The binding table'],['ip arp inspection vlan 10','تفعيل DAI','Enable DAI']],
   scene:{type:'flow',cfg:{w:640,h:280,nodes:[{id:'pc',x:70,y:200,label:'User',icon:'💻',w:90},{id:'rogue',x:70,y:70,label:'Rogue DHCP',icon:'☠️',w:130},{id:'sw',x:320,y:140,label:'Switch',sub:'DHCP Snooping',icon:'🔀',kind:'switch',w:140},{id:'dhcp',x:570,y:140,label:'DHCP Server',sub:'trusted',icon:'🗄️',w:130}],links:[['pc','sw'],['rogue','sw'],['sw','dhcp']],
     steps:[{ar:'المستخدم بيطلب IP (Discover).',en:'The user asks for an IP (discover).',act:[['fly','pc>sw','pri','DHCP Discover']]},{ar:'الـ Discover بيروح للسيرفر الحقيقي (Trusted).',en:'The discover goes to the real server (trusted).',act:[['fly','sw>dhcp','pri','Discover']]},{ar:'السيرفر المزيف بيحاول يرد بعنوان Gateway مزيف.',en:'The rogue server tries to answer with a fake gateway.',act:[['fly','rogue>sw','bad','Fake Offer']]},{ar:'السويتش رمى الرد: جاي من بورت Untrusted.',en:'The switch drops it: it arrived on an untrusted port.',act:[['mark','sw','bad'],['note','sw',{ar:'Dropped ✗',en:'Dropped ✗'},'bad']]},{ar:'الرد الحقيقي بيعدّي للمستخدم.',en:'The real offer passes to the user.',act:[['fly','dhcp>sw>pc','ok','Real Offer']]}]}},
   quiz:[Q(['أنهي بيمنع DHCP مزيف؟','Which stops a rogue DHCP server?'],[['DHCP Snooping','DHCP snooping'],['Port security','Port security'],['DAI','DAI'],['STP','STP']],0,['Trusted/Untrusted.','Trusted/untrusted.']),Q(['الوضع الافتراضي لخرق Port security؟','Default violation mode?'],[['shutdown','shutdown'],['restrict','restrict'],['protect','protect'],['ignore','ignore']],0,['err-disabled.','err-disabled.']),Q(['IPS مقابل IDS؟','IPS versus IDS?'],[['IPS بيحجب','IPS blocks'],['IPS بيراقب فقط','IPS only watches'],['زي بعض','Same'],['IDS inline','IDS is inline']],0,['Prevention.','Prevention.']),Q(['DAI بيمنع؟','DAI prevents?'],[['ARP spoofing','ARP spoofing'],['DoS','DoS'],['Phishing','Phishing'],['Brute force','Brute force']],0,['بجدول snooping.','Using the snooping table.'])]});

  out.harden=les('harden',['تقوية الأجهزة (Device Hardening)','Device hardening'],['إعدادات لازم تعملها على أي راوتر/سويتش قبل ما يتركّب في الشبكة.','Settings every router/switch needs before going into the network.'],['Hardening','SSH','Passwords'],{
   explain:B(`<h3>الفكرة</h3><p>الجهاز الجديد بإعدادات افتراضية = مفتوح. <b>Hardening</b> يعني تقفل كل ما لا تحتاجه وتأمّن اللي بتحتاجه.</p>
<h3>1) كلمات السر</h3><pre>R1(config)# enable secret Str0ng!Pass
R1(config)# service password-encryption
R1(config)# security passwords min-length 10
R1(config)# username admin secret Adm1n!Pass
R1(config)# login block-for 120 attempts 3 within 60</pre><ul><li><code>enable secret</code> (Hash قوي) بدل <code>enable password</code> (ضعيف).</li><li><code>service password-encryption</code> بيعمّي كلمات السر في الـ config (Type 7: ضعيف بس أحسن من نص مكشوف).</li><li><code>login block-for</code> يمنع Brute force.</li></ul>
<h3>2) SSH بدل Telnet</h3><pre>R1(config)# hostname R1
R1(config)# ip domain-name suez.local
R1(config)# crypto key generate rsa modulus 2048
R1(config)# ip ssh version 2
R1(config)# line vty 0 15
R1(config-line)# transport input ssh
R1(config-line)# login local
R1(config-line)# exec-timeout 5 0
R1(config-line)# access-class 10 in</pre><ul><li>لازم hostname و domain-name قبل توليد المفاتيح.</li><li><code>transport input ssh</code> يقفل Telnet.</li><li><code>access-class</code> يحدد مين يقدر يدخل (ACL فيها IPs الإدارة).</li><li><code>exec-timeout</code> يطرد الجلسة الخاملة.</li></ul>
<h3>3) الـ Console و Aux</h3><pre>R1(config)# line console 0
R1(config-line)# password ...
R1(config-line)# login
R1(config-line)# logging synchronous</pre>
<h3>4) Banner قانوني</h3><pre>R1(config)# banner motd # Authorized access only #</pre>
<h3>5) قفل الخدمات غير الضرورية</h3><ul><li><code>no ip http server</code> / <code>ip http secure-server</code> لو محتاج ويب.</li><li><code>no cdp run</code> و <code>no lldp run</code> على الحدود الخارجية.</li><li><code>no ip source-route</code> و <code>no ip domain-lookup</code> لو مش مفيد.</li><li>أقفل البورتات غير المستخدمة <code>shutdown</code>.</li></ul>
<h3>6) إدارة آمنة</h3><ul><li>VLAN إدارة منفصلة (Management VLAN).</li><li>SNMPv3 بدل v1/v2c، و Syslog و NTP (دروس جاية).</li><li>AAA مع TACACS+/RADIUS بدل حسابات محلية.</li><li>Backup للـ config وتحديث الـ IOS.</li></ul>
<h3>7) الأمان المادي</h3><p>غرفة السيرفرات مقفولة، كاميرات، وحماية بورت Console.</p>
<h3>تحقق</h3><p><code>show running-config | section line</code>، <code>show ip ssh</code>، <code>show users</code>.</p>
<div class="analogy">تشبيه: زي تسلّم شقة جديدة: غيّر الكوالين، أقفل الشبابيك، وقيّد مين معاه نسخة مفتاح.</div>`,`<h3>The idea</h3><p>A new device with default settings is wide open. <b>Hardening</b> means closing everything you do not need and securing what you do.</p>
<h3>1) Passwords</h3><pre>R1(config)# enable secret Str0ng!Pass
R1(config)# service password-encryption
R1(config)# security passwords min-length 10
R1(config)# username admin secret Adm1n!Pass
R1(config)# login block-for 120 attempts 3 within 60</pre><ul><li><code>enable secret</code> (strong hash) instead of <code>enable password</code> (weak).</li><li><code>service password-encryption</code> obscures passwords in the config (type 7: weak but better than clear text).</li><li><code>login block-for</code> deters brute force.</li></ul>
<h3>2) SSH instead of Telnet</h3><pre>R1(config)# hostname R1
R1(config)# ip domain-name suez.local
R1(config)# crypto key generate rsa modulus 2048
R1(config)# ip ssh version 2
R1(config)# line vty 0 15
R1(config-line)# transport input ssh
R1(config-line)# login local
R1(config-line)# exec-timeout 5 0
R1(config-line)# access-class 10 in</pre><ul><li>A hostname and domain name are required before generating keys.</li><li><code>transport input ssh</code> closes Telnet.</li><li><code>access-class</code> limits who can connect (an ACL of management IPs).</li><li><code>exec-timeout</code> drops idle sessions.</li></ul>
<h3>3) Console and aux</h3><pre>R1(config)# line console 0
R1(config-line)# password ...
R1(config-line)# login
R1(config-line)# logging synchronous</pre>
<h3>4) Legal banner</h3><pre>R1(config)# banner motd # Authorized access only #</pre>
<h3>5) Close unneeded services</h3><ul><li><code>no ip http server</code> / <code>ip http secure-server</code> if you need web.</li><li><code>no cdp run</code> and <code>no lldp run</code> on external edges.</li><li><code>no ip source-route</code> and <code>no ip domain-lookup</code> where unhelpful.</li><li><code>shutdown</code> unused ports.</li></ul>
<h3>6) Secure management</h3><ul><li>A separate management VLAN.</li><li>SNMPv3 instead of v1/v2c, plus syslog and NTP (coming lessons).</li><li>AAA with TACACS+/RADIUS instead of local accounts.</li><li>Back up configs and update the IOS.</li></ul>
<h3>7) Physical security</h3><p>A locked server room, cameras, and a protected console port.</p>
<h3>Verifying</h3><p><code>show running-config | section line</code>, <code>show ip ssh</code>, <code>show users</code>.</p>
<div class="analogy">Analogy: like taking over a new flat: change the locks, close the windows, and restrict who holds a key.</div>`),
   terms:[T('enable secret','Hash قوي','Strong hash'),T('VTY','خطوط الدخول البعيد','Remote login lines'),T('SSH','دخول مشفّر','Encrypted access'),T('Banner','رسالة قانونية','Legal message'),T('Management VLAN','VLAN للإدارة','VLAN for admin')],
   mistakes:[B('ترك Telnet شغال.','Leaving Telnet enabled.'),B('استخدام enable password.','Using enable password.'),B('نسيان hostname/domain قبل crypto key generate.','Forgetting hostname/domain before crypto key generate.')],
   cmds:[['enable secret ...','باسورد الـ privileged','Privileged password'],['crypto key generate rsa modulus 2048','مفاتيح SSH','SSH keys'],['transport input ssh','SSH فقط','SSH only'],['service password-encryption','تعمية الباسوردات','Obscure passwords'],['show ip ssh','حالة SSH','SSH status']],
   quiz:[Q(['أفضل من enable password؟','Better than enable password?'],[['enable secret','enable secret'],['line password','line password'],['banner','banner'],['no password','no password']],0,['Hash.','A hash.']),Q(['أمر منع Telnet؟','Command blocking Telnet?'],[['transport input ssh','transport input ssh'],['no telnet','no telnet'],['shutdown','shutdown'],['login local','login local']],0,['على VTY.','On the VTY lines.']),Q(['قبل crypto key generate لازم؟','Before crypto key generate you need?'],[['hostname و domain-name','A hostname and domain name'],['VLAN','A VLAN'],['OSPF','OSPF'],['NAT','NAT']],0,['عشان اسم المفتاح.','For the key name.'])]});

  /* ---- QoS ---- */
  out.qos=les('qos',['QoS: جودة الخدمة','QoS: quality of service'],['لما الشبكة تزدحم، QoS بيقرر مين يمشي الأول: الصوت قبل التحميل.','When the network is congested, QoS decides who goes first: voice before downloads.'],['QoS','DSCP','Queuing'],{
   explain:B(`<h3>ليه QoS؟</h3><p>الشبكة بتشيل ترافيك متنوع: صوت (VoIP)، فيديو، ويب، نسخ احتياطي. لما الـ Bandwidth يضيق (Congestion) كل الباكتات بتتأخر أو بتضيع. بس الصوت بيتأذى جداً من التأخير، والتحميل مايفرق معاه. <b>QoS</b> بيدّي أولويات.</p>
<h3>مقاييس الجودة</h3><table><thead><tr><th>المقياس</th><th>المعنى</th><th>الحد المقبول للصوت</th></tr></thead><tbody><tr><td><b>Bandwidth</b></td><td>السعة</td><td>~100 kbps لكل مكالمة</td></tr><tr><td><b>Delay (Latency)</b></td><td>التأخير في اتجاه واحد</td><td>&lt; 150 ms</td></tr><tr><td><b>Jitter</b></td><td>تذبذب التأخير</td><td>&lt; 30 ms</td></tr><tr><td><b>Packet loss</b></td><td>الضياع</td><td>&lt; 1%</td></tr></tbody></table>
<h3>خطوات الـ QoS</h3><ol><li><b>Classification:</b> تحديد نوع الترافيك (بالـ ACL أو NBAR).</li><li><b>Marking:</b> وضع علامة في الـ header: <b>CoS</b> (Layer 2، 3 بت في 802.1Q) أو <b>DSCP</b> (Layer 3، 6 بت في IP).</li><li><b>Queuing:</b> ترتيب الطوابير حسب الأولوية.</li><li><b>Policing / Shaping:</b> تحديد المعدل.</li><li><b>Congestion avoidance:</b> رمي ذكي قبل ما الطابور يمتلئ (WRED).</li></ol>
<h3>قيم DSCP المهمة</h3><ul><li><b>EF (46):</b> Expedited Forwarding: للصوت، أعلى أولوية.</li><li><b>AF41 (34):</b> فيديو.</li><li><b>AF31 (26):</b> Signaling/Critical.</li><li><b>CS0 / Default (0):</b> Best effort.</li><li><b>CS1 (8):</b> Scavenger (أقل من العادي).</li></ul><p>الـ <b>Trust boundary</b>: النقطة اللي بنصدّق عندها العلامات (مثلاً من تليفون IP لا، من الكمبيوتر لا). الباقي بيتعلّم تاني.</p>
<h3>طرق الـ Queuing</h3><ul><li><b>FIFO:</b> الأول يدخل الأول يخرج (من غير QoS).</li><li><b>WFQ / CBWFQ:</b> بتقسم Bandwidth بنسب لكل Class.</li><li><b>LLQ (Low Latency Queuing):</b> CBWFQ + <b>Priority queue</b> للصوت (دايماً يتخدم الأول، بحد أقصى عشان ماياكلش الباقي).</li></ul>
<h3>Policing مقابل Shaping</h3><table><thead><tr><th></th><th>Policing</th><th>Shaping</th></tr></thead><tbody><tr><td>الزيادة عن المعدل</td><td><b>بيرميها</b> أو بيعلّمها</td><td><b>بيخزنها</b> ويبعتها بعدين</td></tr><tr><td>التأخير</td><td>مفيش</td><td>بيزيد</td></tr><tr><td>الاتجاه</td><td>Inbound/Outbound</td><td>Outbound فقط</td></tr></tbody></table>
<h3>مثال بسيط (MQC)</h3><pre>class-map VOICE
 match dscp ef
policy-map WAN-OUT
 class VOICE
  priority percent 20
 class class-default
  fair-queue
interface g0/1
 service-policy output WAN-OUT</pre>
<div class="analogy">تشبيه: QoS زي حارة الإسعاف: لما الطريق يزدحم، الإسعاف (الصوت) بيعدّي الأول.</div>`,`<h3>Why QoS?</h3><p>A network carries mixed traffic: voice (VoIP), video, web, backups. When bandwidth tightens (congestion) every packet is delayed or lost. Voice suffers badly from delay; a download does not mind. <b>QoS</b> gives priorities.</p>
<h3>Quality metrics</h3><table><thead><tr><th>Metric</th><th>Meaning</th><th>Acceptable for voice</th></tr></thead><tbody><tr><td><b>Bandwidth</b></td><td>Capacity</td><td>~100 kbps per call</td></tr><tr><td><b>Delay (latency)</b></td><td>One-way delay</td><td>&lt; 150 ms</td></tr><tr><td><b>Jitter</b></td><td>Delay variation</td><td>&lt; 30 ms</td></tr><tr><td><b>Packet loss</b></td><td>Loss</td><td>&lt; 1%</td></tr></tbody></table>
<h3>QoS steps</h3><ol><li><b>Classification:</b> identify the traffic (ACL or NBAR).</li><li><b>Marking:</b> put a tag in the header: <b>CoS</b> (layer 2, 3 bits in 802.1Q) or <b>DSCP</b> (layer 3, 6 bits in IP).</li><li><b>Queuing:</b> order the queues by priority.</li><li><b>Policing / shaping:</b> limit the rate.</li><li><b>Congestion avoidance:</b> smart dropping before the queue fills (WRED).</li></ol>
<h3>Key DSCP values</h3><ul><li><b>EF (46):</b> expedited forwarding: voice, top priority.</li><li><b>AF41 (34):</b> video.</li><li><b>AF31 (26):</b> signalling/critical.</li><li><b>CS0 / default (0):</b> best effort.</li><li><b>CS1 (8):</b> scavenger (below normal).</li></ul><p>The <b>trust boundary</b> is the point where we believe the markings (trust an IP phone, not a PC). Beyond it traffic is re-marked.</p>
<h3>Queuing methods</h3><ul><li><b>FIFO:</b> first in, first out (no QoS).</li><li><b>WFQ / CBWFQ:</b> shares bandwidth by percentage per class.</li><li><b>LLQ (low latency queuing):</b> CBWFQ + a <b>priority queue</b> for voice (always served first, capped so it cannot starve the rest).</li></ul>
<h3>Policing vs shaping</h3><table><thead><tr><th></th><th>Policing</th><th>Shaping</th></tr></thead><tbody><tr><td>Excess over the rate</td><td><b>Drops</b> or re-marks it</td><td><b>Buffers</b> it and sends later</td></tr><tr><td>Delay</td><td>None added</td><td>Increases</td></tr><tr><td>Direction</td><td>Inbound/outbound</td><td>Outbound only</td></tr></tbody></table>
<h3>A simple example (MQC)</h3><pre>class-map VOICE
 match dscp ef
policy-map WAN-OUT
 class VOICE
  priority percent 20
 class class-default
  fair-queue
interface g0/1
 service-policy output WAN-OUT</pre>
<div class="analogy">Analogy: QoS is an ambulance lane: when the road jams, the ambulance (voice) goes first.</div>`),
   terms:[T('Jitter','تذبذب التأخير','Delay variation'),T('DSCP','علامة 6 بت','6-bit marking'),T('EF 46','صوت','Voice'),T('LLQ','طابور أولوية للصوت','Priority queue for voice'),T('Shaping vs Policing','تخزين / رمي','Buffer / drop')],
   mistakes:[B('الخلط بين Policing و Shaping.','Mixing policing and shaping.'),B('إعداد QoS في جهاز واحد فقط على الطريق.','Configuring QoS on only one device in the path.')],
   cmds:[['show policy-map interface g0/1','إحصائيات الـ QoS','QoS statistics'],['mls qos trust dscp','الثقة في DSCP (سويتش)','Trust DSCP (switch)']],
   scene:{type:'flow',cfg:{w:640,h:280,nodes:[{id:'v',x:70,y:60,label:'Voice',icon:'📞',w:90},{id:'w',x:70,y:140,label:'Web',icon:'🌐',w:90},{id:'b',x:70,y:220,label:'Backup',icon:'💾',w:90},{id:'r',x:340,y:140,label:'Router',sub:'WAN congested',icon:'🧭',kind:'router',w:140},{id:'isp',x:570,y:140,label:'WAN',icon:'☁️',w:90}],links:[['v','r'],['w','r'],['b','r'],['r','isp']],
     steps:[{ar:'اللينك زحمة: 3 أنواع ترافيك بتتنافس.',en:'The link is congested: three kinds of traffic compete.',act:[['fly','v>r,w>r,b>r','pri','']]},{ar:'الراوتر بيعمل Classification و Marking: الصوت = EF.',en:'The router classifies and marks: voice = EF.',act:[['mark','r','warn'],['note','r',{ar:'Voice = EF (46)',en:'Voice = EF (46)'},'warn']]},{ar:'الصوت بياخد Priority queue: بيخرج الأول.',en:'Voice takes the priority queue: it leaves first.',act:[['fly','r>isp','ok','📞 Voice']]},{ar:'الويب بياخد حصته.',en:'Web gets its share.',act:[['fly','r>isp','pri','🌐 Web']]},{ar:'النسخ الاحتياطي آخر حاجة (أو بيتأخر).',en:'Backups go last (or wait).',act:[['fly','r>isp','warn','💾 Backup']]}]}},
   quiz:[Q(['DSCP للصوت؟','The DSCP value for voice?'],[['EF (46)','EF (46)'],['AF41','AF41'],['CS1','CS1'],['0','0']],0,['Expedited Forwarding.','Expedited forwarding.']),Q(['إيه اللي بيخزّن الزيادة؟','What buffers the excess?'],[['Shaping','Shaping'],['Policing','Policing'],['Marking','Marking'],['Classification','Classification']],0,['Policing بيرمي.','Policing drops.']),Q(['Jitter هو؟','Jitter is?'],[['تذبذب التأخير','Delay variation'],['السعة','Capacity'],['الضياع','Loss'],['البورت','Port']],0,['مهم للصوت.','Important for voice.'])]});

  /* ---- management & monitoring ---- */
  out.monitor=les('monitor',['مراقبة الشبكة','Network monitoring'],['تعرف إن فيه مشكلة قبل المستخدمين: Baseline وأدوات وتنبيهات.','Know about a problem before users do: baselines, tools and alerts.'],['Monitoring','Baseline','NetFlow'],{
   explain:B(`<h3>ليه نراقب؟</h3><p>من غير مراقبة بتعرف إن في مشكلة لما المستخدمين يشتكوا. المراقبة بتديك: <b>إنذار مبكر</b>، تخطيط سعة، إثبات الـ SLA، وتشخيص أسرع.</p>
<h3>إيه اللي بنراقبه؟</h3><ul><li><b>التوفر:</b> الجهاز/اللينك up أو down (ping, SNMP).</li><li><b>الأداء:</b> استخدام Bandwidth و CPU و Memory و Latency وفقد الباكتات.</li><li><b>الأخطاء:</b> عدّاد CRC/Errors على البورتات.</li><li><b>الأمان:</b> محاولات دخول فاشلة، تغيير config.</li><li><b>الترافيك:</b> مين بيستهلك (NetFlow).</li></ul>
<h3>الـ Baseline</h3><p>قياس "الوضع الطبيعي" على مدى أسابيع. بدونه ماتعرفش إن 70% استخدام طبيعي ولا مشكلة. التنبيهات بتتبني على الانحراف عن الـ baseline.</p>
<h3>طرق الجمع</h3><ul><li><b>Polling (SNMP):</b> السيرفر بيسأل الأجهزة دورياً.</li><li><b>Traps/Informs (SNMP) و Syslog:</b> الجهاز بيبعت لوحده عند حدث.</li><li><b>NetFlow / IPFIX / sFlow:</b> بيجمع "مين كلّم مين" (Source/Dest/Port/Bytes) لتحليل الترافيك.</li><li><b>Streaming Telemetry:</b> الجهاز بيبعت بيانات مستمرة (الأحدث، أسرع من SNMP).</li><li><b>Port mirroring (SPAN):</b> نسخ الترافيك لجهاز تحليل (Wireshark/IDS).</li></ul>
<h3>SPAN</h3><pre>SW(config)# monitor session 1 source interface g0/1
SW(config)# monitor session 1 destination interface g0/24</pre>
<h3>أدوات مشهورة</h3><p><b>Zabbix</b> و <b>PRTG</b> و <b>Nagios</b> و <b>SolarWinds</b> و <b>LibreNMS</b> و Grafana+Prometheus، و Cisco DNA Center. وفي الـ Lab: Wireshark.</p>
<h3>NMS</h3><p><b>Network Management System</b>: السيرفر المركزي اللي بيجمّع ويعرض ويبعت تنبيهات (إيميل/تليجرام).</p>
<h3>إدارة التنبيهات</h3><p>تنبيهات كتير غير مهمة = تتجاهل. اختار عتبات (Thresholds) منطقية وصنّف الأهمية (Critical/Warning/Info).</p>
<div class="analogy">تشبيه: المراقبة زي لوحة عدادات العربية: بتنبّهك للحرارة والبنزين قبل ما العربية توقف.</div>`,`<h3>Why monitor?</h3><p>Without monitoring you learn about a problem when users complain. Monitoring gives <b>early warning</b>, capacity planning, SLA proof and faster diagnosis.</p>
<h3>What do we watch?</h3><ul><li><b>Availability:</b> device/link up or down (ping, SNMP).</li><li><b>Performance:</b> bandwidth use, CPU, memory, latency, packet loss.</li><li><b>Errors:</b> CRC/error counters on ports.</li><li><b>Security:</b> failed logins, config changes.</li><li><b>Traffic:</b> who consumes what (NetFlow).</li></ul>
<h3>The baseline</h3><p>Measure "normal" over weeks. Without it you cannot tell whether 70% utilization is normal or a problem. Alerts are built on deviation from the baseline.</p>
<h3>Collection methods</h3><ul><li><b>Polling (SNMP):</b> the server asks devices periodically.</li><li><b>Traps/informs (SNMP) and syslog:</b> the device pushes on an event.</li><li><b>NetFlow / IPFIX / sFlow:</b> collects "who talked to whom" (source/dest/port/bytes) for traffic analysis.</li><li><b>Streaming telemetry:</b> the device streams data continuously (newest, faster than SNMP).</li><li><b>Port mirroring (SPAN):</b> copies traffic to an analyser (Wireshark/IDS).</li></ul>
<h3>SPAN</h3><pre>SW(config)# monitor session 1 source interface g0/1
SW(config)# monitor session 1 destination interface g0/24</pre>
<h3>Popular tools</h3><p><b>Zabbix</b>, <b>PRTG</b>, <b>Nagios</b>, <b>SolarWinds</b>, <b>LibreNMS</b>, Grafana+Prometheus, Cisco DNA Center. In the lab: Wireshark.</p>
<h3>NMS</h3><p>A <b>network management system</b>: the central server that collects, displays and alerts (email/Telegram).</p>
<h3>Alert management</h3><p>Too many unimportant alerts get ignored. Choose sensible thresholds and classify severity (critical/warning/info).</p>
<div class="analogy">Analogy: monitoring is a car dashboard: it warns you about temperature and fuel before the car stops.</div>`),
   terms:[T('Baseline','الوضع الطبيعي','Normal state'),T('NMS','سيرفر المراقبة','Monitoring server'),T('NetFlow','تحليل الترافيك','Traffic analysis'),T('SPAN','نسخ الترافيك','Traffic mirroring'),T('Telemetry','بيانات مستمرة','Streaming data')],
   mistakes:[B('مراقبة بدون Baseline.','Monitoring without a baseline.'),B('تنبيهات كتير فتتجاهل.','So many alerts they get ignored.')],
   cmds:[['monitor session 1 source interface g0/1','مصدر الـ SPAN','SPAN source'],['monitor session 1 destination interface g0/24','وجهة الـ SPAN','SPAN destination'],['show monitor session 1','تأكيد','Verify']],
   quiz:[Q(['NetFlow بيجاوب؟','NetFlow answers?'],[['مين كلّم مين وبكام','Who talked to whom and how much'],['درجة الحرارة','Temperature'],['الـ VLAN','The VLAN'],['الباسورد','The password']],0,['تحليل ترافيك.','Traffic analysis.']),Q(['SPAN بيعمل؟','SPAN does?'],[['نسخة ترافيك لجهاز تحليل','Copies traffic to an analyser'],['يشفّر','Encrypts'],['يوجّه','Routes'],['يقفل بورت','Closes a port']],0,['Mirroring.','Mirroring.']),Q(['الـ Baseline؟','The baseline?'],[['الوضع الطبيعي المقاس','The measured normal state'],['أقصى سرعة','Max speed'],['الـ IP','The IP'],['اسم الجهاز','Device name']],0,['للمقارنة.','For comparison.'])]});

  out.snmp=les('snmp',['SNMP','SNMP'],['بروتوكول بيخلّي NMS يسأل الأجهزة عن حالتها ويستقبل تنبيهات منها.','A protocol letting an NMS query devices for their state and receive alerts from them.'],['SNMP','MIB','SNMPv3'],{
   explain:B(`<h3>المكونات</h3><ul><li><b>NMS/Manager:</b> السيرفر اللي بيسأل.</li><li><b>Agent:</b> برنامج على الجهاز (راوتر/سويتش) بيرد.</li><li><b>MIB</b> (Management Information Base): "قاموس" مبوّب بمتغيّرات الجهاز، كل واحد له <b>OID</b> (مثلاً عدّاد البايتات الداخلة على بورت).</li></ul>
<h3>العمليات</h3><ul><li><b>Get / GetNext / GetBulk:</b> اقرا قيمة.</li><li><b>Set:</b> غيّر قيمة (إعداد).</li><li><b>Trap:</b> الجهاز يبعت تنبيه لوحده (بدون تأكيد). <b>Inform:</b> زيه بس بتأكيد.</li></ul>
<p>البورتات: <b>UDP 161</b> (الاستعلام) و <b>UDP 162</b> (Traps).</p>
<h3>الإصدارات</h3><table><thead><tr><th></th><th>v1</th><th>v2c</th><th>v3</th></tr></thead><tbody><tr><td>الأمان</td><td>Community نص مكشوف</td><td>Community نص مكشوف</td><td><b>Authentication + Encryption</b></td></tr><tr><td>المزايا</td><td>الأساسي</td><td>GetBulk، 64-bit counters</td><td>مستخدمين وصلاحيات</td></tr><tr><td>التوصية</td><td>تجنّبه</td><td>داخل شبكة موثوقة</td><td><b>الأفضل</b></td></tr></tbody></table>
<h3>Community strings</h3><p>"باسورد" في v1/v2c: <code>public</code> (قراءة) و <code>private</code> (كتابة). <b>غيّرهم</b> دايماً! وقيّد مين يوصل بـ ACL.</p>
<h3>مستويات الأمان في v3</h3><ul><li><b>noAuthNoPriv:</b> مجرد اسم مستخدم.</li><li><b>authNoPriv:</b> مصادقة (MD5/SHA) بدون تشفير.</li><li><b>authPriv:</b> مصادقة + تشفير (AES). <b>الأفضل</b>.</li></ul>
<h3>الإعداد</h3><pre>R1(config)# snmp-server community Kz!ro RO 99
R1(config)# access-list 99 permit host 10.0.0.50
R1(config)# snmp-server host 10.0.0.50 version 2c Kz!ro
R1(config)# snmp-server enable traps
R1(config)# snmp-server location Cairo-DC
R1(config)# snmp-server contact it@suez.local

! SNMPv3
R1(config)# snmp-server group ADMINS v3 priv
R1(config)# snmp-server user karim ADMINS v3 auth sha AuthPass1 priv aes 128 PrivPass1</pre>
<h3>تحقق</h3><p><code>show snmp</code>، <code>show snmp community</code>، <code>show snmp user</code>.</p>
<h3>Polling مقابل Trap</h3><p>Polling: بيجيب القيم بانتظام (رسم بياني). Trap: إنذار فوري (لينك وقع). بنستخدم الاتنين.</p>
<div class="analogy">تشبيه: SNMP زي موظف المراقبة بيسأل كل جهاز "عامل إيه؟" (Polling)، والجهاز ممكن يصرخ لوحده لو فيه حريق (Trap).</div>`,`<h3>Components</h3><ul><li><b>NMS/manager:</b> the server that asks.</li><li><b>Agent:</b> software on the device (router/switch) that answers.</li><li><b>MIB</b> (management information base): an organized "dictionary" of the device's variables, each with an <b>OID</b> (e.g. the inbound byte counter of a port).</li></ul>
<h3>Operations</h3><ul><li><b>Get / GetNext / GetBulk:</b> read a value.</li><li><b>Set:</b> change a value (configuration).</li><li><b>Trap:</b> the device sends an alert on its own (unacknowledged). <b>Inform:</b> the same but acknowledged.</li></ul>
<p>Ports: <b>UDP 161</b> (queries) and <b>UDP 162</b> (traps).</p>
<h3>Versions</h3><table><thead><tr><th></th><th>v1</th><th>v2c</th><th>v3</th></tr></thead><tbody><tr><td>Security</td><td>Community in clear text</td><td>Community in clear text</td><td><b>Authentication + encryption</b></td></tr><tr><td>Features</td><td>Basic</td><td>GetBulk, 64-bit counters</td><td>Users and permissions</td></tr><tr><td>Advice</td><td>Avoid</td><td>Inside a trusted network</td><td><b>Best</b></td></tr></tbody></table>
<h3>Community strings</h3><p>The "password" in v1/v2c: <code>public</code> (read) and <code>private</code> (write). <b>Always change them</b>, and restrict access with an ACL.</p>
<h3>v3 security levels</h3><ul><li><b>noAuthNoPriv:</b> just a username.</li><li><b>authNoPriv:</b> authentication (MD5/SHA) without encryption.</li><li><b>authPriv:</b> authentication + encryption (AES). <b>Best</b>.</li></ul>
<h3>Configuration</h3><pre>R1(config)# snmp-server community Kz!ro RO 99
R1(config)# access-list 99 permit host 10.0.0.50
R1(config)# snmp-server host 10.0.0.50 version 2c Kz!ro
R1(config)# snmp-server enable traps
R1(config)# snmp-server location Cairo-DC
R1(config)# snmp-server contact it@suez.local

! SNMPv3
R1(config)# snmp-server group ADMINS v3 priv
R1(config)# snmp-server user karim ADMINS v3 auth sha AuthPass1 priv aes 128 PrivPass1</pre>
<h3>Verifying</h3><p><code>show snmp</code>, <code>show snmp community</code>, <code>show snmp user</code>.</p>
<h3>Polling vs trap</h3><p>Polling fetches values regularly (graphs). A trap is an immediate alarm (a link went down). We use both.</p>
<div class="analogy">Analogy: SNMP is a monitoring clerk asking each device "how are you?" (polling), while a device may also shout by itself if there is a fire (trap).</div>`),
   terms:[T('MIB / OID','قاموس المتغيرات','Variable dictionary'),T('Agent / Manager','الجهاز / السيرفر','Device / server'),T('Trap','تنبيه تلقائي','Automatic alert'),T('Community','باسورد v1/v2c','v1/v2c password'),T('authPriv','تشفير + مصادقة','Encrypt + authenticate')],
   mistakes:[B('ترك public/private.','Leaving public/private.'),B('استخدام v2c عبر شبكة مش موثوقة.','Using v2c across an untrusted network.')],
   cmds:[['snmp-server community Kz!ro RO 99','Community للقراءة + ACL','Read community + ACL'],['snmp-server enable traps','تفعيل الـ Traps','Enable traps'],['snmp-server host 10.0.0.50 version 2c Kz!ro','وجهة الـ Traps','Trap destination'],['show snmp','إحصائيات','Statistics']],
   scene:{type:'flow',cfg:{w:640,h:260,nodes:[{id:'nms',x:90,y:130,label:'NMS',sub:'Manager',icon:'🖥️',w:120},{id:'r',x:520,y:130,label:'Router',sub:'Agent + MIB',icon:'🧭',kind:'router',w:140}],links:[['nms','r']],
     steps:[{ar:'Polling: الـ NMS بيسأل عن عدّاد بايتات البورت (UDP 161).',en:'Polling: the NMS asks for a port byte counter (UDP 161).',act:[['fly','nms>r','pri','GET ifInOctets']]},{ar:'الـ Agent بيجيب القيمة من الـ MIB ويرد.',en:'The agent reads the MIB and replies.',act:[['mark','r','warn'],['fly','r>nms','ok','12 345 678']]},{ar:'لينك وقع: الراوتر بيبعت Trap من نفسه (UDP 162).',en:'A link fails: the router sends a trap by itself (UDP 162).',act:[['mark','r','bad'],['fly','r>nms','bad','TRAP linkDown']]},{ar:'الـ NMS بيعرض تنبيه للمسؤول.',en:'The NMS shows an alert to the admin.',act:[['note','nms',{ar:'⚠ Link down',en:'⚠ Link down'},'bad']]}]}},
   quiz:[Q(['بورت الـ Traps؟','The traps port?'],[['UDP 162','UDP 162'],['UDP 161','UDP 161'],['TCP 22','TCP 22'],['UDP 514','UDP 514']],0,['161 للاستعلام.','161 is for queries.']),Q(['أآمن إصدار؟','The most secure version?'],[['v3','v3'],['v1','v1'],['v2c','v2c'],['كلهم','All']],0,['authPriv.','authPriv.']),Q(['MIB هي؟','The MIB is?'],[['قاموس متغيرات الجهاز','The device variable dictionary'],['بروتوكول','A protocol'],['كابل','A cable'],['باسورد','A password']],0,['فيه OIDs.','It holds OIDs.'])]});

  out.syslog=les('syslog',['Syslog','Syslog'],['الأجهزة بتكتب أحداثها في Logs وبتبعتها لسيرفر مركزي بـ 8 مستويات خطورة.','Devices write events to logs and send them to a central server using eight severity levels.'],['Syslog','Severity levels'],{
   explain:B(`<h3>إيه هو؟</h3><p>الـ <b>Syslog</b> بيسجل أحداث الجهاز (لينك وقع، تسجيل دخول، تغيير config) ويبعتها لسيرفر مركزي على <b>UDP 514</b> (أو TCP 514/TLS 6514). مركزية الـ Logs ضرورية للتحقيق والامتثال ولأن الجهاز لو وقع بيضيع الـ log المحلي.</p>
<h3>مستويات الخطورة (0 الأخطر)</h3><table><thead><tr><th>الرقم</th><th>الاسم</th><th>المعنى</th></tr></thead><tbody><tr><td>0</td><td>Emergency</td><td>النظام مش شغال</td></tr><tr><td>1</td><td>Alert</td><td>لازم تدخل فوراً</td></tr><tr><td>2</td><td>Critical</td><td>حالة حرجة</td></tr><tr><td>3</td><td>Error</td><td>خطأ</td></tr><tr><td>4</td><td>Warning</td><td>تحذير</td></tr><tr><td>5</td><td>Notice</td><td>حدث عادي مهم (لينك up/down)</td></tr><tr><td>6</td><td>Informational</td><td>معلومات</td></tr><tr><td>7</td><td>Debugging</td><td>تتبّع (debug)</td></tr></tbody></table>
<p>حفظها: <b>E</b>very <b>A</b>wesome <b>C</b>isco <b>E</b>ngineer <b>W</b>ill <b>N</b>eed <b>I</b>ce-cream <b>D</b>aily. وعند ضبط مستوى = n بتشوف n وكل الأخطر (الأقل رقماً).</p>
<h3>شكل الرسالة</h3><pre>*Mar  1 00:05:12.123: %LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down</pre><p>التنسيق: <code>%FACILITY-SEVERITY-MNEMONIC: نص</code>. هنا Facility=LINK، Severity=3.</p>
<h3>وجهات الـ Log</h3><ul><li><b>Console</b> (افتراضي مستوى 7).</li><li><b>Monitor</b> (جلسات VTY: <code>terminal monitor</code>).</li><li><b>Buffer</b> (ذاكرة الجهاز: <code>show logging</code>).</li><li><b>Syslog server</b> خارجي.</li></ul>
<h3>الإعداد</h3><pre>R1(config)# service timestamps log datetime msec
R1(config)# logging host 10.0.0.60
R1(config)# logging trap informational
R1(config)# logging buffered 16384 informational
R1(config)# logging source-interface loopback 0
R1(config)# logging console warnings</pre><ul><li><code>logging trap</code> = أقصى مستوى يتبعت للسيرفر.</li><li><b>Timestamps</b> مهمة، ومعاها <b>NTP</b> (الدرس الجاي) عشان الوقت يتطابق.</li></ul>
<h3>تحقق</h3><p><code>show logging</code> بيعرض الإعدادات والـ buffer.</p>
<h3>أدوات الجمع</h3><p>rsyslog، Graylog، ELK، Splunk، Kiwi Syslog، وأي NMS.</p>
<div class="analogy">تشبيه: الـ Syslog كاميرا مراقبة بتسجّل كل حدث وبتبعت التسجيل لغرفة تحكم مركزية.</div>`,`<h3>What is it?</h3><p><b>Syslog</b> records device events (link down, logins, config changes) and sends them to a central server on <b>UDP 514</b> (or TCP 514/TLS 6514). Central logs matter for investigations and compliance, and because a failed device loses its local logs.</p>
<h3>Severity levels (0 is the worst)</h3><table><thead><tr><th>No.</th><th>Name</th><th>Meaning</th></tr></thead><tbody><tr><td>0</td><td>Emergency</td><td>System unusable</td></tr><tr><td>1</td><td>Alert</td><td>Act immediately</td></tr><tr><td>2</td><td>Critical</td><td>Critical condition</td></tr><tr><td>3</td><td>Error</td><td>Error</td></tr><tr><td>4</td><td>Warning</td><td>Warning</td></tr><tr><td>5</td><td>Notice</td><td>Normal but significant (link up/down)</td></tr><tr><td>6</td><td>Informational</td><td>Information</td></tr><tr><td>7</td><td>Debugging</td><td>Trace (debug)</td></tr></tbody></table>
<p>Mnemonic: <b>E</b>very <b>A</b>wesome <b>C</b>isco <b>E</b>ngineer <b>W</b>ill <b>N</b>eed <b>I</b>ce-cream <b>D</b>aily. Setting a level of n shows n and everything more severe (lower numbers).</p>
<h3>Message format</h3><pre>*Mar  1 00:05:12.123: %LINK-3-UPDOWN: Interface GigabitEthernet0/1, changed state to down</pre><p>Format: <code>%FACILITY-SEVERITY-MNEMONIC: text</code>. Here facility=LINK, severity=3.</p>
<h3>Log destinations</h3><ul><li><b>Console</b> (default level 7).</li><li><b>Monitor</b> (VTY sessions: <code>terminal monitor</code>).</li><li><b>Buffer</b> (device memory: <code>show logging</code>).</li><li>An external <b>syslog server</b>.</li></ul>
<h3>Configuration</h3><pre>R1(config)# service timestamps log datetime msec
R1(config)# logging host 10.0.0.60
R1(config)# logging trap informational
R1(config)# logging buffered 16384 informational
R1(config)# logging source-interface loopback 0
R1(config)# logging console warnings</pre><ul><li><code>logging trap</code> = the highest level sent to the server.</li><li><b>Timestamps</b> matter, together with <b>NTP</b> (next lesson) so times line up.</li></ul>
<h3>Verifying</h3><p><code>show logging</code> displays settings and the buffer.</p>
<h3>Collectors</h3><p>rsyslog, Graylog, ELK, Splunk, Kiwi Syslog, and any NMS.</p>
<div class="analogy">Analogy: syslog is a CCTV camera recording every event and sending the footage to a central control room.</div>`),
   terms:[T('Syslog','تسجيل مركزي للأحداث','Central event logging'),T('Severity','0–7','0–7'),T('logging host','سيرفر الـ Log','The log server'),T('%LINK-3-UPDOWN','شكل الرسالة','Message format'),T('Timestamp','وقت الحدث','Event time')],
   mistakes:[B('ضبط logging trap على 7 فتغرق السيرفر.','Setting logging trap to 7 and flooding the server.'),B('Logs بدون NTP فالأوقات مش متطابقة.','Logs without NTP so times do not match.')],
   cmds:[['logging host 10.0.0.60','سيرفر Syslog','Syslog server'],['logging trap informational','أقصى مستوى للسيرفر','Max level to the server'],['service timestamps log datetime msec','وقت دقيق','Precise timestamps'],['show logging','عرض الـ Logs','Show logs'],['terminal monitor','عرض الـ Logs في SSH','Show logs over SSH']],
   quiz:[Q(['أخطر مستوى؟','The most severe level?'],[['0 Emergency','0 Emergency'],['7 Debugging','7 Debugging'],['3 Error','3 Error'],['5 Notice','5 Notice']],0,['الأقل رقم.','Lowest number.']),Q(['بورت Syslog؟','Syslog port?'],[['UDP 514','UDP 514'],['UDP 161','UDP 161'],['TCP 22','TCP 22'],['UDP 123','UDP 123']],0,['514.','514.']),Q(['logging trap warnings يبعت؟','What does logging trap warnings send?'],[['0 لـ 4','Levels 0 to 4'],['4 فقط','Level 4 only'],['5 لـ 7','Levels 5 to 7'],['كله','Everything']],0,['4 والأخطر.','4 and more severe.'])]});

  out.ntp=les('ntp',['NTP: مزامنة الوقت','NTP: time synchronization'],['كل الأجهزة لازم تتفق على نفس الوقت، وإلا الـ Logs والشهادات والتحقيقات تبوظ.','All devices must agree on the time, or logs, certificates and investigations break.'],['NTP','Stratum'],{
   explain:B(`<h3>ليه الوقت مهم؟</h3><ul><li><b>Logs:</b> مقارنة أحداث من أجهزة مختلفة لازم تكون بنفس الوقت.</li><li><b>الأمان:</b> الشهادات (TLS) و Kerberos (فرق أكتر من 5 دقايق = فشل دخول) و VPN.</li><li><b>التحقيق والامتثال.</b></li></ul>
<h3>NTP</h3><p><b>Network Time Protocol</b> على <b>UDP 123</b>. بيزامن الأجهزة مع مصدر وقت دقيق بدقة milliseconds.</p>
<h3>Stratum (الطبقات)</h3><ul><li><b>Stratum 0:</b> ساعة ذرية/GPS (مش على الشبكة).</li><li><b>Stratum 1:</b> سيرفر متصل مباشرة بـ Stratum 0.</li><li><b>Stratum 2:</b> بيزامن من Stratum 1، وهكذا.</li><li>أقصى 15. الرقم الأقل = أدق وأقرب للمصدر. <b>16 = غير متزامن</b>.</li></ul>
<h3>الأدوار</h3><ul><li><b>Client:</b> بياخد الوقت من سيرفر (<code>ntp server</code>).</li><li><b>Server:</b> بيدّي الوقت.</li><li><b>Peer (Symmetric):</b> جهازين بيتبادلوا.</li><li><b>Master:</b> الراوتر نفسه مصدر الوقت (<code>ntp master 3</code>) في الـ Lab أو لو مفيش مصدر خارجي.</li></ul>
<h3>الإعداد</h3><pre>R1(config)# clock timezone EET 2
R1(config)# ntp server 10.0.0.1
R1(config)# ntp server pool.ntp.org
R1(config)# ntp authenticate
R1(config)# ntp authentication-key 1 md5 NtpKey
R1(config)# ntp trusted-key 1
R1(config)# service timestamps log datetime msec</pre><p>على السيرفر المحلي: <code>ntp master 3</code>. الـ Authentication بيمنع مصدر وقت مزيف.</p>
<h3>تحقق</h3><pre>R1# show ntp status
Clock is synchronized, stratum 3, reference is 10.0.0.1
R1# show ntp associations
R1# show clock detail</pre><p>الـ "*" في associations معناها المصدر المختار. الـ Sync بياخد دقايق.</p>
<h3>ملاحظات</h3><ul><li>الراوتر عنده ساعة داخلية (Software clock) بتضيع لو أعيد التشغيل: <code>calendar</code> (Hardware) و <code>clock set</code> يدوي.</li><li>Windows Domain: الـ Domain Controller هو مصدر الوقت للأجهزة.</li><li>الأفضل مصدرين أو أكتر (Redundancy).</li></ul>
<div class="analogy">تشبيه: NTP زي ما كل الموظفين يظبطوا ساعاتهم على ساعة المؤسسة الرسمية عشان الاجتماعات تبدأ مع بعض.</div>`,`<h3>Why does time matter?</h3><ul><li><b>Logs:</b> comparing events from different devices needs a common clock.</li><li><b>Security:</b> certificates (TLS), Kerberos (more than 5 minutes of drift = login failures) and VPNs.</li><li><b>Investigations and compliance.</b></li></ul>
<h3>NTP</h3><p><b>Network Time Protocol</b> on <b>UDP 123</b>. It syncs devices to an accurate time source to within milliseconds.</p>
<h3>Stratum (tiers)</h3><ul><li><b>Stratum 0:</b> an atomic/GPS clock (not on the network).</li><li><b>Stratum 1:</b> a server directly attached to stratum 0.</li><li><b>Stratum 2:</b> syncs from stratum 1, and so on.</li><li>Maximum 15. A lower number = more accurate and closer to the source. <b>16 = unsynchronized</b>.</li></ul>
<h3>Roles</h3><ul><li><b>Client:</b> takes time from a server (<code>ntp server</code>).</li><li><b>Server:</b> provides time.</li><li><b>Peer (symmetric):</b> two devices exchanging.</li><li><b>Master:</b> the router itself is the time source (<code>ntp master 3</code>) in a lab or with no external source.</li></ul>
<h3>Configuration</h3><pre>R1(config)# clock timezone EET 2
R1(config)# ntp server 10.0.0.1
R1(config)# ntp server pool.ntp.org
R1(config)# ntp authenticate
R1(config)# ntp authentication-key 1 md5 NtpKey
R1(config)# ntp trusted-key 1
R1(config)# service timestamps log datetime msec</pre><p>On the local server: <code>ntp master 3</code>. Authentication prevents a fake time source.</p>
<h3>Verifying</h3><pre>R1# show ntp status
Clock is synchronized, stratum 3, reference is 10.0.0.1
R1# show ntp associations
R1# show clock detail</pre><p>The "*" in associations marks the selected source. Syncing takes minutes.</p>
<h3>Notes</h3><ul><li>A router has an internal software clock that is lost on reboot: <code>calendar</code> (hardware clock) and a manual <code>clock set</code>.</li><li>Windows domain: the domain controller is the time source for machines.</li><li>Use two or more sources (redundancy).</li></ul>
<div class="analogy">Analogy: NTP is every employee setting their watch to the company's official clock so meetings start together.</div>`),
   terms:[T('NTP','UDP 123','UDP 123'),T('Stratum','بعد عن المصدر','Distance from the source'),T('ntp master','الراوتر مصدر الوقت','Router as time source'),T('Peer','تبادل متماثل','Symmetric exchange'),T('Drift','انحراف الساعة','Clock drift')],
   mistakes:[B('نسيان timezone.','Forgetting the timezone.'),B('اعتبار Stratum 16 متزامن.','Treating stratum 16 as synced.')],
   cmds:[['ntp server 10.0.0.1','سيرفر الوقت','Time server'],['ntp master 3','الراوتر مصدر وقت','Router is a source'],['clock timezone EET 2','المنطقة الزمنية','Timezone'],['show ntp status','حالة المزامنة','Sync status'],['show ntp associations','المصادر','Sources']],
   quiz:[Q(['NTP على أنهي بورت؟','NTP port?'],[['UDP 123','UDP 123'],['UDP 161','UDP 161'],['UDP 514','UDP 514'],['TCP 123','TCP 123']],0,['123.','123.']),Q(['Stratum أقل يعني؟','A lower stratum means?'],[['أدق وأقرب للمصدر','More accurate, closer to the source'],['أبعد','Further away'],['أبطأ','Slower'],['غير متزامن','Unsynchronized']],0,['0 = ساعة مرجعية.','0 = a reference clock.']),Q(['ليه NTP مهم للـ Logs؟','Why does NTP matter for logs?'],[['توحيد وقت الأحداث','Aligns event times'],['يشفّرها','Encrypts them'],['يضغطها','Compresses them'],['مش مهم','It does not']],0,['تحقيق دقيق.','Accurate investigations.'])]});

  out.docs=les('docs',['التوثيق (Documentation)','Documentation'],['شبكة من غير توثيق = لغز. التوثيق بيوفّر ساعات وقت الأعطال.','A network without documentation is a puzzle. Documentation saves hours during outages.'],['Documentation','Topology diagrams','Config backup'],{
   explain:B(`<h3>ليه التوثيق؟</h3><p>لما شبكة تقع الساعة 3 الفجر ومفيش مين فاكر فين الكابل رايح، التوثيق بيفرّق بين 10 دقايق و 3 ساعات. وكمان بيسهّل تسليم الشغل لزميل، والتدقيق (Audit)، والتخطيط للتوسع.</p>
<h3>إيه اللي يتوثّق؟</h3><ul><li><b>Topology diagrams:</b> <b>Physical</b> (الأجهزة والكابلات والأماكن) و <b>Logical</b> (VLANs، IP subnets، البروتوكولات، الـ Routing).</li><li><b>Inventory:</b> الأجهزة (موديل، Serial، IOS version، موقع، ضمان).</li><li><b>IP addressing plan:</b> الـ Subnets، الـ VLANs، الـ Gateways، نطاقات DHCP، العناوين الثابتة.</li><li><b>Cabling / Patch panel map:</b> أنهي بورت في السويتش = أنهي نقطة في الحيطة.</li><li><b>Configuration backups:</b> نسخة من الـ running-config لكل جهاز.</li><li><b>Credentials:</b> في Vault/Password manager (مش في Excel).</li><li><b>Procedures / Runbooks:</b> خطوات التعامل مع المشاكل المتكررة.</li><li><b>Change log:</b> إيه اتغيّر ومين غيّره وإمتى وليه.</li><li><b>Baseline performance.</b></li></ul>
<h3>أدوات</h3><p>رسم: <b>draw.io (diagrams.net)</b>، Visio، Lucidchart. توثيق: Confluence/Wiki، Notion. IPAM/DCIM: <b>NetBox</b>، phpIPAM. Config backup: <b>Oxidized</b>, RANCID, أو أوامر يدوية. تذاكر: GLPI/ServiceNow.</p>
<h3>نسخ الـ Config</h3><pre>R1# copy running-config startup-config      (حفظ محلي)
R1# copy running-config tftp:               (نسخ لسيرفر)
R1# copy running-config flash:backup.cfg</pre><p>ولو الجهاز اتبدّل بتعمل <code>copy tftp: running-config</code>. الأفضل <b>SCP/SFTP</b> بدل TFTP لأمانه.</p>
<h3>الـ Naming conventions</h3><p>أسماء موحّدة: <code>CAI-DC-SW01</code> (المدينة-المكان-النوع-رقم). Description على كل Interface. نفس الاتفاق في أسماء الـ VLANs.</p>
<h3>مبادئ</h3><ul><li><b>حدّثه فور أي تغيير</b> (وإلا هيبقى مضلل).</li><li>بسيط وواضح ومتاح لأي حد مصرّح.</li><li>نسخة محمية ومنسوخة بعيداً.</li><li>Change management: خطة + موافقة + Rollback.</li></ul>
<h3>CDP/LLDP كأداة توثيق</h3><p><code>show cdp neighbors detail</code> بيكتشف الجيران وعناوينهم، مفيد لرسم Topology لشبكة ماتوثقتش.</p>
<div class="analogy">تشبيه: التوثيق خريطة المبنى: لما الكهرباء تقطع في الضلمة، الخريطة اللي في جيبك هي اللي بتوصّلك.</div>`,`<h3>Why document?</h3><p>When a network fails at 3 a.m. and nobody remembers where a cable goes, documentation is the difference between 10 minutes and 3 hours. It also helps handovers, audits and growth planning.</p>
<h3>What to document</h3><ul><li><b>Topology diagrams:</b> <b>physical</b> (devices, cables, locations) and <b>logical</b> (VLANs, IP subnets, protocols, routing).</li><li><b>Inventory:</b> devices (model, serial, IOS version, location, warranty).</li><li><b>IP addressing plan:</b> subnets, VLANs, gateways, DHCP ranges, static addresses.</li><li><b>Cabling / patch panel map:</b> which switch port = which wall outlet.</li><li><b>Configuration backups:</b> a copy of every device's running-config.</li><li><b>Credentials:</b> in a vault/password manager (not Excel).</li><li><b>Procedures / runbooks:</b> steps for recurring problems.</li><li><b>Change log:</b> what changed, who, when and why.</li><li><b>Performance baseline.</b></li></ul>
<h3>Tools</h3><p>Diagrams: <b>draw.io (diagrams.net)</b>, Visio, Lucidchart. Docs: Confluence/wiki, Notion. IPAM/DCIM: <b>NetBox</b>, phpIPAM. Config backup: <b>Oxidized</b>, RANCID, or manual commands. Tickets: GLPI/ServiceNow.</p>
<h3>Config backups</h3><pre>R1# copy running-config startup-config      (save locally)
R1# copy running-config tftp:               (copy to a server)
R1# copy running-config flash:backup.cfg</pre><p>When a device is replaced you do <code>copy tftp: running-config</code>. Prefer <b>SCP/SFTP</b> over TFTP for security.</p>
<h3>Naming conventions</h3><p>Uniform names: <code>CAI-DC-SW01</code> (city-site-type-number). A description on every interface. The same convention for VLAN names.</p>
<h3>Principles</h3><ul><li><b>Update immediately after any change</b> (or it misleads).</li><li>Simple, clear, available to anyone authorized.</li><li>Protected and copied off-site.</li><li>Change management: a plan + approval + rollback.</li></ul>
<h3>CDP/LLDP as a documentation aid</h3><p><code>show cdp neighbors detail</code> discovers neighbours and their addresses, useful for mapping an undocumented network.</p>
<div class="analogy">Analogy: documentation is the building map: when the power fails in the dark, the map in your pocket is what gets you out.</div>`),
   terms:[T('Topology','رسم الشبكة','Network diagram'),T('IPAM','إدارة العناوين','IP address management'),T('Runbook','خطوات حل المشاكل','Fix procedures'),T('Change log','سجل التغييرات','Record of changes'),T('NetBox','أداة توثيق','A documentation tool')],
   mistakes:[B('توثيق ما بيتحدّثش.','Documentation that is never updated.'),B('تخزين الباسوردات في ملف مفتوح.','Storing passwords in an open file.')],
   cmds:[['show cdp neighbors detail','اكتشاف الجيران','Discover neighbours'],['copy running-config tftp:','نسخة احتياطية','Backup the config'],['show version','الموديل والـ IOS والـ Serial','Model, IOS and serial']],
   quiz:[Q(['أنهي Diagram بيوري الـ VLANs والـ IPs؟','Which diagram shows VLANs and IPs?'],[['Logical','Logical'],['Physical','Physical'],['Rack','Rack'],['Electrical','Electrical']],0,['الفرق عن الفيزيائي.','Versus physical.']),Q(['إيه الأهم بعد أي تغيير؟','What matters most after any change?'],[['تحديث التوثيق','Update the documentation'],['إعادة تشغيل','Reboot'],['مسح الـ logs','Clear logs'],['ولا حاجة','Nothing']],0,['وإلا هيضلل.','Or it misleads.']),Q(['أفضل مكان للباسوردات؟','Best place for passwords?'],[['Vault / مدير باسوردات','A vault / password manager'],['Excel','Excel'],['ورقة على الشاشة','A note on the screen'],['Email','Email']],0,['مشفّر.','Encrypted.'])]});

  Object.keys(out).forEach(function(k){L.lessons['ccna--'+k]=out[k]});
})();
