const HISTORICAL_FIGURES = {
  temur: {
    id: "temur",
    name: "Amir Temur",
    fullTitle: "Sohibqiron Amir Temur Ko‘ragon (1336–1405)",
    color: "#d4af37",
    centerCoords: [66.9749, 39.6542],
    capital: "Samarqand",
    empireName: "Temuriylar saltanati",
    stages: [
      {
        years: "1343–1351",
        age: "7–15 yosh",
        stageName: "Bolalik va chavandozlik maktabi",
        image: "images/AmirTemur7-15.jfif",
        headline: "Kesh (Shahrisabz) dashtlarida toblangan iroda",
        description:
          "Amir Temur bolalik yillarini Kesh shahri atrofida o‘tkazdi. Otasi Amir Tarag‘ay nazoratida u ilk yoshidanoq harbiy intizom, ot minish san’ati va jangovar o‘yinlarga mehr qo‘ydi.",
        achievements: [
          "Mohir chavandozlik: yovvoyi otlarni jilovlash va egarda muvozanat saqlashni mukammal o‘rgandi.",
          "Kamondan o‘q uzish: ot ustida chopib ketayotib nishonga aniq tegizish mahoratini egalladi.",
          "Qilichbozlik va ovchilik: tengdoshlari orasida yetakchilik va tezkor qaror qabul qilish ko‘nikmasini shakllantirdi."
        ],
        easterEggs: [
          { title: "Oq tulpor va kamon", text: "Bo‘lajak sarkardaning yoshlikdan chavandozlikka bo‘lgan mahorati ramzi." },
          { title: "Kesh qal’asi silueti", text: "Uning tug‘ilib o‘sgan vatani — Shahrisabz manzarasi." },
          { title: "Uch halqa naqshi", text: "Keyinchalik Temur saltanatining mashhur gerbiga aylangan uch dunyo ramzi." },
          { title: "Shaxmat donasi", text: "Strategik tafakkur va oldindan ko‘ra bilish qobiliyatiga ishora." }
        ]
      },
      {
        years: "1356–1370",
        age: "20–34 yosh",
        stageName: "Yoshlik va Movarounnahrni birlashtirish",
        image: "images/AmirTemur20-30.png",
        headline: "Tarqoqlikka barham berish yo‘lidagi kurash",
        description:
          "Chig‘atoy ulusidagi ichki nizolar davrida Amir Temur vatanni mo‘g‘ul bosqinchilaridan ozod qilish va markazlashgan davlat tuzish uchun maydonga chiqdi.",
        achievements: [
          "1365-yilda mashhur «Loy jangi»da qatnashib, og‘ir sharoitda ham qo‘shinni saqlab qolish tajribasini orttirdi.",
          "1370-yilda Balx qurultoyida Movarounnahrning oliy hukmdori deb e’lon qilindi.",
          "Samarqandni poytaxt etib belgilab, shahar mudofaa devorlarini qayta tikladi."
        ],
        easterEggs: [
          { title: "Loy jangi izlari", text: "Qiyin sinovlar orqali toblangan sarkarda irodasi." },
          { title: "Samarqand darvozalari", text: "Yangi poytaxtning bunyod etilishi ramzi." },
          { title: "Adolat tarozisi", text: "«Kuch — adolatdadir» shiorining shakllanishi." },
          { title: "Temur tuzuklari qoralamasi", text: "Davlat boshqaruvi qonunlarining dastlabki bitiklari." }
        ]
      },
      {
        years: "1370–1402",
        age: "34–66 yosh",
        stageName: "Yuksalish va buyuk saltanat cho‘qqisi",
        image: "images/AmirTemurPrime.jfif",
        headline: "Yigirma yetti mamlakat hukmdori va bunyodkor",
        description:
          "Bu davrda Amir Temur Eron, Kavkaz, Hindiston, Oltin O‘rda va Usmonlilar ustidan yirik g‘alabalarga erishdi hamda Samarqandni dunyo ilm-fan va me’morchilik markaziga aylantirdi.",
        achievements: [
          "To‘xtamishxon ustidan g‘alaba qozonib, Buyuk Ipak yo‘lining shimoliy tarmog‘ini xavfsizlantirdi.",
          "1398–1399-yillarda Hindiston yurishini muvaffaqiyatli amalga oshirdi.",
          "1402-yilda Anqara jangida Boyazid Yildirimni yengib, Yevropa va Osiyodagi kuchlar muvozanatini o‘zgartirdi.",
          "Oqsaroy, Bibixonim masjidi va Go‘ri Amir kabi muhtasham obidalarni qurdirdi."
        ],
        easterEggs: [
          { title: "Uch halqali muhr", text: "Dunyo uch qismining hukmdori ekanligini anglatuvchi belgi." },
          { title: "Moviy gumbazlar", text: "Samarqand va Shahrisabzdagi Temuriylar renessansi me’morchiligi." },
          { title: "Ipak yo‘li xaritasi", text: "Xitoydan O‘rta yer dengizigacha cho‘zilgan savdo nazorati." },
          { title: "Zafar qilichi", text: "Yigirma yetti o‘lkani birlashtirgan harbiy qudrat timsoli." }
        ]
      },
      {
        years: "1402–1405",
        age: "66–69 yosh",
        stageName: "So‘nggi yillar va abadiy meros",
        image: "images/AmirTemurFinal.jfif",
        headline: "Xitoy yurishi arafasi va O‘trordagi so‘nggi manzil",
        description:
          "Umrining so‘nggi yillarida ham Amir Temur davlat ishlari, elchilik aloqalari (jumladan Ispaniya elchisi Klavixo qabuli) va Sharqqa yurish tayyorgarligi bilan mashg‘ul bo‘ldi.",
        achievements: [
          "1404-yilda Samarqandda Yevropa va Osiyo elchilarini qabul qilib, xalqaro diplomatiyani yuksaltirdi.",
          "«Temur tuzuklari» asarida davlat boshqaruvi va harbiy san’at sirlarini avlodlarga meros qoldirdi.",
          "1405-yil fevral oyida O‘tror shahrida vafot etdi va Samarqanddagi Go‘ri Amir maqbarasiga dafn etildi."
        ],
        easterEggs: [
          { title: "«Temur tuzuklari» kitobi", text: "Sarkardaning davlat boshqaruvi bo‘yicha yozma vasiyati." },
          { title: "Elchilar maktubi", text: "Kastiliya qiroli elchisi Klavixo bilan o‘rnatilgan diplomatik aloqalar." },
          { title: "Qishki O‘tror manzarasi", text: "1405-yilgi so‘nggi yurish to‘xtagan manzil." },
          { title: "Go‘ri Amir bezagi", text: "Samarqanddagi abadiy oromgoh ramzi." }
        ]
      }
    ],
    stats: {
      military: 98,
      strategy: 96,
      scienceCulture: 85,
      diplomacy: 90,
      territorySize: 94
    },
    summaryPros: "Dunyoning eng yengilmas sarkardalaridan biri, yirik bunyodkor va qat’iy markazlashgan davlat asoschisi.",
    summaryLegacy: "Temuriylar renessansiga zamin yaratdi, Samarqandni ilm-fan va me’morchilik poytaxtiga aylantirdi."
  },

  chingiz: {
    id: "chingiz",
    name: "Chingizxon",
    fullTitle: "Chingizxon — Temuchin (1162–1227)",
    color: "#ef4444",
    centerCoords: [102.842, 47.197],
    capital: "Qoraqurum",
    empireName: "Mo‘g‘ullar imperiyasi",
    stages: [
      {
        years: "1170–1178",
        age: "8–16 yosh",
        stageName: "Bolalik va dashtdagi omon qolish maktabi",
        image: "images/Chingizxan7-15.jfif",
        headline: "Onon daryosi bo‘yidagi mashaqqatli yillar",
        description:
          "Otasi Yesugey zaharlanib o‘ldirilgach, yosh Temuchin oilasi bilan dashtda yolg‘iz qoldi. Og‘ir sharoit uni erta ulg‘ayishga va tabiat qonunlarini o‘rganishga majbur qildi.",
        achievements: [
          "Yovvoyi dasht sharoitida ov qilish, baliq tutish va sovuqqa chidamlilik ko‘nikmasini egalladi.",
          "Ot minish va kamondan uzoq masofaga aniq o‘q uzishni mukammal o‘rgandi.",
          "Asirlikdan qochib chiqib, odamlarni o‘z atrofiga birlashtirish va sadoqatli do‘stlar orttirish qobiliyatini namoyon etdi."
        ],
        easterEggs: [
          { title: "Bo‘ri tumori", text: "Mo‘g‘ul afsonalaridagi ko‘k bo‘ri (Bo‘rte-Chino) nasli ramzi." },
          { title: "Kamon va o‘qdon", text: "Dasht jangchisining asosiy quroli va bolalikdan egallangan mahorati." },
          { title: "Onon daryosi", text: "Temuchin ulg‘aygan muqaddas daryo manzarasi." },
          { title: "Kichik tamg‘a", text: "Kelajakdagi buyuk xonlik muhrining ilk ko‘rinishi." }
        ]
      },
      {
        years: "1185–1206",
        age: "23–44 yosh",
        stageName: "Yoshlik va mo‘g‘ul qabilalarini birlashtirish",
        image: "images/Chingizxan20-30.jfif",
        headline: "Tarqoq urug‘lardan yagona xalq sari",
        description:
          "Temuchin uzoq yillik kurashlardan so‘ng barcha ko‘chmanchi qabilalarni yagona bayroq ostiga birlashtirdi va eski urug‘chilik tartibini o‘zgartirdi.",
        achievements: [
          "Qo‘shinni o‘nlik, yuzlik, minglik va tumanlik (10 000) tizimida qat’iy intizom asosida tashkil etdi.",
          "1206-yilda Onon daryosi bo‘yidagi Buyuk Qurultoyda «Chingizxon» (Okean xoni) unvonini oldi.",
          "Qo‘mondonlarni kelib chiqishiga qarab emas, shaxsiy sadoqati va qobiliyatiga qarab tayinladi."
        ],
        easterEggs: [
          { title: "To‘qqiz dumli oq tug‘", text: "1206-yilgi Qurultoyda ko‘tarilgan oliy hokimiyat bayrog‘i." },
          { title: "O‘nlik tizimi belgisi", text: "Harbiy intizom va tumanlik boshqaruvi ramzi." },
          { title: "Tengri osmoni", text: "«Abadiy Ko‘k Osmon kuchi bilan» e’tiqodiga ishora." },
          { title: "Temir uzangi", text: "Og‘ir otliq qo‘shin ustunligi belgisi." }
        ]
      },
      {
        years: "1207–1223",
        age: "45–61 yosh",
        stageName: "Imperiya cho‘qqisi va Yevroosiyo yurishlari",
        image: "images/ChingizxanPrime.jfif",
        headline: "Tinch okeanidan Yevropa darvozalarigacha",
        description:
          "Chingizxon Shimoliy Xitoy, Markaziy Osiyo va Sharqiy Yevropa hududlarini egallab, insoniyat tarixidagi eng katta tutash quruqlik imperiyasini barpo etdi.",
        achievements: [
          "«Yaso» (Buyuk Yasa) qonunlar to‘plamini joriy etib, imperiya bo‘ylab yagona tartib o‘rnatdi.",
          "Tezkor pochta aloqa tizimi («Yam») va savdo karvonlari xavfsizligini yo‘lga qo‘ydi.",
          "Uyg‘ur yozuviga asoslangan rasmiy mo‘g‘ul yozuvini davlat ishlariga kiritdi."
        ],
        easterEggs: [
          { title: "«Yaso» qonunlar o‘rami", text: "Imperiyaning temir intizomini belgilagan oliy qonunlar to‘plami." },
          { title: "Yevroosiyo xaritasi", text: "Sharq va G‘arbni bog‘lagan ulkan hududlar ramzi." },
          { title: "Firuzali bo‘ri asosi", text: "Xonlik hokimiyati va ajdodlar ruhiga sadoqat." },
          { title: "Sivilizatsiyalar chorrahasi", text: "Ko‘chmanchi dasht va o‘troq shahar madaniyatlari to‘qnashuvi." }
        ]
      },
      {
        years: "1224–1227",
        age: "62–65 yosh",
        stageName: "So‘nggi yurish va imperiya taqsimoti",
        image: "images/ChingizxanFinal.png",
        headline: "Imperiyani o‘g‘illariga uluslarga bo‘lib berishi",
        description:
          "Umrining oxirida Chingizxon ulkan saltanatni to‘rt o‘g‘li (Jo‘chi, Chig‘atoy, O‘qtoy, Tuli) o‘rtasida taqsimladi va G‘arbiy Sya davlatiga qarshi so‘nggi yurishga otlandi.",
        achievements: [
          "Imperiyaning barqarorligini saqlash uchun vorislik tizimini belgilab berdi.",
          "1227-yilda G‘arbiy Sya yurishi chog‘ida vafot etdi va maxfiy ravishda Burxon-Xaldun tog‘i etagiga dafn etildi."
        ],
        easterEggs: [
          { title: "«Mangu Tengri kuchi bilan»", text: "Chingizxon muhridagi mashhur shior." },
          { title: "Qumdagi o‘yma naqsh", text: "Vaqt o‘tishi bilan buyuk saltanatlar ham tarixga aylanishi falsafasi." },
          { title: "O‘yilgan tosh", text: "Yaso qonunlarining abadiy va buzilmas ekanligi ramzi." },
          { title: "Yig‘ilgan xarita", text: "Buyuk istilolar davrining yakuniga yetgani belgisi." }
        ]
      }
    ],
    stats: {
      military: 99,
      strategy: 95,
      scienceCulture: 65,
      diplomacy: 82,
      territorySize: 100
    },
    summaryPros: "Tarixdagi eng yirik quruqlik imperiyasi asoschisi, mukammal harbiy intizom va tezkor aloqa tizimi yaratuvchisi.",
    summaryLegacy: "Yevroosiyo savdo yo‘llarini yagona nazorat ostiga birlashtirdi va Yaso qonunlarini joriy qildi."
  },

  bobur: {
    id: "bobur",
    name: "Zahiriddin Muhammad Bobur",
    fullTitle: "Zahiriddin Muhammad Bobur (1483–1530)",
    color: "#10b981",
    centerCoords: [78.0081, 27.1767], // Agra (va Farg'ona)
    capital: "Andijon / Kobul / Agra",
    empireName: "Boburiylar imperiyasi",
    stages: [
      {
        years: "1494–1496",
        age: "11–13 yosh",
        stageName: "Bolalik va Farg‘ona taxtiga erta o‘tirish",
        image: "images/ZMuhammadB7-15.png",
        headline: "12 yoshida Farg‘ona hukmdoriga aylangan shahzoda",
        description:
          "Otasi Umarshayx Mirzo kutilmaganda vafot etgach, 12 yoshli Bobur Farg‘ona viloyati taxtiga o‘tirdi va bolalik o‘yinlari o‘rniga davlat boshqaruvi hamda saroy fitnalariga duch keldi.",
        achievements: [
          "Yoshligidan fors va turkiy adabiyotni chuqur o‘rgandi, she’r yozish va xattotlik sirlarini egalladi.",
          "Ot minish, qilichbozlik va tog‘li hududlarda harbiy yurish qilish ko‘nikmalarini o‘zlashtirdi.",
          "12 yoshida amakilari va tog‘alarining hujumlaridan Andijon poytaxtini muvaffaqiyatli himoya qildi."
        ],
        easterEggs: [
          { title: "Qorli Farg‘ona tog‘lari", text: "Bobur doimo sog‘inib eslagan ona yurti manzarasi." },
          { title: "Qoplon (Bobur) ramzi", text: "«Bobur» ismining ma’nosi — sher, yo‘lbars." },
          { title: "Andijon qal’asi chizmasi", text: "Yosh hukmdorning ilk mudofaa janglari kechgan shahar." },
          { title: "Yosh shahzoda qilichi", text: "Erta boshlangan mas’uliyat va jasorat timsoli." }
        ]
      },
      {
        years: "1503–1511",
        age: "20–28 yosh",
        stageName: "Yoshlik, sinovlar va Kobul davri",
        image: "images/ZMuhammadB20-30.jfif",
        headline: "Samarqand uchun kurash va yangi tayanch nuqtasi",
        description:
          "Bobur bobosi Amir Temur poytaxti Samarqandni uch marta egallashga harakat qildi, og‘ir mag‘lubiyat va sargardonliklarni boshdan kechirdi, ammo taslim bo‘lmay Kobulda mustahkam davlat tuzdi.",
        achievements: [
          "1504-yilda Kobulni egallab, tarqoq qo‘shinlarini qayta tikladi va o‘zini «Podshoh» deb e’lon qildi.",
          "«Xatti Boburiy» nomli maxsus alifbo ixtiro qilib, ilm va madaniyatga qo‘shgan hissasini ko‘rsatdi.",
          "Kobul atrofida mashhur «Bog‘i Vafo» kabi go‘zal bog‘lar barpo ettirdi."
        ],
        easterEggs: [
          { title: "Harbiy qarorgoh va qalam", text: "Ham jang maydonida, ham ijodda tinmagan shaxsiyat." },
          { title: "Tog‘ qal’asi", text: "Hindukush tog‘lari osha Kobulga qilingan mashaqqatli yurish." },
          { title: "Yozuv o‘rami", text: "«Xatti Boburiy» alifbosi va she’riy devonlar ramzi." },
          { title: "Qoplon dastali qilich", text: "Sargardonlik yillarida ham sinmagan temuriylar g‘ururi." }
        ]
      },
      {
        years: "1513–1526",
        age: "30–43 yosh",
        stageName: "Yuksalish: Panipat g‘alabasi va Buyuk imperiya",
        image: "images/ZMuhammadBPrime.png",
        headline: "Hindistonda uch asrlik sulolaga asos solinishi",
        description:
          "Bobur harbiy taktikada o‘tsochar qurollar (to‘p va miltiq) hamda «to‘lg‘ama» usulini mohirona qo‘llab, o‘zidan bir necha barobar katta qo‘shinlarni yengdi.",
        achievements: [
          "1526-yilda Panipat jangida Dehli sultoni Ibrohim Lo‘diyni mag‘lub etib, Boburiylar imperiyasiga asos soldi.",
          "1527-yilda Kanva jangida yirik Hind knyazlari ittifoqi ustidan hal qiluvchi g‘alaba qozondi.",
          "Agra va Dehlini poytaxt qilib, mamlakatda savdo, soliq va pochta tizimini tartibga soldi."
        ],
        easterEggs: [
          { title: "Lahor, Dehli va Agra xaritasi", text: "Yangi barpo etilgan buyuk saltanatning asosiy markazlari." },
          { title: "Fil tasvirli taxt", text: "Hindiston zaminidagi oliy hokimiyat ramzi." },
          { title: "Panipat yozuvi", text: "1526-yilgi tarixiy burilish nuqtasiga ishora." },
          { title: "Tovus patlari", text: "Boburiylar saroyining hashamati va san’at homiyligi." }
        ]
      },
      {
        years: "1528–1530",
        age: "45–47 yosh",
        stageName: "So‘nggi yillar va «Boburnoma»",
        image: "images/ZMuhammadBFinal.jfif",
        headline: "Shoh, shoir, olim va vatanga muhabbat timsoli",
        description:
          "Umrining so‘nggi yillarida Bobur bog‘lar barpo etish, ilm-fan homiyligi va jahon adabiyotining durdonasi — «Boburnoma» memuar asarini yakunlash bilan shug‘ullandi.",
        achievements: [
          "«Boburnoma» asarida Markaziy Osiyo, Afg‘oniston va Hindiston tarixi, tabiati va odamlarini aniq ilmiy asosda tasvirladi.",
          "«Mubayyin», «Aruz risolasi» kabi ilmiy va badiiy asarlar yaratdi.",
          "1530-yilda Agrada vafot etdi va vasiyatiga ko‘ra keyinchalik Kobuldagi «Bog‘i Bobur»ga ko‘chirildi."
        ],
        easterEggs: [
          { title: "Uzoqdagi Farg‘ona tog‘lari", text: "Umrining oxirigacha yuragida yashagan ona yurt sog‘inchi." },
          { title: "Shaxmat donasi", text: "Nozik aql-zakovat va davlat arbobi tafakkuri." },
          { title: "Chorbog‘ kanali va oq gul", text: "Bobur Hindistonda joriy etgan Markaziy Osiyo bog‘dorchilik madaniyati." },
          { title: "Yulduzli mis ko‘za", text: "Temuriylar ilmiy an’analari bilan bog‘liqlik ramzi." }
        ]
      }
    ],
    stats: {
      military: 92,
      strategy: 94,
      scienceCulture: 96,
      diplomacy: 89,
      territorySize: 90
    },
    summaryPros: "Sarkarda, shoir, qomusiy olim va 300 yildan ortiq hukmronlik qilgan Boburiylar sulolasi asoschisi.",
    summaryLegacy: "Jahon adabiyoti xazinasiga kirgan «Boburnoma» asari va Markaziy Osiyo–Hindiston madaniy sintezi."
  },

  ulugbek: {
    id: "ulugbek",
    name: "Mirzo Ulug‘bek",
    fullTitle: "Muhammad Tarag‘ay Mirzo Ulug‘bek (1394–1449)",
    color: "#38bdf8",
    centerCoords: [67.0056, 39.6748], // Samarqand rasadxonasi
    capital: "Samarqand",
    empireName: "Temuriylar (Movarounnahr)",
    stages: [
      {
        years: "1401–1409",
        age: "7–15 yosh",
        stageName: "Bolalik va ilm-fanga ilk qadamlar",
        image: "images/MirzoUlugbek7-15.jfif",
        headline: "Bobosi saroyida yulduzlar va kitoblarga oshno bo‘lgan bola",
        description:
          "Amir Temurning sevimli nabirasi bo‘lgan Ulug‘bek bolaligidan saroy kutubxonalari, olimlar suhbati va Marog‘a rasadxonasi qoldiqlari bilan tanishib, ilmga mehr qo‘ydi.",
        achievements: [
          "Arab va fors tillarini mukammal o‘rganib, Qozizoda Rumiy kabi ustozlardan matematika va astronomiya saboqlarini oldi.",
          "Armillyar sfera, usturlob (astrolyabiya) va sirkul kabi o‘lchov asboblaridan foydalanishni o‘rgandi.",
          "15 yoshida (1409-yilda) Movarounnahr hokimi etib tayinlanib, Samarqandni boshqarishga kirishdi."
        ],
        easterEggs: [
          { title: "Deraza ortidagi hilol oy", text: "Bolalikdan osmon jismlariga bo‘lgan cheksiz qiziqish." },
          { title: "Sirkul va chizg‘ich", text: "Geometriya va aniq hisob-kitoblarga ilk qadamlar." },
          { title: "Osmon globusi va usturlob", text: "Kelajakdagi buyuk astronomik kashfiyotlar darakchisi." },
          { title: "Samarqand panjarasi", text: "Temuriylar saroy muhiti va ilmiy an’analar." }
        ]
      },
      {
        years: "1414–1424",
        age: "20–30 yosh",
        stageName: "Yoshlik: Madrasalar va Samarqand ilmiy maktabi",
        image: "images/MirzoUlugbek20-30.png",
        headline: "Samarqandni Sharqning ilmiy akademiyasiga aylantirish",
        description:
          "Yosh hukmdor sifatida Ulug‘bek urushlardan ko‘ra ilm-fan va ma’rifatni ustuvor qo‘ydi, butun Sharqdan eng kuchli olimlarni Samarqandga to‘pladi.",
        achievements: [
          "1417–1420-yillarda Registon maydonida mashhur Ulug‘bek madrasasini qurdirdi (shuningdek Buxoro va G‘ijduvonda).",
          "G‘iyosiddin Jamshid Koshiy, Qozizoda Rumiy va Ali Qushchi kabi allomalarni birlashtirib, o‘z davrining akademiyasini yaratdi.",
          "1424-yilda Ko‘hak tepaligida noyob Ulug‘bek rasadxonasi qurilishini boshladi."
        ],
        easterEggs: [
          { title: "Registonning moviy gumbazlari", text: "Ilm-fan maskaniga aylangan Ulug‘bek madrasasi." },
          { title: "Rasadxona yoyi (sekstant)", text: "Qurilayotgan ulkan astronomik inshoot silueti." },
          { title: "Olimlar davrasi", text: "Samarqand ilmiy maktabining hamkorlikdagi tadqiqotlari." },
          { title: "Ikki globus", text: "Yer va osmon sferalarining birgalikda o‘rganilishi." }
        ]
      },
      {
        years: "1424–1447",
        age: "30–53 yosh",
        stageName: "Ilmiy cho‘qqi: «Ziji jadidi Ko‘ragoniy»",
        image: "images/MirzoUlugbekPrime.png",
        headline: "1018 ta yulduz jadvali va yil uzunligining aniq hisobi",
        description:
          "Ulug‘bek rasadxonasidagi ulkan 40 metrli sekstant yordamida insoniyat tarixidagi eng aniq astronomik kuzatuvlar o‘tkazildi.",
        achievements: [
          "1018 ta qo‘zg‘almas yulduzning koordinatalari jamlangan «Ziji jadidi Ko‘ragoniy» asarini yaratdi.",
          "Yulduz yili uzunligini 365 kun 6 soat 10 daqiqa 8 soniya deb hisobladi (hozirgi zamonaviy hisobdan atigi 58 soniya farq qiladi).",
          "Trigonometriya sohasida sinus va tangens jadvallarini o‘ta yuqori aniqlikda tuzib chiqdi."
        ],
        easterEggs: [
          { title: "40 metrli marmar sekstant", text: "O‘rta asrlarning eng yirik va aniq astronomik asbobi." },
          { title: "1018 yulduz xaritasi", text: "Zamonaviy teleskoplarsiz tuzilgan mukammal osmon katalogi." },
          { title: "Trigonometrik jadvallar", text: "Matematika tarixida inqilob qilgan aniq hisoblar." },
          { title: "Ali Qushchi shogirdligi", text: "Ilmiy merosni keyingi avlodlarga yetkazgan sodiq shogird." }
        ]
      },
      {
        years: "1447–1449",
        age: "53–55 yosh",
        stageName: "So‘nggi yillar va abadiy shuhrat",
        image: "images/MirzoUlugbekFInal.png",
        headline: "Siyosiy ziddiyatlar va ilm yo‘lidagi fidoiylik",
        description:
          "Otasi Shohrux Mirzo vafotidan so‘ng Ulug‘bek Temuriylar taxti uchun kurashga tortildi. Siyosiy fitnalar oqibatida fojiali halok bo‘lsa-da, uning ilmiy merosi butun dunyoga tarqaldi.",
        achievements: [
          "1447-yilda Temuriylar davlatining oliy hukmdori bo‘ldi.",
          "1449-yilda fojiali vafot etgach, shogirdi Ali Qushchi «Ziji jadidi Ko‘ragoniy» qo‘lyozmasini saqlab qolib, Istanbul va Yevropaga yetkazdi.",
          "Oydagi kraterlardan biri hamda kichik sayyora buyuk o‘zbek olimi sharafiga «Ulug‘bek» nomi bilan atalgan."
        ],
        easterEggs: [
          { title: "Saqlab qolingan Zij qo‘lyozmasi", text: "Ali Qushchi tomonidan omon saqlangan bebaho ilmiy xazina." },
          { title: "Samarqand kechasi", text: "Olimning so‘nggi kunlari kechgan qadimiy shahar osmoni." },
          { title: "To‘xtab qolgan soat/usturlob", text: "Olim hayotining fojiali yakuni, ammo ilmning abadiyligi." },
          { title: "Yulduzli osmon", text: "Nomi abadiy yulduzlar orasida qolgan sulton-olim." }
        ]
      }
    ],
    stats: {
      military: 68,
      strategy: 76,
      scienceCulture: 100,
      diplomacy: 84,
      territorySize: 75
    },
    summaryPros: "Buyuk astronom, matematik, ma’rifatparvar hukmdor va o‘rta asrlarning eng aniq rasadxonasi asoschisi.",
    summaryLegacy: "«Ziji jadidi Ko‘ragoniy» yulduzlar jadvali, Registon madrasasi va jahon astronomiyasi rivojiga qo‘shilgan ulkan hissa."
  }
};

// Векторная карта: данные по эпохам и территориям (1206–1530)
const MAP_EVENTS = [
  {
    year: 1206,
    rulerId: "chingiz",
    title: "1206-yil: Mo‘g‘ullar imperiyasining tashkil topishi",
    region: "Onon daryosi va Qoraqurum",
    coords: [102.84, 47.19],
    radius: 36,
    desc: "Buyuk Qurultoyda Temuchin Chingizxon deb e’lon qilindi va ko‘chmanchi qabilalar yagona imperiyaga birlashtirildi."
  },
  {
    year: 1220,
    rulerId: "chingiz",
    title: "1219–1221-yillar: Movarounnahr yurishi",
    region: "Buxoro, Samarqand, Urganch",
    coords: [64.42, 39.77],
    radius: 52,
    desc: "Chingizxon qo‘shinlari O‘tror, Buxoro va Samarqandni egallab, Markaziy Osiyoni imperiya tarkibiga qo‘shdi."
  },
  {
    year: 1370,
    rulerId: "temur",
    title: "1370-yil: Temuriylar davlatining barpo etilishi",
    region: "Samarqand va Movarounnahr",
    coords: [66.97, 39.65],
    radius: 40,
    desc: "Amir Temur Movarounnahrda tarqoqlikka barham berib, Samarqandni qudratli saltanat poytaxtiga aylantirdi."
  },
  {
    year: 1402,
    rulerId: "temur",
    title: "1395–1402-yillar: Saltanatning eng keng hududi",
    region: "Eron, Hindiston, Kavkaz, Anqara",
    coords: [51.38, 35.68],
    radius: 68,
    desc: "Oltin O‘rda, Dehli sultonligi va Usmonlilar ustidan qozonilgan g‘alabalardan so‘ng Temuriylar saltanati o‘z cho‘qqisiga chiqdi."
  },
  {
    year: 1428,
    rulerId: "ulugbek",
    title: "1420–1447-yillar: Samarqand ilmiy va madaniy markazi",
    region: "Samarqand va Buxoro",
    coords: [67.00, 39.67],
    radius: 35,
    desc: "Mirzo Ulug‘bek davrida Samarqand dunyoning eng yirik astronomiya va matematika markaziga aylandi."
  },
  {
    year: 1504,
    rulerId: "bobur",
    title: "1504-yil: Kobulning egallanishi",
    region: "Kobul (Afg‘oniston)",
    coords: [69.20, 34.55],
    radius: 34,
    desc: "Farg‘ona va Samarqand uchun kurashlardan so‘ng Bobur Kobulni egallab, yangi davlatga asos soldi."
  },
  {
    year: 1526,
    rulerId: "bobur",
    title: "1526–1530-yillar: Boburiylar imperiyasi (Hindiston)",
    region: "Dehli, Agra va Lahor",
    coords: [78.00, 27.17],
    radius: 58,
    desc: "Panipat jangidagi g‘alabadan so‘ng Zahiriddin Muhammad Bobur Shimoliy Hindistonni birlashtirib, buyuk imperiya tuzdi."
  }
];

// Тест из 5 вопросов строго по материалам предыдущих страниц
const QUIZ_QUESTIONS = [
  {
    question: "1. Amir Temur bolalik yillarida (7–15 yosh) qaysi asosiy harbiy ko‘nikmalarni mukammal egallagan?",
    options: [
      "Dengiz kemalarini boshqarish va xarita chizish",
      "Mohir chavandozlik, ot ustida kamondan o‘q uzish va qilichbozlik",
      "Rasadxona qurish va yulduzlar jadvalini tuzish",
      "To‘p va miltiq quyish texnologiyasi"
    ],
    correctIndex: 1
  },
  {
    question: "2. Chingizxon 1206-yildagi Buyuk Qurultoydan so‘ng qo‘shinni qanday tizim asosida tashkil etgan?",
    options: [
      "O‘nlik, yuzlik, minglik va tumanlik (10 000) tizimi asosida",
      "Faqat piyoda askarlar va fil qo‘shinlari asosida",
      "Har bir shahar alohida mustaqil bo‘lishi asosida",
      "Yollanma dengizchilar asosida"
    ],
    correctIndex: 0
  },
  {
    question: "3. Zahiriddin Muhammad Bobur 1526-yilda qaysi mashhur jangda g‘alaba qozonib, Boburiylar imperiyasiga asos soldi?",
    options: [
      "Anqara jangida",
      "Loy jangida",
      "Panipat jangida",
      "O‘tror jangida"
    ],
    correctIndex: 2
  },
  {
    question: "4. Mirzo Ulug‘bekning «Ziji jadidi Ko‘ragoniy» asarida nechta qo‘zg‘almas yulduzning koordinatalari jamlangan?",
    options: [
      "500 ta yulduz",
      "1018 ta yulduz",
      "2500 ta yulduz",
      "120 ta yulduz"
    ],
    correctIndex: 1
  },
  {
    question: "5. Mirzo Ulug‘bekning fojiali vafotidan so‘ng uning ilmiy qo‘lyozmalarini qaysi sodiq shogirdi saqlab qolgan?",
    options: [
      "Alisher Navoiy",
      "Ali Qushchi",
      "Ibrohim Lo‘diy",
      "To‘xtamishxon"
    ],
    correctIndex: 1
  }
];