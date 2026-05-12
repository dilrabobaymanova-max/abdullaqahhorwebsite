// ===== WORKS DATA =====
const worksData = [
  {id:1,title:"Anor",type:"hikoya",year:"1933",desc:"Bir dehqon oilasining anor bog'i orqali ko'rsatilgan hayoti va qadriyatlari haqida.",text:"Bu hikoyada Abdulla Qahhor o'zbek qishlog'idagi oddiy oilaning hayotini tasvirlaydi. Anor — bu nafaqat meva, balki oila, mehr va vatanga bo'lgan muhabbat ramzi. Hikoyada bosh qahramon o'z bog'ini parvarish qilish orqali hayot falsafasini anglaydi. Har bir anor donasi — bu avlodlar orasidagi bog'liqlik, an'analar va kelajakka bo'lgan umidni ifodalaydi."},
  {id:2,title:"Bemor",type:"hikoya",year:"1934",desc:"Kasalxonada yotgan bemorning ichki dunyosi va hayotiy mushohadalari.",text:"Kasalxonada yotgan bemor o'z hayotini qayta ko'z oldiga keltiradi. U o'tmishda qilgan xatolarini, sevgan odamlarini va boy bergan imkoniyatlarini eslab, chuqur mushohada qiladi. Qahhor bu hikoyada inson ruhiyatining nozik qirralarini mohirona ochib beradi."},
  {id:3,title:"O'g'ri",type:"hikoya",year:"1955",desc:"O'g'rilik qilgan kishining vijdon azoblari va tavba yo'li.",text:"Bu hikoyada Qahhor jinoyat va jazo mavzusini o'zbek turmushi kontekstida yoritadi. Bosh qahramon o'g'rilik qilib, keyin vijdon azobiga duchor bo'ladi. Hikoya insonning ichki kurashi, jamiyat ta'siri va tavba yo'lini tasvirlaydi."},
  {id:4,title:"Og'riq tishlar",type:"hikoya",year:"1936",desc:"Tish og'rig'i bahonasida jamiyatdagi illatlarga ishora qilinadi.",text:"Qahhor o'ziga xos yumor va kinoya bilan jamiyatdagi muammolarni tish og'rig'i orqali ko'rsatadi. Bosh qahramon tish og'rig'idan qutulish uchun turli yo'llar izlaydi, lekin asl muammo tishda emas — jamiyatning o'zida."},
  {id:5,title:"Turistlar",type:"hikoya",year:"1937",desc:"Sayyohlar va mahalliy aholi o'rtasidagi madaniy farqlar.",text:"Turistlar qishloqqa kelganida mahalliy aholi bilan bo'lgan qiziqarli voqealar tasvirlanadi. Qahhor bu hikoyada Sharq va G'arb madaniyatlari o'rtasidagi farqlarni yumor bilan ko'rsatadi."},
  {id:6,title:"Xat",type:"hikoya",year:"1935",desc:"Bir oddiy xat orqali ochilgan buyuk sevgi va sog'inch.",text:"Juda oddiy xat — lekin unda butun bir hayot, sog'inch va umid mujassamlashgan. Bu hikoyada Qahhor kam so'z bilan katta ma'no ifodalash san'atini namoyish etadi."},
  {id:7,title:"Maftunkor ko'zlar",type:"hikoya",year:"1936",desc:"Go'zallik va uning inson taqdirga ta'siri haqida.",text:"Bu hikoyada go'zallik tushunchasi turli tomonlaridan yoritiladi. Maftunkor ko'zlar — bu nafaqat tashqi chiroyli, balki ichki go'zallik va insoniylik ramzi."},
  {id:8,title:"Soxta",type:"hikoya",year:"1938",desc:"Yolg'on va haqiqat o'rtasidagi kurash, soxtachilik oqibatlari.",text:"Qahhor soxtachilik mavzusida chuqur hikoya yaratgan. Bosh qahramon o'zini boshqacha ko'rsatishga harakat qiladi, lekin oxir-oqibat haqiqat yuzaga chiqadi."},
  {id:9,title:"Ko'chalar",type:"hikoya",year:"1940",desc:"Shahar ko'chalarida kechgan turli hayotiy voqealar.",text:"Toshkent ko'chalarida turli taqdirli odamlar uchraydi. Har bir ko'cha — bu alohida dunyo, alohida hayot hikoyasi. Qahhor shahar hayotining rang-barang manzarasini chizadi."},
  {id:10,title:"Asaka",type:"hikoya",year:"1942",desc:"Urush davridagi o'zbek qishlog'i hayoti.",text:"Ikkinchi jahon urushi davrida Asaka qishlog'idagi hayot tasvirlangan. Qahhor urush yillarida xalqning chidami, jasorati va vatanparvarligini ko'rsatadi."},
  {id:11,title:"Sarob",type:"roman",year:"1937",desc:"Inqilobdan keyingi o'zbek jamiyatidagi o'zgarishlar va kishilar taqdiri.",text:"'Sarob' — Abdulla Qahhorning eng yirik asari. Romanda inqilobdan keyingi davrda o'zbek jamiyatidagi tub o'zgarishlar, eski va yangi dunyoning to'qnashuvi tasvirlangan. Bosh qahramonlar yangi hayot qurishda turli qiyinchiliklarga duch keladilar."},
  {id:12,title:"Sinchalak",type:"roman",year:"1952",desc:"Yosh qiz Sinchalak hayoti orqali ko'rsatilgan o'zbek ayolining taqdiri.",text:"'Sinchalak' — o'zbek adabiyotining durdonalaridan biri. Qissada yosh qiz Sinchalakning hayot yo'li, uning orzulari, kurashlari va g'alabalari tasvirlangan. Bu asar o'zbek ayolining erkinlik yo'lidagi kurashini aks ettiradi."},
  {id:13,title:"Qo'shchinor chiroqlari",type:"roman",year:"1951",desc:"Qishloq hayotidagi yangilanish va odamlar taqdiri.",text:"Bu qissada qishloqdagi ijtimoiy o'zgarishlar, odamlarning yangi hayotga moslashishi tasvirlangan. Qo'shchinor qishlog'i — bu butun O'zbekiston qishloqlarining timsoli."},
  {id:14,title:"Shoh va darvish",type:"pyesa",year:"1940",desc:"Hokimiyat va oddiy xalq o'rtasidagi munosabatlar haqida dramaturik asar.",text:"Bu pyesada Qahhor hokimiyat, adolat va xalq manfaatlari mavzularini dramatik shaklda yoritadi. Shoh — hokimiyat ramzi, darvish esa xalq ovozi."},
  {id:15,title:"Tabib",type:"pyesa",year:"1944",desc:"Xalq tabibining hayoti va jamoat uchun xizmati.",text:"'Tabib' pyesasida Qahhor tibbiyot va insonparvarlik mavzularini ko'taradi. Bosh qahramon — xalq tabibi o'z bilimi va tajribasi bilan odamlarga yordam beradi."},
  {id:16,title:"Shohi so'zana",type:"pyesa",year:"1951",desc:"O'zbek ayollarining hunar va san'atdagi mahorati.",text:"Bu pyesada o'zbek ayollarining kashtachilik san'ati orqali ularning iste'dodi, sabr-toqati va go'zalligi tasvirlangan."}
];

// ===== TESTS DATA =====
const testsData = [
  {id:"bio",title:"Tarjimai hol",icon:"📋",desc:"Abdulla Qahhor hayoti haqida",count:10,time:"5 daqiqa",
   questions:[
    {q:"Abdulla Qahhor qaysi yilda tug'ilgan?",opts:["1905","1907","1910","1903"],ans:1},
    {q:"Abdulla Qahhor qayerda tug'ilgan?",opts:["Toshkent","Samarqand","Qo'qon","Buxoro"],ans:2},
    {q:"Qahhor qaysi unvonga sazovor bo'lgan?",opts:["Xalq shoiri","Xalq yozuvchisi","Xalq artisti","Xalq qahramoni"],ans:1},
    {q:"Abdulla Qahhor qaysi yilda vafot etgan?",opts:["1965","1968","1970","1972"],ans:1},
    {q:"Qahhorning to'liq ismi nima?",opts:["Abdulla Qahhorov","Abdulla Oripov","Abdulla Avloniy","Abdulla Qodiriy"],ans:0},
    {q:"Qahhor qaysi sohada ham faoliyat yuritgan?",opts:["Musiqachi","Rassom","Tarjimon","Haykaltarosh"],ans:2},
    {q:"Qahhor ijodiy faoliyatni qaysi yilda boshlagan?",opts:["1920","1924","1930","1935"],ans:1},
    {q:"Qahhor Xalq yozuvchisi unvonini qaysi yilda olgan?",opts:["1960","1965","1967","1968"],ans:2},
    {q:"Qahhor qaysi shahrda vafot etgan?",opts:["Qo'qon","Samarqand","Toshkent","Farg'ona"],ans:2},
    {q:"Qahhor qaysi oilada tug'ilgan?",opts:["Dehqon","Hunarmand","Savdogar","Amaldor"],ans:1}
  ]},
  {id:"works",title:"Asarlar bo'yicha",icon:"📚",desc:"Asarlar va qahramonlar haqida",count:10,time:"5 daqiqa",
   questions:[
    {q:"'Sarob' romani qaysi yilda yozilgan?",opts:["1935","1937","1940","1945"],ans:1},
    {q:"'Sinchalak' asarining janri nima?",opts:["Roman","Hikoya","Qissa","Pyesa"],ans:2},
    {q:"Quyidagilardan qaysi biri Qahhorning pyesasi?",opts:["Anor","Sarob","Shoh va darvish","Sinchalak"],ans:2},
    {q:"'Anor' hikoyasi qaysi yilda yozilgan?",opts:["1930","1933","1936","1940"],ans:1},
    {q:"Quyidagilardan qaysi biri Qahhorning romani?",opts:["Bemor","Sarob","Xat","Tabib"],ans:1},
    {q:"'Og'riq tishlar' qanday asar?",opts:["Roman","Pyesa","Hikoya","Qissa"],ans:2},
    {q:"'Tabib' asarining janri nima?",opts:["Hikoya","Roman","Qissa","Pyesa"],ans:3},
    {q:"'Qo'shchinor chiroqlari' qaysi yilda yozilgan?",opts:["1948","1951","1955","1960"],ans:1},
    {q:"Qahhorning birinchi hikoyasi qaysi?",opts:["Anor","Olmachi kampir","Bemor","Xat"],ans:1},
    {q:"'Shohi so'zana' qanday asar?",opts:["Hikoya","Roman","Pyesa","She'r"],ans:2}
  ]},
  {id:"analysis",title:"Adabiy tahlil",icon:"🔍",desc:"Adabiy tahlil va tushunchalar",count:10,time:"7 daqiqa",
   questions:[
    {q:"Qahhor qaysi adabiy yo'nalish vakili?",opts:["Romantizm","Realizm","Modernizm","Klassitsizm"],ans:1},
    {q:"'Sarob' so'zining ma'nosi nima?",opts:["Quyosh","Suv","Sohro'da paydo bo'ladigan xayoliy manzara","Tog'"],ans:2},
    {q:"Qahhor hikoyalarining asosiy mavzusi nima?",opts:["Tarix","Xalq hayoti","Fan","Sayohat"],ans:1},
    {q:"'Sinchalak' asarida asosiy qahramon kim?",opts:["Yigit","Qiz","Chol","Tabib"],ans:1},
    {q:"Qahhor qaysi adabiy usuldan ko'p foydalangan?",opts:["Fantaziya","Yumor va kinoya","Romantika","Mistika"],ans:1},
    {q:"'Shoh va darvish' asarida shoh nimaning ramzi?",opts:["Xalq","Hokimiyat","Tabiat","San'at"],ans:1},
    {q:"Qahhor asarlarida qaysi mavzu ko'p uchraydi?",opts:["Urush","Ijtimoiy adolat","Kosmik sayohat","Dengiz sarguzashtlari"],ans:1},
    {q:"Qahhor qaysi janrda eng ko'p asar yozgan?",opts:["Roman","Pyesa","Hikoya","She'r"],ans:2},
    {q:"'Tabib' pyesasida asosiy g'oya nima?",opts:["Boylik","Insonparvarlik","Hokimiyat","Urush"],ans:1},
    {q:"Qahhor asarlarida til qanday?",opts:["Murakkab","Sodda va xalqona","Ilmiy","Arxaik"],ans:1}
  ]}
];

const workTestsData = [
  {id:"test-anor",title:"Anor",icon:"📘",desc:"“Anor” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Anor” hikoyasining muallifi kim?",opts:["Oybek","Abdulla Qahhor","Cho‘lpon","G‘afur G‘ulom"],ans:1},
    {q:"“Anor” qaysi janrga mansub?",opts:["Roman","Hikoya","Drama","Doston"],ans:1},
    {q:"Asar nomidagi anor nimani eslatadi?",opts:["Meva va ramziy obraz","Harbiy qurol","Shahar nomi","Daryo nomi"],ans:0},
    {q:"Hikoyada qanday hayot ko‘proq aks etadi?",opts:["Qishloq va oddiy odamlar turmushi","Saroy hayoti","Kosmik sayohat","Dengiz sarguzashti"],ans:0},
    {q:"Qahhor “Anor”da qaysi uslubga yaqin tasvir yaratadi?",opts:["Fantastik","Realistik","Afsonaviy","Ilmiy"],ans:1},
    {q:"Asarda qaysi mavzu muhim o‘rin tutadi?",opts:["Oila, mehnat va qadriyat","Texnika","Sehr-jodu","Urush strategiyasi"],ans:0},
    {q:"“Anor” hikoyasi Qahhor ijodida qanday o‘rin tutadi?",opts:["Mashhur hikoyalardan biri","She’riy to‘plam","Tarjima asar","Faqat pyesa"],ans:0},
    {q:"Hikoyaning badiiy kuchi nimada?",opts:["Oddiy voqea orqali katta ma’no berishida","Faqat kulgili holatlarda","Detektiv sirda","Fantastik obrazlarda"],ans:0}
  ]},
  {id:"test-bemor",title:"Bemor",icon:"📘",desc:"“Bemor” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Bemor” hikoyasining muallifi kim?",opts:["Abdulla Qahhor","Hamza","Oybek","Cho‘lpon"],ans:0},
    {q:"“Bemor” qaysi janrda yozilgan?",opts:["Qissa","Hikoya","Roman","Pyesa"],ans:1},
    {q:"Asarda asosiy holat nima atrofida kechadi?",opts:["Kasallik va nochorlik","Sayohat","To‘y","Harbiy mashq"],ans:0},
    {q:"Hikoyada qaysi ijtimoiy muammo seziladi?",opts:["Kambag‘allik va savodsizlik","Texnologiya rivoji","Sport musobaqasi","Dengiz savdosi"],ans:0},
    {q:"“Bemor”da Qahhor qaysi tasvir usulidan foydalanadi?",opts:["Realistik tasvir","Fantastika","Afsona","Ertak"],ans:0},
    {q:"Asar kayfiyati qanday?",opts:["Fojiali va ta’sirli","Faqat quvnoq","Sarguzashtli","Sehrli"],ans:0},
    {q:"Hikoya o‘quvchini nimaga undaydi?",opts:["Inson dardiga befarq bo‘lmaslikka","Boylik yig‘ishga","Sayohatga","Hazilga"],ans:0},
    {q:"“Bemor” Qahhor hikoyachiligida nimasi bilan esda qoladi?",opts:["Qisqa shaklda chuqur fojiani ochishi bilan","Tarixiy jang tasviri bilan","Qahramonlik dostoni bo‘lgani bilan","Ilmiy ma’lumotlari bilan"],ans:0}
  ]},
  {id:"test-ogri",title:"O‘g‘ri",icon:"📘",desc:"“O‘g‘ri” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“O‘g‘ri” hikoyasining muallifi kim?",opts:["Abdulla Qahhor","Abdulla Qodiriy","Oybek","Said Ahmad"],ans:0},
    {q:"“O‘g‘ri” asari qaysi janrga mansub?",opts:["Hikoya","Roman","Doston","Pyesa"],ans:0},
    {q:"Hikoyada qaysi mavzu kuchli yoritiladi?",opts:["Poraxo‘rlik va adolatsizlik","Kosmos","Afsona","Sport"],ans:0},
    {q:"Asarda oddiy xalq hayoti qanday ko‘rsatiladi?",opts:["Achchiq haqiqat bilan","Faqat kulgi orqali","Fantastik tarzda","Sarguzasht sifatida"],ans:0},
    {q:"“O‘g‘ri”da muallifning asosiy munosabati qanday?",opts:["Ijtimoiy illatlarga tanqidiy","Befarq","Faqat maqtovli","Romantik"],ans:0},
    {q:"Hikoyaning tili qanday?",opts:["Ixcham va ta’sirchan","Juda ilmiy","Faqat she’riy","Qadimgi afsonaviy"],ans:0},
    {q:"Asarda qaysi badiiy yo‘nalish ustun?",opts:["Realizm","Fantastika","Romantizm","Modernizm"],ans:0},
    {q:"“O‘g‘ri” o‘quvchida qanday fikr uyg‘otadi?",opts:["Adolat va vijdon haqida","Dengizchilik haqida","Sehr haqida","Sayohat haqida"],ans:0}
  ]},
  {id:"test-ogriq-tishlar",title:"Og‘riq tishlar",icon:"📘",desc:"“Og‘riq tishlar” asari bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Og‘riq tishlar” asarining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Cho‘lpon","Hamid Olimjon"],ans:0},
    {q:"Asar nomida qaysi holat tilga olinadi?",opts:["Tish og‘rig‘i","Ko‘z og‘rig‘i","Yurak xastaligi","Qo‘l jarohati"],ans:0},
    {q:"Asarda og‘riq obrazi ko‘proq nimaga ishora qiladi?",opts:["Jamiyatdagi illatlarga","Tabiat go‘zalligiga","Harbiy g‘alabaga","Sehrli hodisaga"],ans:0},
    {q:"Muallif asarda qaysi vositadan ko‘p foydalanadi?",opts:["Yumor va kinoya","Faqat fantastika","Qahramonlik madhiyasi","Ilmiy formula"],ans:0},
    {q:"Asarning asosiy ruhiyati qanday?",opts:["Tanqidiy va kulgili","Sehrli","Lirik","Detektiv"],ans:0},
    {q:"“Og‘riq tishlar”dagi muammo qanday yo‘sinda beriladi?",opts:["Badiiy ramz orqali","Matematik masala orqali","Tarixiy hujjat bilan","Xat shaklida"],ans:0},
    {q:"Qahhor bu asarda nimani fosh etishga intiladi?",opts:["Nopoklik va illatlarni","Tabiat sirlarini","Sport qoidalarini","Sayyohlikni"],ans:0},
    {q:"Asar o‘quvchini nimaga chorlaydi?",opts:["Tanqidiy fikrlashga","Sehrga ishonishga","Jangga","Sayohatga"],ans:0}
  ]},
  {id:"test-turistlar",title:"Turistlar",icon:"📘",desc:"“Turistlar” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Turistlar” hikoyasining muallifi kim?",opts:["Abdulla Qahhor","Hamza","Oybek","Cho‘lpon"],ans:0},
    {q:"Asar nomida kimlar tilga olinadi?",opts:["Sayyohlar","Shifokorlar","Harbiylar","Dehqonlar"],ans:0},
    {q:"Hikoyada qaysi uchrashuv muhim?",opts:["Sayyohlar va mahalliy odamlar uchrashuvi","Shoh va vazir uchrashuvi","O‘qituvchi va kosmonavt uchrashuvi","Tabib va podsho uchrashuvi"],ans:0},
    {q:"Asarda madaniy farqlar qanday beriladi?",opts:["Yumor bilan","Faqat fojia bilan","Ilmiy jadvalda","Sehrli voqeada"],ans:0},
    {q:"“Turistlar” qaysi janrga mansub?",opts:["Hikoya","Roman","Doston","Qissa"],ans:0},
    {q:"Hikoyaning asosiy fonini nima tashkil qiladi?",opts:["Qishloq va mehmonlar munosabati","Saroy janglari","Dengiz safari","Kosmik parvoz"],ans:0},
    {q:"Muallif qaysi xususiyati bilan tanilgan?",opts:["Yumor va kinoyani mohir ishlatishi","Faqat fantastika yozishi","Faqat she’r yozishi","Faqat tarixiy doston yozishi"],ans:0},
    {q:"Asardan qanday xulosa chiqarish mumkin?",opts:["Odamlar bir-birini tushunishga intilishi kerak","Sayohat zararli","Ilm kerak emas","Hayot faqat o‘yin"],ans:0}
  ]},
  {id:"test-xat",title:"Xat",icon:"📘",desc:"“Xat” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Xat” hikoyasining muallifi kim?",opts:["Abdulla Qahhor","Abdulla Oripov","Oybek","Cho‘lpon"],ans:0},
    {q:"Asar nomidagi xat nima?",opts:["Yozma xabar","Qurol","Shahar","Meva"],ans:0},
    {q:"Hikoyada qaysi tuyg‘ular muhim?",opts:["Sog‘inch va umid","Faqat qo‘rquv","Faqat kulgi","Sehr"],ans:0},
    {q:"“Xat” qaysi janrda?",opts:["Hikoya","Roman","Pyesa","Doston"],ans:0},
    {q:"Qahhor bu hikoyada qanday mahorat ko‘rsatadi?",opts:["Kam so‘z bilan katta ma’no berish","Faqat ilmiy izoh berish","Jang sahnasi chizish","Afsona aytish"],ans:0},
    {q:"Asarning markazida nima turadi?",opts:["Oddiy xat orqali ochilgan insoniy kechinma","Saroy fitnasi","Kosmik hodisa","Sport musobaqasi"],ans:0},
    {q:"Hikoyaning tili qanday bo‘lishi kutiladi?",opts:["Sodda va ta’sirchan","Faqat murakkab ilmiy","Chet tillar aralash","Qadimgi bitik"],ans:0},
    {q:"Asar o‘quvchini nimaga yaqinlashtiradi?",opts:["Inson qalbi va mehrga","Texnika sirlariga","Harbiy qoidaga","Sehrli dunyoga"],ans:0}
  ]},
  {id:"test-maftunkor-kozlar",title:"Maftunkor ko‘zlar",icon:"📘",desc:"“Maftunkor ko‘zlar” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Maftunkor ko‘zlar” asarining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Cho‘lpon","Said Ahmad"],ans:0},
    {q:"Asar nomida qaysi obraz bor?",opts:["Ko‘zlar","Anor","Tish","Xat"],ans:0},
    {q:"Hikoyada qaysi mavzu yoritiladi?",opts:["Go‘zallik va uning ta’siri","Harbiy jang","Dengiz safari","Sehrli sarguzasht"],ans:0},
    {q:"“Maftunkor ko‘zlar” qaysi janrga mansub?",opts:["Hikoya","Roman","Drama","Doston"],ans:0},
    {q:"Asarda go‘zallik qanday tushuncha sifatida beriladi?",opts:["Tashqi va ichki ma’no bilan","Faqat boylik sifatida","Faqat kuch sifatida","Faqat hazil sifatida"],ans:0},
    {q:"Muallif inson xarakterini qanday ochadi?",opts:["Nozik ruhiy tasvir orqali","Matematik formula bilan","Harbiy buyruq orqali","Afsona bilan"],ans:0},
    {q:"Asarning asosiy yo‘nalishi qanday?",opts:["Realistik va ruhiy","Fantastik","Ilmiy","Tarixiy hujjatli"],ans:0},
    {q:"Hikoyadan qanday xulosa chiqadi?",opts:["Tashqi chiroy bilan birga insoniylik ham muhim","Pul hamma narsadan ustun","Hayot faqat kulgi","Ilm kerak emas"],ans:0}
  ]},
  {id:"test-soxta",title:"Soxta",icon:"📘",desc:"“Soxta” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Soxta” hikoyasining muallifi kim?",opts:["Abdulla Qahhor","Hamid Olimjon","Oybek","Cho‘lpon"],ans:0},
    {q:"“Soxta” so‘zi nimani anglatadi?",opts:["Yolg‘on, qalbaki","Juda kuchli","Baxtli","Qadimiy"],ans:0},
    {q:"Asarda qaysi qarama-qarshilik muhim?",opts:["Yolg‘on va haqiqat","Dengiz va tog‘","Qish va yoz","Sehr va afsona"],ans:0},
    {q:"“Soxta” qaysi janrga mansub?",opts:["Hikoya","Roman","Doston","Pyesa"],ans:0},
    {q:"Hikoyada asosiy muammo nima?",opts:["Soxtachilik oqibati","Sayohat rejasi","Tabiat hodisasi","Sport natijasi"],ans:0},
    {q:"Muallifning munosabati qanday?",opts:["Yolg‘onni tanqid qiladi","Yolg‘onni maqtaydi","Befarq turadi","Faqat kuladi"],ans:0},
    {q:"Asarda haqiqat qanday ahamiyatga ega?",opts:["Oxir-oqibat yuzaga chiqadigan mezon","Keraksiz tushuncha","Faqat bezak","Sehrli kuch"],ans:0},
    {q:"Hikoyaning tarbiyaviy xulosasi nima?",opts:["Halollik muhim","Boylik yetarli","Kuch hammasini hal qiladi","Sayohat shart"],ans:0}
  ]},
  {id:"test-kochalar",title:"Ko‘chalar",icon:"📘",desc:"“Ko‘chalar” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Ko‘chalar” hikoyasining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Cho‘lpon","Hamza"],ans:0},
    {q:"Asar nomida nima tilga olinadi?",opts:["Shahar ko‘chalari","Bog‘","Saroy","Daryo"],ans:0},
    {q:"Hikoyada qanday hayot manzaralari beriladi?",opts:["Shahar hayoti","Kosmik hayot","Dengiz hayoti","Afsonaviy hayot"],ans:0},
    {q:"“Ko‘chalar” qaysi janrga mansub?",opts:["Hikoya","Roman","Doston","Pyesa"],ans:0},
    {q:"Ko‘chalar obrazi nimani bildirishi mumkin?",opts:["Turli taqdirlar uchrashadigan makon","Faqat geografik xarita","Harbiy lager","Sehrli darvoza"],ans:0},
    {q:"Asarda odamlar qanday ko‘rsatiladi?",opts:["Turli xarakter va taqdir egalari sifatida","Faqat bir xil","Fantastik maxluqlar sifatida","Faqat tarixiy shaxslar sifatida"],ans:0},
    {q:"Qahhor uslubiga xos jihat qaysi?",opts:["Hayotiy detalni aniq berish","Mubolag‘ali sehr","Faqat she’riy tasvir","Ilmiy jadval"],ans:0},
    {q:"Hikoya o‘quvchiga nimani ko‘rsatadi?",opts:["Jamiyat hayotining rang-barangligini","Sayohat xaritasini","Harbiy mashqni","Ertak qahramonini"],ans:0}
  ]},
  {id:"test-asaka",title:"Asaka",icon:"📘",desc:"“Asaka” hikoyasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Asaka” hikoyasining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Cho‘lpon","Said Ahmad"],ans:0},
    {q:"Asar nomi nimani bildiradi?",opts:["Joy nomi","Meva nomi","Kasallik nomi","Qahramon laqabi"],ans:0},
    {q:"Hikoyada qaysi davr hayoti aks etishi mumkin?",opts:["Urush yillari qishloq hayoti","Qadimgi saroy","Kosmik davr","Ertak zamoni"],ans:0},
    {q:"“Asaka” qaysi janrga mansub?",opts:["Hikoya","Roman","Doston","Pyesa"],ans:0},
    {q:"Asarda xalqning qaysi fazilatlari muhim?",opts:["Chidam, mehnat va vatanparvarlik","Dangasalik","Faqat boylikka intilish","Sehrgarlik"],ans:0},
    {q:"Qahhor bunday mavzuni qanday yoritadi?",opts:["Realistik hayotiy tasvir bilan","Fantastik parvoz bilan","Afsona bilan","Faqat hazil bilan"],ans:0},
    {q:"Hikoyaning asosiy makoni qanday tasavvur qilinadi?",opts:["Qishloq muhiti","Saroy","Dengiz kemasi","Kosmik stansiya"],ans:0},
    {q:"Asardan qanday g‘oya anglashiladi?",opts:["Qiyin davrda ham inson matonati muhim","Hayotda mehnat kerak emas","Faqat kulgi muhim","Tabiat yo‘q"],ans:0}
  ]},
  {id:"test-sarob",title:"Sarob",icon:"📕",desc:"“Sarob” romani bo‘yicha alohida test",time:"15 daqiqa",
   questions:[
    {q:"“Sarob” romanining muallifi kim?",opts:["Oybek","Abdulla Qahhor","Cho‘lpon","Hamid Olimjon"],ans:1},
    {q:"Asar qaysi janrga mansub?",opts:["Qissa","Hikoya","Roman","Drama"],ans:2},
    {q:"Asarda bosh qahramon kim?",opts:["Shodmon","Saidiy","Otabek","Anvar"],ans:1},
    {q:"Saidiy qayerda o‘qiydi?",opts:["Maktabda","Litseyda","Universitetda","Akademiyada"],ans:2},
    {q:"Munisxon kim?",opts:["Saidiy singlisi","Saidiy sevgan qiz","O‘qituvchi","Qo‘shni"],ans:1},
    {q:"Asarda qaysi mavzu asosiy?",opts:["Urush","Muhabbat va hayotiy kurash","Sarguzasht","Fantastika"],ans:1},
    {q:"Saidiy qanday inson sifatida tasvirlangan?",opts:["Dangasa","Mehnatkash va izlanishli","Qo‘rqoq","Beparvo"],ans:1},
    {q:"Asarda qaysi muhit tasvirlanadi?",opts:["Qishloq","Shahar","Talabalik muhiti","Harbiy muhit"],ans:2},
    {q:"Munisxonning xarakteri qanday?",opts:["Qattiqqo‘l","Sodda va samimiy","Yovuz","Sovuqqon"],ans:1},
    {q:"Asar nomi “Sarob” nimani anglatadi?",opts:["Umid","Aldov, xayoliy narsa","Baxt","Hayot"],ans:1},
    {q:"Saidiy kim bilan do‘stlashadi?",opts:["Rahimjon","Sharif","Ilhom","Ko‘p obrazlar bilan"],ans:3},
    {q:"Asarda qanday muammo ko‘tarilgan?",opts:["Tabiat muammosi","Yoshlar hayoti va ichki kurashlari","Siyosat","Texnologiya"],ans:1},
    {q:"Saidiy nimaga intiladi?",opts:["Boylikka","Ilmga va hayotda o‘z o‘rnini topishga","Mashhurlikka","Sayohatga"],ans:1},
    {q:"Munisxon Saidiyga qanday munosabatda?",opts:["Befarq","Mehribon va yaqin","Dushman","Sovuq"],ans:1},
    {q:"Asarda muhabbat qanday tasvirlangan?",opts:["Oson","Murakkab va sinovli","Kulgi","Yo‘q"],ans:1},
    {q:"Saidiy qanday muammolarga duch keladi?",opts:["Moliyaviy","Ruhiy va ijtimoiy muammolar","Faqat sog‘liq","Yo‘q"],ans:1},
    {q:"Asarda ta’lim muhitining o‘rni qanday?",opts:["Muhim emas","Muhim va asosiy fon sifatida berilgan","Kam","Yo‘q"],ans:1},
    {q:"“Sarob” asari qaysi davrni aks ettiradi?",opts:["Qadimgi davr","Sovet davri","Mustaqillik","O‘rta asr"],ans:1},
    {q:"Asarda qaysi uslub ustun?",opts:["Fantastik","Realistik","Satirik","Romantik"],ans:1},
    {q:"Saidiy nimadan ko‘proq aziyat chekadi?",opts:["Kasallikdan","Ichki ziddiyatlardan","Ishsizlikdan","Yolg‘izlikdan"],ans:1},
    {q:"Asarda qaysi qadriyatlar targ‘ib qilinadi?",opts:["Boylik","Ilm, halollik, mehnat","Kuch","Siyosat"],ans:1},
    {q:"Munisxon obrazining ahamiyati nimada?",opts:["Ikkinchi darajali","Muhabbat timsoli","Salbiy obraz","Kulgi uchun"],ans:1},
    {q:"Saidiy qanday o‘zgaradi?",opts:["Yomonlashadi","Yetuklashadi","O‘zgarmaydi","Boyiydi"],ans:1},
    {q:"Asarda muallif nimani ko‘rsatmoqchi?",opts:["Urushni","Inson ruhiyati va hayotiy kurashni","Texnikani","Sarguzashtni"],ans:1},
    {q:"Asarda konflikt nimaga asoslangan?",opts:["Tashqi kurash","Ichki va ijtimoiy qarama-qarshiliklar","Urush","Tabiat"],ans:1},
    {q:"Saidiy uchun eng muhim narsa nima?",opts:["Pul","Ilm va hayot ma’nosi","Mashhurlik","Sayohat"],ans:1},
    {q:"Asarda muallif qaysi usuldan foydalangan?",opts:["Mubolag‘a","Realistik tasvir","Fantastika","Afsona"],ans:1},
    {q:"“Sarob” orqali qanday g‘oya beriladi?",opts:["Hayot oson","Orzular har doim haqiqat emas","Pul muhim","Kuch muhim"],ans:1},
    {q:"Asar qahramonlari qanday tasvirlangan?",opts:["Soddalashtirilgan","Murakkab va hayotiy","Fantastik","Kulgi uchun"],ans:1},
    {q:"Asarning umumiy xulosasi nima?",opts:["Hayot kulgili","Hayot murakkab va inson o‘z yo‘lini topishi kerak","Hammasi oson","Hech narsa muhim emas"],ans:1}
  ]},
  {id:"test-sinchalak",title:"Sinchalak",icon:"📕",desc:"“Sinchalak” qissasi bo‘yicha alohida test",time:"6 daqiqa",
   questions:[
    {q:"“Sinchalak” asarining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Cho‘lpon","Hamza"],ans:0},
    {q:"“Sinchalak” qaysi janrga mansub?",opts:["Qissa","Hikoya","Drama","Doston"],ans:0},
    {q:"Asarda markaziy obraz kim?",opts:["Yosh qiz","Shoh","Tabib","Sayyoh"],ans:0},
    {q:"Asarda qaysi mavzu muhim?",opts:["Ayol taqdiri va erkinlikka intilish","Dengiz sarguzashti","Kosmos","Afsona"],ans:0},
    {q:"Sinchalak obrazi qanday talqin qilinadi?",opts:["Haqiqat va kurash timsoli","Faqat kulgi uchun obraz","Salbiy qahramon","Sehrgar"],ans:0},
    {q:"Asarda qaysi uslub ustun?",opts:["Realistik","Fantastik","Ilmiy","Afsonaviy"],ans:0},
    {q:"“Sinchalak” Qahhor ijodida qanday asar sifatida tanilgan?",opts:["Mashhur qissalardan biri","Faqat tarjima","She’rlar to‘plami","Tarixiy hujjat"],ans:0},
    {q:"Asarning umumiy g‘oyasi nima?",opts:["Inson o‘z haqiqatini himoya qilishi kerak","Boylik hammasidan ustun","Hayot faqat o‘yin","Ilm kerak emas"],ans:0}
  ]},
  {id:"test-qoshchinor",title:"Qo‘shchinor chiroqlari",icon:"📕",desc:"“Qo‘shchinor chiroqlari” romani bo‘yicha alohida test",time:"6 daqiqa",
   questions:[
    {q:"“Qo‘shchinor chiroqlari” asarining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Said Ahmad","Cho‘lpon"],ans:0},
    {q:"Asar qaysi janrga mansub?",opts:["Roman","Hikoya","Doston","Ertak"],ans:0},
    {q:"Asarda qaysi muhit ko‘proq tasvirlanadi?",opts:["Qishloq hayoti","Saroy","Dengiz","Kosmos"],ans:0},
    {q:"Asar nomidagi Qo‘shchinor nimani anglatadi?",opts:["Qishloq yoki makon obrazi","Qahramon laqabi","Kasallik nomi","Qurol nomi"],ans:0},
    {q:"Roman qaysi mavzuni yoritadi?",opts:["Qishloqdagi yangilanish va odamlar taqdiri","Sehr-jodu","Detektiv izlanish","Harbiy jang"],ans:0},
    {q:"Qahhor bu romanda odamlarni qanday tasvirlaydi?",opts:["Hayotiy xarakterlar sifatida","Faqat afsonaviy obrazlar sifatida","Faqat kulgi uchun","Faqat tarixiy shaxslar sifatida"],ans:0},
    {q:"“Qo‘shchinor chiroqlari” Qahhor ijodida qanday o‘rin tutadi?",opts:["Yirik nasriy asarlardan biri","Faqat she’r","Tarjima","Maqola"],ans:0},
    {q:"Asardan qanday xulosa chiqadi?",opts:["Jamiyatdagi o‘zgarishlar inson taqdiriga ta’sir qiladi","Hayotda hech narsa o‘zgarmaydi","Ilm zararli","Mehnat muhim emas"],ans:0}
  ]},
  {id:"test-shoh-darvish",title:"Shoh va darvish",icon:"📗",desc:"“Shoh va darvish” pyesasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Shoh va darvish” asarining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Hamza","Cho‘lpon"],ans:0},
    {q:"Asar qaysi janrga mansub?",opts:["Pyesa","Hikoya","Roman","Doston"],ans:0},
    {q:"Asar nomidagi shoh nimaning ramzi bo‘lishi mumkin?",opts:["Hokimiyat","Tabiat","Sayohat","Kasallik"],ans:0},
    {q:"Darvish obrazi nimani eslatadi?",opts:["Xalq ovozi va haqiqatni","Boylikni","Harbiy kuchni","Sehrni"],ans:0},
    {q:"Asarda qaysi masala ko‘tariladi?",opts:["Adolat va hokimiyat munosabati","Kosmik parvoz","Sport","Dengiz savdosi"],ans:0},
    {q:"Pyesa nima uchun sahnaga mos janr?",opts:["Dialog va harakatga asoslangani uchun","Faqat tasviriy rasm bo‘lgani uchun","Matematik masala uchun","Lug‘at bo‘lgani uchun"],ans:0},
    {q:"Qahhor bu asarda qanday fikr beradi?",opts:["Hokimiyat xalq manfaatini unutmasligi kerak","Sehr hammasidan ustun","Boylik yagona maqsad","Urush doim kerak"],ans:0},
    {q:"Asarning badiiy konflikti nimaga asoslanadi?",opts:["Shoh va darvish qarashlari to‘qnashuviga","Tabiat hodisasiga","Sport bahsiga","Sayohat rejasiga"],ans:0}
  ]},
  {id:"test-tabib",title:"Tabib",icon:"📗",desc:"“Tabib” pyesasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Tabib” asarining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Cho‘lpon","Hamza"],ans:0},
    {q:"“Tabib” qaysi janrga mansub?",opts:["Pyesa","Roman","Hikoya","Qissa"],ans:0},
    {q:"Asar nomidagi tabib kim?",opts:["Davolovchi inson","Shoh","Sayyoh","O‘g‘ri"],ans:0},
    {q:"Asarda qaysi g‘oya muhim?",opts:["Insonparvarlik","Boylikparastlik","Sehr","Harbiylik"],ans:0},
    {q:"Tabib obrazi qaysi fazilat bilan bog‘lanadi?",opts:["Odamlarga yordam berish","Aldash","Dangasalik","Sovuqqonlik"],ans:0},
    {q:"Pyesada voqealar qanday beriladi?",opts:["Sahna harakati va dialog orqali","Faqat lug‘at orqali","Xarita orqali","Matematik formula bilan"],ans:0},
    {q:"Asar o‘quvchiga nimani qadrlashni o‘rgatadi?",opts:["Mehr va mas’uliyatni","Faqat pulni","Faqat kuchni","Sayohatni"],ans:0},
    {q:"“Tabib”dagi asosiy kasbiy soha qaysi?",opts:["Tibbiyot","Dehqonchilik","Dengizchilik","Kosmonavtika"],ans:0}
  ]},
  {id:"test-shohi-sozana",title:"Shohi so‘zana",icon:"📗",desc:"“Shohi so‘zana” pyesasi bo‘yicha alohida test",time:"5 daqiqa",
   questions:[
    {q:"“Shohi so‘zana” asarining muallifi kim?",opts:["Abdulla Qahhor","Oybek","Cho‘lpon","Hamza"],ans:0},
    {q:"Asar qaysi janrga mansub?",opts:["Pyesa","Hikoya","Roman","Doston"],ans:0},
    {q:"So‘zana nimaga aloqador?",opts:["Kashtachilik va bezak san’atiga","Dengizchilikka","Harbiy qurolga","Kosmik qurilmaga"],ans:0},
    {q:"Asarda qaysi mavzu muhim?",opts:["Ayollar mahorati va san’at","Detektiv sir","Sehrli jang","Sport"],ans:0},
    {q:"“Shohi so‘zana”da san’at qanday talqin qilinadi?",opts:["Mehnat, did va go‘zallik ifodasi sifatida","Keraksiz narsa sifatida","Faqat hazil sifatida","Faqat afsona sifatida"],ans:0},
    {q:"Pyesaning markazida qaysi muhit turadi?",opts:["Hunarmandlik va ijod muhiti","Kosmik stansiya","Harbiy lager","Dengiz kemasi"],ans:0},
    {q:"Asarda ayollar obrazi qanday ko‘rsatiladi?",opts:["Iste’dodli va mehnatkash","Faqat salbiy","Befarq","Sehrgar"],ans:0},
    {q:"Asarning umumiy g‘oyasi nima?",opts:["Mehnat va san’at insonni ulug‘laydi","Boylik hammasidan ustun","Ilm kerak emas","Hayotda go‘zallik yo‘q"],ans:0}
  ]}
];

workTestsData.forEach(test => {
  test.count = test.questions.length;
  testsData.push(test);
});

// ===== GAME DATA =====
const memoryPairs = [
  {text:"Anor",match:"Hikoya (1933)"},{text:"Sarob",match:"Roman (1937)"},
  {text:"Sinchalak",match:"Qissa (1952)"},{text:"Shoh va darvish",match:"Pyesa (1940)"},
  {text:"Bemor",match:"Hikoya (1934)"},{text:"Tabib",match:"Pyesa (1944)"}
];

const wordGameData = [
  {scrambled:"ORNA",answer:"ANOR",hint:"Meva nomi bilan atalgan hikoya"},
  {scrambled:"BORAS",answer:"SAROB",hint:"Cho'lda paydo bo'ladigan xayoliy manzara"},
  {scrambled:"KALCHISNA",answer:"SINCHALAK",hint:"Qiz haqidagi mashhur qissa"},
  {scrambled:"ROBEM",answer:"BEMOR",hint:"Kasalxonada yotgan kishi"},
  {scrambled:"RIOG'",answer:"O'G'RI",hint:"Jinoyatchi haqidagi hikoya"},
  {scrambled:"BIBAT",answer:"TABIB",hint:"Shifokor haqidagi pyesa"},
  {scrambled:"TAX",answer:"XAT",hint:"Yozma xabar"},
  {scrambled:"ATOXS",answer:"SOXTA",hint:"Yolg'onchi haqidagi hikoya"}
];

const speedQuizData = [
  {q:"Qahhor tug'ilgan yil?",a:"1907"},{q:"'Sarob' janri?",a:"Roman"},
  {q:"Qahhor tug'ilgan shahar?",a:"Qo'qon"},{q:"'Sinchalak' janri?",a:"Qissa"},
  {q:"Qahhor vafot yili?",a:"1968"},{q:"'Anor' janri?",a:"Hikoya"},
  {q:"'Shoh va darvish' janri?",a:"Pyesa"},{q:"Qahhor unvoni?",a:"Xalq yozuvchisi"},
  {q:"'Bemor' yozilgan yil?",a:"1934"},{q:"'Tabib' janri?",a:"Pyesa"},
  {q:"'Sarob' yozilgan yil?",a:"1937"},{q:"Qahhor kasbi?",a:"Yozuvchi"}
];
