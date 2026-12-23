// Matn, rasm va linklar shu faylda. slides: img/<id>-1.jpg ... img/<id>-N.jpg
const PROJECTS = [
  { id: "jarvis", n: 4, title: "JARVIS", cat: "ai", featured: true,
    about: "O'zbekcha gapiradigan shaxsiy yordamchi. Kompyuterda buyruq bajaradi, ekranni ko'radi, Telegram orqali ham ishlaydi.",
    stack: ["Python", "FastAPI", "Three.js", "Telegram"], note: "Hamkorlikda" },

  { id: "acp", n: 6, title: "ACP Cargo", cat: "web", featured: true, url: "https://acpcargo.com/",
    about: "Yuk birjasi: yuk egalari, tashuvchilar va ekspeditorlar yuk hamda bo'sh mashinalarni joylab, bir-birini topadi. Reytinglar, tariflar, iOS va Android ilovasi.", stack: ["Web", "iOS", "Android"],
    captions: ["Bosh sahifa", "Jonli yuklar qidiruvi", "Tariflar", "Platforma imkoniyatlari", "Rol tanlab ro'yxatdan o'tish", "Kimlar uchun va statistika"] },

  { id: "shop", n: 4, title: "Yagona Ta'minot", cat: "web", url: "https://yagona-taminot.vercel.app",
    about: "Mebel va texnika internet-do'koni: ko'p pog'onali katalog, savat va admin panel.", stack: ["Next.js", "Prisma", "Tailwind"] },
  { id: "vernier", n: 4, title: "Vernier", cat: "web",
    about: "Grafik va savdo terminali: o'z chart dvigateli, indikatorlar, screener, paper trading. Ma'lumotlar simulyatsiya.", stack: ["Next.js", "React", "TypeScript"] },
  { id: "quran", n: 2, title: "Nur Qur'on", cat: "web",
    about: "Qur'on ta'lim va tilovat ilovasi: alifbo, tajvid, namoz vaqtlari, AI yordamchi.", stack: ["Flutter", "Dart"] },
  { id: "erp", n: 2, title: "Teplitsa ERP", cat: "web", url: "https://orenburg.vercel.app",
    about: "Issiqxona xo'jaligi uchun boshqaruv tizimi.", stack: ["Web", "Vercel"] },
  { id: "course", n: 2, title: "Trading kursi", cat: "web", url: "https://trad-zeta.vercel.app",
    about: "Treyding o'quv kursi uchun landing sahifa.", stack: ["React", "Vercel"] },

  { id: "minar", n: 4, title: "Minar Academy", cat: "web", note: "Jamoaviy",
    about: "7-14 yoshli IT o'quvchilari uchun gamifikatsiyalangan kabinet: kurslar, vazifalar, reyting, coinlar.", stack: ["React", "TypeScript", "Vite"] },
  { id: "admin", n: 3, title: "Univibe admin panel", cat: "web", note: "Jamoaviy",
    about: "Mahsulot, ombor kirimi, kategoriya va foydalanuvchilarni boshqarish paneli.", stack: ["React", "Redux Toolkit", "Tailwind"] },
  { id: "book", n: 4, title: "Kitob do'koni CRM", cat: "web",
    about: "Kitoblar, foydalanuvchilar va sotuvlarni boshqarish dashboardi.", stack: ["React", "Vite", "Tailwind"] },

  { id: "atlas", n: 3, title: "ATLAS PC Agent", cat: "ai",
    about: "Telegramdan topshiriq olib Windows kompyuterida bajaradigan agent. Xavfli amallar tasdiq so'raydi.", stack: ["TypeScript", "Fastify", "Playwright", "C#"] },
  { id: "hamroh", n: 3, title: "Hamroh", cat: "ai",
    about: "Claude Code ustidagi shaxsiy agent: Telegram boshqaruvi, xotira va tasdiqlash kodi.", stack: ["Node.js", "Claude Code", "MCP"] },
  { id: "userbot", n: 3, title: "Telegram AI userbot", cat: "ai",
    about: "Bir nechta akkountda ishlaydigan assistant: tabiiy tildagi buyruqlarni bajaradi.", stack: ["Python", "MTProto", "Claude API"] },
  { id: "anonim", n: 2, title: "Anonim xabar boti", cat: "ai",
    about: "Shaxsiy havola orqali anonim xabar qabul qilish va javob berish.", stack: ["Python", "aiogram", "SQLite", "Node.js varianti"] },

  { id: "mafia", n: 3, title: "Mafia o'yin boti", cat: "ai",
    about: "Telegram guruhlarida Mafia o'yinini o'tkazadi: rollar, tun va kun bosqichlari, ovoz berish, statistika.", stack: ["Python", "python-telegram-bot"] },
  { id: "nazorat", n: 1, title: "Telegram nazorat boti", cat: "ai",
    about: "Telegram Business ulanishi orqali kelgan xabarlarni kuzatib, egasiga yetkazadi.", stack: ["Python", "Telegram Business API"] },

  { id: "trade", n: 4, title: "AI Trading Agent", cat: "trading", note: "Jamoaviy",
    about: "MetaTrader 5 uchun ko'p rolli agent: tahlil, signal, risk, ijro va o'rganish.", stack: ["Python", "MT5", "Claude", "Docker"] },
  { id: "aureus", n: 4, title: "Aureus", cat: "trading",
    about: "Oltin savdosi uchun ko'p agentli ish stoli: agentlar, strategiya laboratoriyasi, risk nazorati.", stack: ["Python", "MT5", "JavaScript"] },
  { id: "xau", n: 5, title: "XAU ICT Agent", cat: "trading",
    about: "ICT modelidagi XAUUSD agenti: lokal dashboard va MCP server.", stack: ["Python", "FastAPI", "MCP"] },
  { id: "ustec", n: 3, title: "USTEC ICT Agent", cat: "trading",
    about: "Nasdaq indeksi uchun backtest va demo savdo agenti.", stack: ["Python", "MT5", "pytest"] },

  { id: "reels", n: 4, title: "Indicator Pro reels", cat: "video",
    about: "Kod bilan yig'ilgan vertikal reklama videolari, ovozlashtirish bilan.", stack: ["Python", "FFmpeg", "TTS"] },
];
