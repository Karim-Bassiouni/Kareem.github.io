/* CCNA master index: 26 chapters in the order of the user's curriculum. Unwritten sub-sections show as pending. */
(function(){var L=KT.learn,B=L.B;
  var ch=[
  ['Fundamentals','أساسيات الشبكات',[['Intro to Networking','مقدمة','intro'],['Network Types','أنواع الشبكات','ntypes'],['Topologies','الـ Topologies','topo'],['Network Devices','أجهزة الشبكة',['devices2','devices']],['Network Performance','أداء الشبكة','perf'],['Network Communication','أنماط الاتصال','comm']]],
  ['OSI & TCP/IP','نموذجا OSI و TCP/IP',[['OSI Model','نموذج OSI','osi'],['OSI Concepts (PDU, encapsulation)','مفاهيم OSI والتغليف','layers'],['TCP/IP Model','نموذج TCP/IP','tcpip'],['Data Transmission','انتقال البيانات','tx']]],
  ['Cabling & Media','الكابلات والوسائط',[['Copper Cables','كابلات النحاس','copper'],['Ethernet Wiring','توصيلات الإيثرنت','wiring'],['Fiber Optics','الفايبر','fiber'],['Ethernet Standards','معايير الإيثرنت','eth']]],
  ['IPv4 & Subnetting','IPv4 والـ Subnetting',[['IPv4 Fundamentals','أساسيات IPv4','ipv4'],['IPv4 Classes',' الـ Classes','classes'],['IPv4 Address Types','أنواع العناوين','iptypes'],['Private Ranges','النطاقات الخاصة','private'],['Subnetting Fundamentals','أساسيات Subnetting','subnet'],['Advanced Subnetting (VLSM, CIDR, summarization)','Subnetting متقدم','vlsm'],['IPv4 Troubleshooting','تشخيص IPv4','iptrouble']]],
  ['IPv6','IPv6',[['IPv6 Fundamentals','أساسيات IPv6','ipv6'],['IPv6 Address Types','أنواع العناوين','v6types'],['IPv6 Configuration (SLAAC, DHCPv6, EUI-64, DAD)','إعداد IPv6','v6conf'],['IPv6 Protocols (ICMPv6, NDP)','بروتوكولات IPv6','v6proto']]],
  ['Switching','السويتشنج',[['Switching Basics','أساسيات السويتش','swbasics'],['MAC Address','عنوان MAC','mac'],['Switching Methods','طرق التحويل','swmethods'],['Switch Interfaces','واجهات السويتش','swint']]],
  ['VLANs & Trunking','VLAN والـ Trunking',[['VLAN Fundamentals','أساسيات VLAN','vlan'],['VLAN Configuration','إعداد VLAN',{see:'vlan'}],['Trunking (802.1Q, DTP)','الـ Trunk','trunk'],['Inter-VLAN Routing','التوجيه بين VLANs','intervlan']]],
  ['Spanning Tree (STP)','بروتوكول STP',[['STP Fundamentals','أساسيات STP','stp'],['STP Operation','عمل STP',{see:'stp'}],['STP Versions','إصدارات STP','stpver'],['STP Configuration (PortFast, BPDU Guard...)','إعداد STP',{see:'stp'}]]],
  ['EtherChannel','EtherChannel',[['Fundamentals','الأساسيات','etherchannel'],['Protocols (LACP, PAgP)','البروتوكولات',{see:'etherchannel'}],['Configuration','الإعداد',{see:'etherchannel'}]]],
  ['Routing Fundamentals','أساسيات التوجيه',[['Intro to Routing','مقدمة','routing'],['Routing Types','أنواع التوجيه',{see:'routing'}],['Routing Table','جدول التوجيه',{see:'routing'}],['Static Routing','التوجيه الثابت','static']]],
  ['Dynamic Routing','التوجيه الديناميكي',[['Dynamic Routing Fundamentals','الأساسيات','dynfund'],['Routing Protocol Types','أنواع البروتوكولات','dyntypes'],['RIP (extension)','RIP (إضافي)','rip'],['OSPF','OSPF','ospf'],['EIGRP (extension)','EIGRP (إضافي)','eigrp'],['BGP (extension)','BGP (إضافي)','bgp']]],
  ['DHCP & DNS','DHCP و DNS',[['DHCP','DHCP','dhcp'],['DNS','DNS','dns']]],
  ['Network Services & Protocols','خدمات وبروتوكولات الشبكة',[['Protocols Overview','نظرة عامة','protoview'],['TCP & UDP','TCP و UDP','tcpudp'],['Port Numbers','أرقام البورتات','ports'],['ARP','ARP','arp'],['ICMP','ICMP','icmp']]],
  ['NAT & PAT','NAT و PAT',[['NAT / PAT','NAT / PAT','nat']]],
  ['ACL','قوائم التحكم',[['ACL (fundamentals, standard, extended, operations)','ACL','acl']]],
  ['Wireless','اللاسلكي',[['Fundamentals','الأساسيات','wfund'],['802.11 Standards','معايير 802.11','wstd'],['Frequencies','الترددات','wfreq'],['Wireless Security','أمان Wi-Fi','wsec'],['Wireless Configuration','الإعداد','wconf'],['Architectures (CAPWAP, WLC)','المعماريات','warch']]],
  ['WAN','الشبكات الواسعة',[['WAN Fundamentals','الأساسيات','wanfund'],['WAN Technologies','التقنيات','wantech'],['WAN Protocols (PPP, PAP/CHAP, PPPoE)','البروتوكولات','wanproto'],['VPN','VPN','vpn'],['SD-WAN','SD-WAN','sdwan']]],
  ['Security Fundamentals','أساسيات الأمان',[['Concepts','المفاهيم','secconc'],['Threats','التهديدات','secthreat'],['Security Technologies','تقنيات الأمان','sectech'],['Cisco Switch Security','أمان السويتش','secure'],['Device Hardening','تقوية الأجهزة','harden']]],
  ['QoS','QoS',[['QoS','QoS','qos']]],
  ['Management & Monitoring','الإدارة والمراقبة',[['Monitoring','المراقبة','monitor'],['SNMP','SNMP','snmp'],['Syslog','Syslog','syslog'],['NTP','NTP','ntp'],['Documentation','التوثيق','docs']]],
  ['Cisco IOS & Configuration','Cisco IOS والإعداد',[['Cisco IOS & Device Configuration','IOS وإعداد الأجهزة','ios']]],
  ['Automation & Programmability','الأتمتة والبرمجة',[['Automation & Programmability','الأتمتة','auto']]],
  ['Troubleshooting','التشخيص',[['Troubleshooting','التشخيص','tshoot']]],
  ['Labs & Projects','المعامل والمشاريع',[['Labs & Projects','المعامل','labs']]],
  ['Simulation Tools','أدوات المحاكاة',[['Packet Tracer, CML, GNS3, Wireshark','الأدوات','tools']]],
  ['CCNA Exam Prep','التحضير للامتحان',[['Exam Prep','تحضير الامتحان','exam']]]];
  var t=L.tracks.filter(function(x){return x.id==='ccna'})[0];
  t.units=ch.map(function(c,i){var items=[],lessons=[];
    c[2].forEach(function(s){var v=s[2],it={t:B(s[1],s[0])};
      if(v&&v.see)it.see=v.see;else if(v){it.ids=[].concat(v).filter(function(id){return L.lessons['ccna--'+id]});if(!it.ids.length)it.ids=null;else it.ids.forEach(function(id){lessons.push(L.lessons['ccna--'+id])})}
      items.push(it)});
    return{id:'c'+(i+1),no:i+1,name:B(c[1],c[0]),items:items,lessons:lessons}});
  L.addTrack(t);
})();
