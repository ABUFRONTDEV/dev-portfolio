// Konsept (namuna) loyihalar.
const CONCEPTS = [
 {
  "id": "dentacare",
  "n": 3,
  "title": "DentaCare",
  "cat": "web",
  "note": "Konsept",
  "about": "Stomatologiya klinikasi sayti va bemorlar CRM: onlayn yozilish, shifokor jadvali, to'lovlar.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Xizmatlar",
   "Qabul CRM"
  ],
  "url": "demo/dentacare.html"
 },
 {
  "id": "uyjoy",
  "n": 3,
  "title": "Manzil Estate",
  "cat": "web",
  "note": "Konsept",
  "about": "Ko'chmas mulk platformasi: e'lonlar, filtr, agentlar paneli va so'rovlar CRM.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Kolleksiya",
   "Bitimlar CRM"
  ],
  "url": "demo/uyjoy.html"
 },
 {
  "id": "oshxona",
  "n": 3,
  "title": "Saffron",
  "cat": "web",
  "note": "Konsept",
  "about": "Restoran sayti: menyu, stol band qilish, buyurtmalar paneli.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Menyu",
   "Zal va oshxona paneli"
  ],
  "url": "demo/oshxona.html"
 },
 {
  "id": "oquvmarkaz",
  "n": 3,
  "title": "Bilim Academy",
  "cat": "web",
  "note": "Konsept",
  "about": "O'quv markazi sayti va CRM: kurslar, guruhlar, davomat, to'lov eslatmalari.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Kurslar",
   "O'quvchilar CRM"
  ],
  "url": "demo/oquvmarkaz.html"
 },
 {
  "id": "avtoservis",
  "n": 3,
  "title": "Motor Pro",
  "cat": "web",
  "note": "Konsept",
  "about": "Avtoservis: onlayn navbat, ish buyurtmalari, ehtiyot qism ombori.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Narxlar",
   "Ish buyurtmalari"
  ],
  "url": "demo/avtoservis.html"
 },
 {
  "id": "mehmonxona",
  "n": 3,
  "title": "Silk Stay",
  "cat": "web",
  "note": "Konsept",
  "about": "Butik mehmonxona: xona bron qilish va resepshn admin paneli.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Xonalar",
   "Bandlik jadvali"
  ],
  "url": "demo/mehmonxona.html"
 },
 {
  "id": "fitzone",
  "n": 3,
  "title": "FitZone",
  "cat": "web",
  "note": "Konsept",
  "about": "Fitnes klub: abonement, trenerlar jadvali, a'zolar CRM.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Tariflar",
   "A'zolar paneli"
  ],
  "url": "demo/fitzone.html"
 },
 {
  "id": "logistika",
  "n": 3,
  "title": "RoadHub",
  "cat": "web",
  "note": "Konsept",
  "about": "Yuk tashish kompaniyasi: reyslar, haydovchilar, hujjatlar paneli.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Yukni kuzatish",
   "Reys holati",
   "Dispetcher paneli"
  ],
  "url": "demo/logistika.html"
 },
 {
  "id": "gulshop",
  "n": 3,
  "title": "Lola & Co",
  "cat": "web",
  "note": "Konsept",
  "about": "Gul do'koni: katalog, yetkazib berish va buyurtmalar admini.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Bosh sahifa",
   "Katalog",
   "Yetkazishlar paneli"
  ],
  "url": "demo/gulshop.html"
 },
 {
  "id": "qurilish",
  "n": 3,
  "title": "Poydevor",
  "cat": "web",
  "note": "Konsept",
  "about": "Qurilish materiallari do'koni: katalog, kalkulyator, ombor va sotuv CRM.",
  "stack": [
   "React",
   "Node.js",
   "PostgreSQL"
  ],
  "captions": [
   "Kalkulyator",
   "Katalog",
   "Ombor va sotuv"
  ],
  "url": "demo/qurilish.html"
 },
 {
  "id": "ag-sales",
  "n": 3,
  "title": "Sotuv agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Leadlarni saralaydi, birinchi xabarni yozadi va CRM'ni yangilaydi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Lead pipeline",
   "Shaxsiy xatlar",
   "Haftalik natija"
  ]
 },
 {
  "id": "ag-support",
  "n": 3,
  "title": "Support agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Mijoz savollariga bilim bazasidan javob beradi, murakkabini operatorga uzatadi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Jonli suhbatlar",
   "Bilim bazasi",
   "Natijalar"
  ]
 },
 {
  "id": "ag-hr",
  "n": 3,
  "title": "HR skrining agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Rezyumelarni talab bo'yicha saralab, suhbat savollarini tayyorlaydi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Top nomzodlar",
   "Nomzod tahlili",
   "Suhbat jadvali"
  ]
 },
 {
  "id": "ag-content",
  "n": 3,
  "title": "Kontent agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Haftalik kontent reja, post matni va ssenariy yaratadi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Kontent taqvimi",
   "Post ko'rinishi",
   "Reels ssenariysi"
  ]
 },
 {
  "id": "ag-buh",
  "n": 3,
  "title": "Buxgalter agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Cheklarni o'qib kirim-chiqimni yozadi va oylik hisobot beradi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Chek o'qish",
   "Kirim-chiqim daftari",
   "Oylik hisobot"
  ]
 },
 {
  "id": "ag-devops",
  "n": 3,
  "title": "DevOps agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Server holatini kuzatadi, xatoni topib tuzatish taklif qiladi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Muammoni topish",
   "Metrikalar",
   "Ruxsatlar"
  ]
 },
 {
  "id": "ag-travel",
  "n": 3,
  "title": "Sayohat agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Byudjetga mos marshrut, chipta va mehmonxona variantlarini yig'adi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Sayohat xulosasi",
   "Kunlik marshrut",
   "Parvoz tanlash"
  ]
 },
 {
  "id": "ag-study",
  "n": 3,
  "title": "Repetitor agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Darslikdan savol tuzadi, xatoni tushuntiradi, natijani kuzatadi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Test",
   "Tushuntirish",
   "O'rganish yo'li"
  ]
 },
 {
  "id": "ag-legal",
  "n": 3,
  "title": "Shartnoma agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Shartnomadagi xavfli bandlarni belgilab, o'zgartirish taklif qiladi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Xavfli bandlar",
   "Yangi tahrir",
   "Xulosa"
  ]
 },
 {
  "id": "ag-market",
  "n": 3,
  "title": "Bozor tahlil agenti",
  "cat": "ai",
  "note": "Konsept",
  "about": "Raqobatchi narxlarini kuzatib, haftalik xulosa yuboradi.",
  "stack": [
   "Python",
   "Claude API",
   "MCP"
  ],
  "captions": [
   "Jonli kuzatuv",
   "Narx taqqoslash",
   "Haftalik xulosa"
  ]
 },
 {
  "id": "app-budget",
  "n": 3,
  "title": "Hamyon",
  "cat": "app",
  "note": "Konsept",
  "about": "Shaxsiy moliya: xarajatlar, byudjet va maqsadlar.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Balans",
   "Amallar",
   "Tahlil"
  ]
 },
 {
  "id": "app-water",
  "n": 3,
  "title": "Suv+",
  "cat": "app",
  "note": "Konsept",
  "about": "Suv ichish va sog'lom odatlar kuzatuvchisi.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Bugungi suv",
   "Qo'shish",
   "Haftalik"
  ]
 },
 {
  "id": "app-taxi",
  "n": 3,
  "title": "Yo'lda",
  "cat": "app",
  "note": "Konsept",
  "about": "Taksi chaqirish: tarif tanlash, haydovchi kuzatuvi.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Manzil tanlash",
   "Tarif",
   "Haydovchi yo'lda"
  ]
 },
 {
  "id": "app-food",
  "n": 3,
  "title": "Lazzat",
  "cat": "app",
  "note": "Konsept",
  "about": "Ovqat yetkazib berish: menyu, savat, buyurtma holati.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Menyu",
   "Taom",
   "Buyurtma yo'lda"
  ]
 },
 {
  "id": "app-fit",
  "n": 3,
  "title": "Qadam",
  "cat": "app",
  "note": "Konsept",
  "about": "Mashq rejasi, qadam hisoblagich va natijalar.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Faollik",
   "Mashq",
   "Progress"
  ]
 },
 {
  "id": "app-lang",
  "n": 3,
  "title": "So'zla",
  "cat": "app",
  "note": "Konsept",
  "about": "Til o'rganish: kartochkalar, takrorlash va seriya.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Kartochka",
   "Dars",
   "Reyting"
  ]
 },
 {
  "id": "app-clinic",
  "n": 3,
  "title": "Shifo",
  "cat": "app",
  "note": "Konsept",
  "about": "Shifokorga yozilish, dori eslatmasi va tahlil natijalari.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Qabul",
   "Dori jadvali",
   "Tahlil natijasi"
  ]
 },
 {
  "id": "app-event",
  "n": 3,
  "title": "To'yxona",
  "cat": "app",
  "note": "Konsept",
  "about": "Tadbir rejasi: mehmonlar, byudjet va ijrochilar.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Tadbir",
   "Mehmonlar",
   "Byudjet"
  ]
 },
 {
  "id": "app-home",
  "n": 3,
  "title": "Uy Usta",
  "cat": "app",
  "note": "Konsept",
  "about": "Santexnik, elektrik va tozalash xizmatini chaqirish.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Xizmat tanlash",
   "Ustalar",
   "Buyurtma"
  ]
 },
 {
  "id": "app-read",
  "n": 3,
  "title": "Mutolaa",
  "cat": "app",
  "note": "Konsept",
  "about": "Kitob o'qish kuzatuvi, iqtiboslar va challenge.",
  "stack": [
   "Flutter",
   "Dart",
   "Firebase"
  ],
  "captions": [
   "Javon",
   "Mutolaa",
   "Statistika"
  ]
 },
 {
  "id": "bot-navbat",
  "n": 3,
  "title": "Navbat boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Sartaroshxona va salonlar uchun onlayn navbat.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Chatda yozilish",
   "Vaqt tanlash (Mini App)",
   "Usta kun jadvali"
  ]
 },
 {
  "id": "bot-dokon",
  "n": 3,
  "title": "Do'kon boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Telegram ichida katalog, savat va to'lov.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Do'kon chatda",
   "Katalog (Mini App)",
   "Sotuvchi paneli"
  ]
 },
 {
  "id": "bot-quiz",
  "n": 3,
  "title": "Viktorina boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Guruhlarda bilim bellashuvi va reyting.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Guruhda savol",
   "Jonli o'yin",
   "Reyting"
  ]
 },
 {
  "id": "bot-eslatma",
  "n": 3,
  "title": "Eslatma boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Oddiy matndan vaqtli eslatma yaratadi.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Oddiy gap bilan",
   "Kalendar",
   "Takrorlanadigan"
  ]
 },
 {
  "id": "bot-valyuta",
  "n": 3,
  "title": "Kurs boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Valyuta kursi, konvertatsiya va narx signali.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Kurs so'rash",
   "Grafik",
   "Signallar"
  ]
 },
 {
  "id": "bot-hr",
  "n": 3,
  "title": "Anketa boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Ishga ariza qabul qilib, HR guruhiga yuboradi.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Anketa boshlash",
   "Forma (Mini App)",
   "HR guruhiga karta"
  ]
 },
 {
  "id": "bot-dostavka",
  "n": 3,
  "title": "Yetkazish boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Kuryerlar uchun buyurtma taqsimlash va kuzatuv.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Yangi buyurtma",
   "Kuryer xaritasi",
   "Smena hisoboti"
  ]
 },
 {
  "id": "bot-kurs",
  "n": 3,
  "title": "Kurs sotish boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Darslarni bosqichma-bosqich ochadi, to'lovni tekshiradi.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Tarif va to'lov",
   "Darslar (Mini App)",
   "Muallif statistikasi"
  ]
 },
 {
  "id": "bot-murojaat",
  "n": 3,
  "title": "Murojaat boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Mahalla va ofis murojaatlarini raqamlab kuzatadi.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Murojaat yuborish",
   "Holatni kuzatish",
   "Mas'ul paneli"
  ]
 },
 {
  "id": "bot-ai",
  "n": 3,
  "title": "AI yordamchi boti",
  "cat": "bot",
  "note": "Konsept",
  "about": "Matn, tarjima va ovozli xabarni tushunadigan yordamchi.",
  "stack": [
   "Python",
   "aiogram",
   "SQLite"
  ],
  "captions": [
   "Matn yozish",
   "Ovozli xabar",
   "Rejimlar"
  ]
 }
];
