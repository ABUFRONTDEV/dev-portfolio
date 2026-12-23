// Konsept (namuna) loyihalar: gen.mjs yaratgan.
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
   "Bemorlar CRM"
  ]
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
   "E'lonlar",
   "Agent paneli"
  ]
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
   "Buyurtmalar paneli"
  ]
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
  ]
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
   "Xizmatlar",
   "Ish buyurtmalari"
  ]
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
   "Resepshn paneli"
  ]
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
   "Abonementlar",
   "A'zolar CRM"
  ]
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
   "Bosh sahifa",
   "Yo'nalishlar",
   "Reyslar paneli"
  ]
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
   "Guldastalar",
   "Buyurtmalar admini"
  ]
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
   "Bosh sahifa",
   "Mahsulotlar",
   "Sotuv CRM"
  ]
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Topshiriq va natija",
   "Ish jarayoni",
   "Vositalar va ruxsatlar"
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
   "Bosh ekran",
   "So'nggi amallar",
   "Oylik tahlil"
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
   "Bosh ekran",
   "Bugungi ichimliklar",
   "Haftalik natija"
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
   "Bosh ekran",
   "Safarlar tarixi",
   "Xarajatlar"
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
   "Bosh ekran",
   "Savatcha",
   "Buyurtmalarim"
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
   "Bosh ekran",
   "Mashqlar",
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
   "Bosh ekran",
   "Bugungi so'zlar",
   "Natijalar"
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
   "Bosh ekran",
   "Dori jadvali",
   "Ko'rsatkichlar"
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
   "Bosh ekran",
   "Vazifalar",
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
   "Bosh ekran",
   "Ustalar",
   "Buyurtmalar"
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
   "Bosh ekran",
   "Javonim",
   "O'qish statistikasi"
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
   "Xizmat tanlash",
   "Vaqt tanlash",
   "Tasdiq"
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
   "Katalog",
   "Savat",
   "Holat"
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
   "O'yin",
   "Javob",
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
   "Yaratish",
   "Ro'yxat",
   "Eslatish"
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
   "Kurs",
   "Konvertor",
   "Signal"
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
   "Boshlash",
   "Anketa",
   "Qabul"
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
   "Yo'lda",
   "Hisobot"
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
   "Tariflar",
   "To'lov",
   "Dars"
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
   "Turi",
   "Yuborish",
   "Holat"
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
   "Matn",
   "Tarjima",
   "Ovoz"
  ]
 }
];
