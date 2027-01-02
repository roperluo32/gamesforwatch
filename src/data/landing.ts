import { GAMEHUB_TRACK_ID, getAppStoreUrl } from "~/lib/app-store";

export type LandingLocale =
  | "zh-CN"
  | "en"
  | "ja"
  | "ko"
  | "fr"
  | "de"
  | "es"
  | "pt"
  | "ru";

export interface LandingFeaturedCategory {
  badge: string;
  title: string;
  description: string;
  games: Array<{ label: string; href: string }>;
}

export interface LandingFeaturedCatalog {
  eyebrow: string;
  title: string;
  lead: string;
  categories: LandingFeaturedCategory[];
  downloadLabel: string;
  links: Array<{ label: string; href: string }>;
}

export interface LandingCopy {
  lang: LandingLocale;
  title: string;
  description: string;
  url: string;
  featuredCatalog?: LandingFeaturedCatalog;
  nav: Array<{ title: string; url: string }>;
  languages: Array<{
    title: string;
    url: string;
    locale: LandingLocale;
    active?: boolean;
  }>;
  eyebrow: string;
  heroTitle: string;
  heroLead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  heroSupport: string[];
  appStoreUrl: string;
  availability: string;
  trustBadges: string[];
  socialProof: Array<{ value: string; label: string }>;
  proofTitle: string;
  proofLead: string;
  proofItems: Array<{ title: string; description: string }>;
  marquee: string[];
  reasonsTitle: string;
  reasonsLead: string;
  reasons: Array<{ title: string; description: string; icon: string }>;
  scenariosTitle: string;
  scenariosLead: string;
  scenarios: Array<{ title: string; description: string; label: string }>;
  experienceTitle: string;
  experienceLead: string;
  experience: Array<{ platform: string; title: string; points: string[] }>;
  galleryTitle: string;
  galleryLead: string;
  watchGalleryTitle: string;
  watchGalleryLead: string;
  iosGalleryTitle: string;
  iosGalleryLead: string;
  faqTitle: string;
  faqLead: string;
  faqs: Array<{ question: string; answer: string }>;
  closingTitle: string;
  closingLead: string;
  closingSupport: string[];
  footer: string;
}

export const appStoreUrl = getAppStoreUrl(GAMEHUB_TRACK_ID);

const currentAppVersion = "1.7.2";

export const localeAlternates = [
  { hreflang: "en", path: "/" },
  { hreflang: "zh-CN", path: "/zh/" },
  { hreflang: "ja", path: "/ja/" },
  { hreflang: "ko", path: "/ko/" },
  { hreflang: "fr", path: "/fr/" },
  { hreflang: "de", path: "/de/" },
  { hreflang: "es", path: "/es/" },
  { hreflang: "pt", path: "/pt/" },
  { hreflang: "ru", path: "/ru/" },
] as const;

const localeLanguages = (active: LandingLocale) => [
  { title: "EN", url: "/", locale: "en", active: active === "en" },
  { title: "中文", url: "/zh/", locale: "zh-CN", active: active === "zh-CN" },
  { title: "日本語", url: "/ja/", locale: "ja", active: active === "ja" },
  { title: "한국어", url: "/ko/", locale: "ko", active: active === "ko" },
  { title: "Fr", url: "/fr/", locale: "fr", active: active === "fr" },
  { title: "DE", url: "/de/", locale: "de", active: active === "de" },
  { title: "ES", url: "/es/", locale: "es", active: active === "es" },
  { title: "PT", url: "/pt/", locale: "pt", active: active === "pt" },
  { title: "RU", url: "/ru/", locale: "ru", active: active === "ru" },
];

export const zhCopy: LandingCopy = {
  lang: "zh-CN",
  title:
    "单机游戏大全 (GameHub 1.7.2) - 60+ 款 Apple Watch 离线小游戏合集 | 支持表盘小组件",
  description:
    "单机游戏大全（GameHub 1.7.2）内置 60+ 款专为 Apple Watch 定制的离线无广告小游戏：口袋钓鱼、吞噬黑洞、极速公路、猫咪叠叠消、口袋考古、塔防英雄、2048、俄罗斯方块等，支持表盘与桌面小组件一键开玩及全球排行榜。",
  url: "/zh/",
  nav: [
    { title: "热门游戏", url: "#featured-games" },
    { title: "1.7.2 新特性", url: "#gallery" },
    { title: "常见问题", url: "#faq" },
  ],
  languages: localeLanguages("zh-CN"),
  eyebrow: "60+ 款 watchOS 小游戏 · 表盘小组件一键秒开",
  heroTitle: "60+ 款真正把 Apple Watch 当主场的离线小游戏合集",
  heroLead:
    "1.7.2 全新升级：表盘与桌面小组件一键直达想玩的游戏，支持数码表冠微操、100% 离线无广告，以及 Game Center 日榜 / 周榜 / 总榜全球竞技。",
  ctaPrimary: "去 App Store 免费下载",
  ctaSecondary: "查看 1.7.2 实机画面",
  heroSupport: [
    "表盘/桌面小组件一秒开玩",
    "60+ 款手表离线小游戏",
    "Game Center 日榜/周榜/总榜",
  ],
  featuredCatalog: {
    eyebrow: "60+ 款完整阵容",
    title: "Apple Watch 上能玩什么？一个合集装齐 61 款热门玩法",
    lead: "不用在手表里装满十几个零散图标。GameHub 1.7.2 一次性收录街机、益智、三消、竞速、棋牌与收集养成等 61 款专门针对 watchOS 调优的小游戏。",
    categories: [
      {
        badge: "1.7.2 热门新游",
        title: "街机、钓鱼、黑洞与塔防",
        description:
          "支持数码表冠丝滑微操与全球排行榜比拼，抬腕一两分钟就能体验高爽感对局。",
        games: [
          { label: "口袋钓鱼", href: "/zh/games/pocket-fishing/" },
          { label: "吞噬黑洞", href: "/zh/games/hungry-hole/" },
          { label: "极速公路", href: "/zh/games/speed-road/" },
          { label: "塔防英雄", href: "/zh/games/tower-heroes/" },
          { label: "贪吃蛇2", href: "/zh/games/snake2/" },
        ],
      },
      {
        badge: "每日挑战 & 解压",
        title: "叠叠消、考古挖掘与跑酷",
        description:
          "既有每日两关高难度叠牌挑战，也有转动表冠刷出恐龙化石的收集乐趣。",
        games: [
          { label: "猫咪叠叠消", href: "/zh/games/cat-stack/" },
          { label: "口袋考古", href: "/zh/games/pocket-fossil/" },
          { label: "滚滚球", href: "/zh/games/rolling-ball/" },
          { label: "合成西红柿", href: "/zh/games/watermelon/" },
        ],
      },
      {
        badge: "经典耐玩神作",
        title: "脑力益智与棋牌博弈",
        description:
          "飞机、地铁无网环境下随时开局，进度双端自动同步，随时暂停无负担。",
        games: [
          { label: "2048", href: "/zh/games/game2048/" },
          { label: "俄罗斯方块", href: "/zh/games/tetris/" },
          { label: "数独", href: "/zh/games/sudoku/" },
          { label: "五子棋", href: "/zh/games/wuziqi/" },
          { label: "中国象棋", href: "/zh/games/xiangqi/" },
        ],
      },
    ],
    downloadLabel: "免费下载畅玩 60+ 款手表游戏",
    links: [
      { label: "浏览全部 61 款内置游戏", href: "/zh/games/" },
      { label: "Apple Watch 游戏推荐指南", href: "/zh/apple-watch-games/" },
      { label: "离线手表游戏专题", href: "/zh/offline-apple-watch-games/" },
    ],
  },
  appStoreUrl,
  availability: "已上架 App Store（v1.7.2），支持 Apple Watch + iPhone + iPad。",
  trustBadges: [
    "离线可玩",
    "零广告",
    "表盘/桌面小组件一键开玩",
    "60+ 款手表小游戏",
  ],
  socialProof: [
    { value: "61", label: "内置手表游戏" },
    { value: currentAppVersion, label: "当前版本" },
    { value: "0 广告", label: "纯净体验" },
  ],
  proofTitle: "1.7.2 重磅升级：把抬腕开玩的速度与耐玩度拉满",
  proofLead:
    "从表盘小组件一秒直达，到全球日榜/周榜/总榜竞技，每一项特性都围绕真实的 Apple Watch 碎片时间体验打磨。",
  proofItems: [
    {
      title: "表盘与桌面小组件 · 一秒开玩",
      description:
        "支持将任意喜爱的游戏固定到 Apple Watch 表盘/智能叠放或 iPhone 桌面小组件，轻点一下跳过菜单直接开局。",
    },
    {
      title: "Game Center 全球排行榜",
      description:
        "内置日榜（Daily）、周榜（Weekly）与总榜（All-Time），在吞噬黑洞、极速公路、口袋钓鱼、贪吃蛇竞技场与全球玩家同台冲榜。",
    },
    {
      title: "100% 离线畅玩 · 零广告",
      description:
        "地铁通勤、飞行模式、电梯等候无需 Wi-Fi 与手机连接，全程无弹窗和激励视频广告打断。",
    },
    {
      title: "数码表冠微操 + 触感反馈",
      description:
        "近 30 款游戏深度适配 Digital Crown 旋钮转向、蓄力抛竿与缩放棋盘，配合细腻震动反馈手感极佳。",
    },
    {
      title: "60+ 款精品持续扩充",
      description:
        "已收录 61 款覆盖 7 大品类的手表小游戏，10+ 款永久免费畅玩，其余全部支持免费试玩。",
    },
  ],
  marquee: [
    "口袋钓鱼",
    "吞噬黑洞",
    "极速公路",
    "猫咪叠叠消",
    "口袋考古",
    "塔防英雄",
    "滚滚球",
    "贪吃蛇竞技场",
    "2048",
    "俄罗斯方块",
  ],
  reasonsTitle: "为什么这类游戏更适合出现在 Apple Watch 上",
  reasonsLead:
    "它不是把手机游戏硬塞进手表，而是把短时、轻量、一秒就能通过表盘小组件启动的玩法放到你抬腕即达的屏幕上。",
  reasons: [
    {
      title: "小组件一键直达",
      description: "表盘复杂功能与智能叠放直接绑定常玩游戏，抬腕点一下立刻进局。",
      icon: "mdi:widgets-outline",
    },
    {
      title: "60+ 玩法百玩不腻",
      description:
        "从 30 秒反应街机到每日叠牌三消、钓鱼图鉴与化石博物馆，短局和长线收集兼顾。",
      icon: "mdi:cards-outline",
    },
    {
      title: "多端无缝协同",
      description:
        "Apple Watch 负责随时快玩，iPhone / iPad 负责大屏浏览图鉴与查看全球日榜/周榜/总榜。",
      icon: "mdi:devices",
    },
    {
      title: "离线省电不焦虑",
      description: "针对 OLED 表盘纯黑省电优化，飞行模式和地下铁全程满帧畅玩。",
      icon: "mdi:flash-outline",
    },
  ],
  scenariosTitle: "这些时刻，Apple Watch 游戏会比手机更顺手",
  scenariosLead:
    "当你只是想放松两分钟，又不想掏出手机刷停不下来的信息流时，抬腕一局刚刚好。",
  scenarios: [
    {
      label: "地铁与飞行",
      title: "无信号也能随时开局",
      description: "100% 离线运行，不耗流量不挑网络。",
    },
    {
      label: "排队等候",
      title: "表盘小组件一秒进入",
      description: "点一下小组件就能抛一竿鱼或来一局黑洞吞噬，轮到你立刻停下。",
    },
    {
      label: "工作学习间隙",
      title: "2 分钟清爽换脑",
      description: "零广告打扰，冲一次日榜高分迅速恢复专注。",
    },
  ],
  experienceTitle: "Apple Watch 负责抬腕秒开，iPhone 补全大屏排行与图鉴",
  experienceLead:
    "双端通过 iCloud 与 WatchConnectivity 同步最高分与图鉴进度，各司其职。",
  experience: [
    {
      platform: "watchOS",
      title: "表盘小组件 + 数码表冠微操",
      points: [
        "表盘与智能叠放小组件一键直达指定小游戏",
        "Digital Crown 旋转控向、瞄准、抛竿、缩放棋盘",
        "纯黑省电画面与 100% 离线单机架构",
      ],
    },
    {
      platform: "iPhone",
      title: "60+ 游戏全览与全球排行榜",
      points: [
        "桌面小组件同样支持一键秒开常玩游戏",
        "查看 Game Center 日榜、周榜、总榜全球排名",
        "在大屏上欣赏化石博物馆与 200+ 鱼类图鉴",
      ],
    },
  ],
  galleryTitle: "1.7.2 全新视觉与实机画面：60+ 小游戏一次看全",
  galleryLead:
    "直观预览 1.7.2 版本六大核心亮点：60+ 游戏阵容、桌面与表盘小组件一秒开玩、全新上线热门玩法、离线畅玩与全球排行榜竞技。",
  watchGalleryTitle: "Apple Watch 上的实机画面",
  watchGalleryLead: "专为手表小屏高对比度与表冠手感打造。",
  iosGalleryTitle: "iPhone 端排行榜与小组件体验",
  iosGalleryLead: "双端进度互通，随时冲刺日榜与周榜。",
  faqTitle: "常见问题",
  faqLead: "下载前最常关心的游戏数量、1.7.2 小组件、离线体验与免费规则说明。",
  faqs: [
    {
      question: "现在一共包含多少款 Apple Watch 小游戏？",
      answer:
        "截至最新的 1.7.2 版本，合集已内置 61 款（60+）可在 Apple Watch 上直接游玩的精品小游戏，涵盖街机动作、合成消除、益智解谜、运动竞速、反应挑战、棋牌博弈与休闲收集 7 大分类。",
    },
    {
      question: "1.7.2 版本有哪些重磅新功能与新游戏？",
      answer:
        "1.7.2 版本新增支持「表盘与桌面小组件一键开玩（Home & Watch Widgets · Tap to Play）」与「日榜/周榜/总榜全球排行榜」，并带来《塔防英雄》《口袋考古》《滚滚球》《猫咪叠叠消》《极速公路》《吞噬黑洞》《贪吃蛇竞技场》及 200+ 鱼种的《口袋钓鱼》等热门新游。",
    },
    {
      question: "怎么把小游戏放到 Apple Watch 表盘或智能叠放一键启动？",
      answer:
        "长按 Apple Watch 表盘或进入智能叠放添加小组件，选择 GameHub（单机游戏大全）并指定任意一款你常玩的游戏（如口袋钓鱼、2048 或猫咪叠叠消），之后抬腕轻点图标即可一秒直达游戏局内。",
    },
    {
      question: "没有网络、不带 iPhone 在身边也能玩吗？",
      answer:
        "完全可以。全部 60+ 款核心游戏均支持 100% 离线运行在 Apple Watch 本地，非常适合飞机飞行模式、地下地铁通勤和电梯等候场景；联网后最高分会自动同步至 Game Center 排行榜。",
    },
    {
      question: "目前支持哪些代表性游戏？",
      answer:
        "热门阵容包括：吞噬黑洞、口袋钓鱼、极速公路、猫咪叠叠消、口袋考古、塔防英雄、滚滚球、贪吃蛇竞技场、黑八台球、炮火对决、合成西红柿、2048、俄罗斯方块、数独、五子棋、中国象棋、围棋、国际象棋、推箱子、扫雷、打砖块、太空侵略者、黄金矿工等 61 款游戏。",
    },
    {
      question: "游戏免费吗？有没有广告？",
      answer:
        "App Store 免费下载，且全应用坚持零广告。内置 10 多款经典游戏永久免费无限畅玩，其余全部新游均提供免费试玩局数；如需解锁全部 60+ 款无限畅玩，可自由选择一次性买断或按年订阅。",
    },
  ],
  closingTitle: "把 60+ 款无广告离线街机厅装进你的 Apple Watch",
  closingLead:
    "立即在 App Store 免费下载单机游戏大全（GameHub 1.7.2），把最爱的小游戏放上表盘小组件，抬腕一秒开玩。",
  closingSupport: [
    "100% 离线可玩",
    "零广告打扰",
    "表盘/桌面小组件",
    "60+ 款手表小游戏",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone and App Store are trademarks of Apple Inc.",
};

const baseEnCopy: LandingCopy = {
  lang: "en",
  title:
    "Games for Watch (GameHub 1.7.2) – 60+ Offline Apple Watch Mini Games & Widgets",
  description:
    "Download 60+ playable Apple Watch mini games in one ad-free watchOS app (v1.7.2) — Pocket Fishing, Danger Hole, Speed Road, Cat Stack, 2048, Tetris & Sudoku. One-tap Watch widgets, Digital Crown controls, offline play & global leaderboards.",
  url: "/",
  nav: [
    { title: "60+ Games", url: "#featured-games" },
    { title: "1.7.2 Features", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("en"),
  eyebrow: "60+ watchOS mini games · Watch Widgets · Global Leaderboards",
  heroTitle: "60+ mini games built for Apple Watch first",
  heroLead:
    "Launch your favorite wrist games in one tap from Watch face & Home widgets, steer with the Digital Crown, play 100% offline with zero ads, and climb Daily, Weekly & All-Time Game Center leaderboards.",
  ctaPrimary: "Download Free on the App Store",
  ctaSecondary: "See 1.7.2 Watch screens",
  heroSupport: [
    "Home & Watch Widgets · Tap to Play",
    "60+ offline Watch mini games",
    "Daily / Weekly / All-Time Leaderboards",
  ],
  appStoreUrl,
  availability:
    "Version 1.7.2 available now on the App Store for Apple Watch, iPhone, and iPad.",
  trustBadges: [
    "100% Offline play",
    "Zero ads",
    "Watch & Home Widgets",
    "60+ watch mini games",
  ],
  socialProof: [
    { value: "61", label: "Playable Watch games" },
    { value: currentAppVersion, label: "Latest version" },
    { value: "Zero", label: "Ads or pop-ups" },
  ],
  proofTitle:
    "Version 1.7.2 turns your Apple Watch into an instant, competitive pocket arcade",
  proofLead:
    "Every detail is engineered around real 60-second wrist sessions: instant widget shortcuts, tactile Digital Crown micro-controls, 100% offline reliability, and global rankings.",
  proofItems: [
    {
      title: "Home & Watch Widgets · Tap to Play",
      description:
        "Pin any of the 60+ mini games directly to your Apple Watch face, Smart Stack, or iPhone Home Screen to launch straight into gameplay in one tap.",
    },
    {
      title: "Daily, Weekly & All-Time Leaderboards",
      description:
        "Compete globally on Game Center across Hungry Hole (Danger Hole), Speed Road, Pocket Fishing, Snake Arena, 2048, and dozens more.",
    },
    {
      title: "100% offline · No Wi-Fi needed",
      description:
        "Play seamlessly on flights, underground subways, and elevators without cellular signal or your iPhone nearby.",
    },
    {
      title: "Precision Digital Crown & haptics",
      description:
        "Nearly 30 games feature native Digital Crown steering, casting, aiming, and board zooming paired with crisp watchOS haptics.",
    },
    {
      title: "60+ games in one lightweight app",
      description:
        "10+ classics are free forever with zero ads, plus 5 free trial rounds on every new arcade, puzzle, racing, and strategy hit.",
    },
  ],
  marquee: [
    "Pocket Fishing",
    "Hungry Hole",
    "Speed Road",
    "Cat Stack",
    "Pocket Fossils",
    "Gate Heroes",
    "Rolling Ball",
    "Snake Arena",
    "2048",
    "Tetris",
  ],
  reasonsTitle: "Why 60+ games in one Watch-first hub beats single-game clutter",
  reasonsLead:
    "Instead of crowding your watchOS app grid with dozens of abandoned single-purpose icons, GameHub 1.7.2 keeps 61 polished wrist games one tap away.",
  reasons: [
    {
      title: "One-tap Widget launch",
      description:
        "Add configurable Watch face complications or Smart Stack widgets to jump straight into your go-to game.",
      icon: "mdi:widgets-outline",
    },
    {
      title: "Arcade hits + timeless puzzles",
      description:
        "From 90-second Speed Road sprints and Danger Hole combos to daily Cat Stack puzzles and 200-species Pocket Fishing.",
      icon: "mdi:cards-outline",
    },
    {
      title: "Synced Watch + iPhone roles",
      description:
        "Play instant rounds on Apple Watch, then check Daily/Weekly/All-Time rankings and collections on iPhone.",
      icon: "mdi:devices",
    },
    {
      title: "OLED battery friendly",
      description:
        "Dark-first watchOS visuals and zero background ad trackers keep short breaks gentle on battery life.",
      icon: "mdi:flash-outline",
    },
  ],
  scenariosTitle: "Built for spare minutes where pulling out a phone feels heavy",
  scenariosLead:
    "Raise your wrist, tap a widget, enjoy a complete 60-second round, and drop your arm when your train arrives.",
  scenarios: [
    {
      label: "Flights & Subways",
      title: "True offline play",
      description: "Works in Airplane Mode with no Wi-Fi or iPhone tether required.",
    },
    {
      label: "Queues & Coffee",
      title: "Tap widget, play instantly",
      description: "Zero splash-screen ads or login walls — straight into the round.",
    },
    {
      label: "Daily Streak",
      title: "Chase the Daily Leaderboard",
      description: "Beat today's Cat Stack Level 2 or set a fresh Speed Road record.",
    },
  ],
  experienceTitle:
    "Apple Watch for instant wrist play. iPhone for rankings and collections.",
  experienceLead:
    "Scores, fossil museum skeletons, and fishing logs stay synced across watchOS and iOS.",
  experience: [
    {
      platform: "watchOS",
      title: "Tap a Watch widget & turn the Crown",
      points: [
        "Configurable Watch face & Smart Stack widgets for 1-tap launch",
        "Tactile Digital Crown controls across arcade, racing, fishing & tower defense",
        "100% standalone offline gameplay with zero ads",
      ],
    },
    {
      platform: "iPhone",
      title: "Home Screen widgets & Global Leaderboards",
      points: [
        "Add Home Screen game tiles to jump into any title in one tap",
        "Track Daily, Weekly, and All-Time Game Center leaderboards",
        "Browse all 61 games, 200+ fish species, and dinosaur fossil collections",
      ],
    },
  ],
  galleryTitle: "What’s inside GameHub 1.7.2: 60+ games, widgets & leaderboards",
  galleryLead:
    "Explore the new 1.7.2 lineup on Apple Watch and iPhone — from one-tap Home & Watch widgets to offline play and global rankings.",
  watchGalleryTitle: "Mini games on Apple Watch",
  watchGalleryLead: "Crisp, high-contrast watchOS screens built for the wrist.",
  iosGalleryTitle: "Widgets & Leaderboards",
  iosGalleryLead: "Track Daily, Weekly, and All-Time scores across devices.",
  faqTitle: "FAQ",
  faqLead:
    "Everything you need to know about the 60+ game lineup, 1.7.2 widgets, offline play, and free access.",
  faqs: [
    {
      question: "What games can you download on an Apple Watch right now?",
      answer:
        "With GameHub 1.7.2 (Games for Watch) on the App Store, you get 61 wrist-ready mini games in a single app — including new hits like Pocket Fishing, Hungry Hole (Danger Hole), Speed Road, Cat Stack, Pocket Fossils, Gate Heroes, Rolling Ball, Snake Arena, and Eight Ball Pool alongside classics like 2048, Tetris, Sudoku, Snake, Brick Breaker, Space Invaders, Chess, Go, and Gomoku.",
    },
    {
      question: "What is new in version 1.7.2?",
      answer:
        "Version 1.7.2 expands the catalog past 60+ playable Apple Watch mini games (adding Gate Heroes, Pocket Fossils, Rolling Ball, Cat Stack, Speed Road, Hungry Hole, Snake Arena, and 200+ fish in Pocket Fishing), introduces one-tap Home Screen & Watch Face Widgets, and upgrades Game Center with Daily, Weekly, and All-Time leaderboards.",
    },
    {
      question: "How do the Apple Watch face and Home widgets work?",
      answer:
        "You can add GameHub widgets to your Apple Watch face, watchOS Smart Stack, or iPhone Home Screen and pick any specific game from the 60+ catalog. One tap launches directly into that mini game without opening menus.",
    },
    {
      question: "Can I play offline without Wi-Fi or my iPhone?",
      answer:
        "Yes. All 61 mini games run 100% offline directly on Apple Watch, making GameHub ideal for flights, underground subway commutes, waiting rooms, and signal-free travel. Scores sync automatically to Game Center once you reconnect.",
    },
    {
      question: "Which games use the Apple Watch Digital Crown?",
      answer:
        "Nearly 30 games use native Digital Crown rotation — including Speed Road (lane steering), Pocket Fishing (cast power), Pocket Fossils (brushing bones), Snake Arena (360° steering), Cat Stack & Gate Heroes (board zoom), Eight Ball Pool (cue aiming), Brick Breaker, Classic Pong, Space Invaders, and Lunar Lander.",
    },
    {
      question: "Is GameHub free to download and are there ads?",
      answer:
        "GameHub is free to download on the App Store with strictly zero ads. Over 10 classic games are 100% free forever, and every other title includes 5 free trial plays before choosing an optional one-time lifetime unlock or annual pass.",
    },
    {
      question: "Why is the app named GameHub on the App Store?",
      answer:
        "Games for Watch is our official website brand, and the App Store listing is published as GameHub - Watch Games (App Store ID 6752821820).",
    },
  ],
  closingTitle:
    "Ready to put 60+ ad-free offline mini games right on your Apple Watch?",
  closingLead:
    "Download GameHub 1.7.2 free on the App Store, pin your favorite game widget to your Watch face, and play anywhere in seconds.",
  closingSupport: [
    "100% Offline play",
    "Zero ads",
    "1-Tap Watch Widgets",
    "60+ watch mini games",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone and App Store are trademarks of Apple Inc.",
};

export const enCopy: LandingCopy = {
  ...baseEnCopy,
  featuredCatalog: {
    eyebrow: "Version 1.7.2 · 61 Playable Titles",
    title: "What games can you download on an Apple Watch?",
    lead: "Download GameHub 1.7.2 once to unlock 60+ bite-size watchOS games engineered for Digital Crown rotation, one-tap Watch face widgets, global leaderboards, and 100% offline play.",
    categories: [
      {
        badge: "New 1.7.2 Hits",
        title: "Arcade, fishing, racing & black hole",
        description:
          "Fast, tactile Digital Crown & drag hits with Daily, Weekly, and All-Time Game Center leaderboards.",
        games: [
          { label: "Pocket Fishing", href: "/games/pocket-fishing/" },
          { label: "Hungry Hole (Danger Hole)", href: "/games/hungry-hole/" },
          { label: "Speed Road", href: "/games/speed-road/" },
          { label: "Snake Arena", href: "/games/snake2/" },
          { label: "Rolling Ball", href: "/games/rolling-ball/" },
        ],
      },
      {
        badge: "Puzzle & Strategy",
        title: "Daily match, fossils & tower defense",
        description:
          "Crisp, pause-anytime brain teasers, dinosaur fossil excavation, and wrist-sized tactical defense.",
        games: [
          { label: "Cat Stack", href: "/games/cat-stack/" },
          { label: "Pocket Fossils", href: "/games/pocket-fossil/" },
          { label: "Gate Heroes", href: "/games/tower-heroes/" },
          { label: "2048", href: "/games/game2048/" },
          { label: "Sudoku", href: "/games/sudoku/" },
        ],
      },
      {
        badge: "Timeless Classics",
        title: "Retro arcade & board favorites",
        description:
          "Zero-tutorial legends for flights, commutes, and 1-minute breaks — 100% offline and ad-free.",
        games: [
          { label: "Tetris", href: "/games/tetris/" },
          { label: "Brick Breaker", href: "/games/brick_breaker/" },
          { label: "Space Invaders", href: "/games/space_invaders/" },
          { label: "Chess", href: "/games/chess/" },
          { label: "Gomoku", href: "/games/wuziqi/" },
        ],
      },
    ],
    downloadLabel: "Get 60+ Watch Games Free",
    links: [
      { label: "Browse All 61 Playable Games", href: "/games/" },
      { label: "Best Apple Watch Games Guide", href: "/apple-watch-games/" },
      {
        label: "Offline Watch Games (No Phone/Wi-Fi)",
        href: "/offline-apple-watch-games/",
      },
      { label: "watchOS Game Design Guide", href: "/watchos-games/" },
    ],
  },
};

export const jaCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "ja",
  title:
    "Apple Watch（アップルウォッチ）ゲームおすすめ無料アプリ｜60種以上のミニゲーム集 (v1.7.2)",
  description:
    "Apple Watch（アップルウォッチ）で遊べる無料・オフライン対応ミニゲーム集「GameHub 1.7.2」。ポケット釣り・はらぺこホール・ねこ重ねパズル・2048・テトリス・数独など60種以上を収録！文字盤ウィジェット1タップ起動・広告なし・ランキング対応。",
  url: "/ja/",
  nav: [
    { title: "収録60+ゲーム", url: "#featured-games" },
    { title: "1.7.2新機能", url: "#gallery" },
    { title: "よくある質問", url: "#faq" },
  ],
  languages: localeLanguages("ja"),
  eyebrow: "Apple Watch向け60種以上のミニゲーム集 · 文字盤ウィジェット対応",
  heroTitle: "Apple Watchで遊べるミニゲーム60種以上を、文字盤から1秒起動。",
  heroLead:
    "v1.7.2大型アップデート：文字盤＆スマートスタックのウィジェットから1タップで即プレイ！Digital Crown操作、完全オフライン、広告なし、さらに日次・週次・総合のGame Center世界ランキングに対応。",
  ctaPrimary: "App Storeで無料ダウンロード",
  ctaSecondary: "1.7.2の画面を見る",
  heroSupport: [
    "文字盤＆ホームウィジェット起動",
    "60種以上のオフラインゲーム",
    "日次・週次・総合ランキング",
  ],
  featuredCatalog: {
    eyebrow: "v1.7.2 最新ラインナップ（全61種）",
    title: "Apple Watchで人気の新作＆定番ゲーム一覧",
    lead: "単体ゲームを何個もインストールする必要はありません。GameHub 1.7.2なら、話題の釣り・ブラックホール・3マッチ・タワーディフェンスから定番脳トレまで61種類を1本で楽しめます。",
    categories: [
      {
        badge: "1.7.2 注目新作",
        title: "釣り・ブラックホール・レース・対戦スネーク",
        description:
          "Digital Crown回転と直感スワイプで気持ちよく遊べ、世界ランキングでスコアを競える人気作。",
        games: [
          { label: "ポケット釣り", href: "/ja/games/pocket-fishing/" },
          { label: "はらぺこホール", href: "/ja/games/hungry-hole/" },
          { label: "スピードロード", href: "/ja/games/speed-road/" },
          { label: "スネークアリーナ", href: "/ja/games/snake2/" },
          { label: "コロコロボール", href: "/ja/games/rolling-ball/" },
        ],
      },
      {
        badge: "パズル・脳トレ・戦略",
        title: "重ね3マッチ・化石発掘・タワーディフェンス",
        description:
          "通勤中やスキマ時間の暇つぶし・脳トレにぴったり。途中中断もスムーズで毎日遊べます。",
        games: [
          { label: "ねこ重ねパズル", href: "/ja/games/cat-stack/" },
          { label: "ポケット化石発掘", href: "/ja/games/pocket-fossil/" },
          { label: "城門ヒーローズ", href: "/ja/games/tower-heroes/" },
          { label: "2048", href: "/ja/games/game2048/" },
          { label: "数独（ナンプレ）", href: "/ja/games/sudoku/" },
        ],
      },
      {
        badge: "定番アーケード＆ボード",
        title: "オフライン・無料枠も充実の名作集",
        description:
          "機内や地下鉄など圏外でも通信なしでサッと1局遊べる、世代を超えた定番タイトル。",
        games: [
          { label: "テトリス", href: "/ja/games/tetris/" },
          { label: "ブロック崩し", href: "/ja/games/brick_breaker/" },
          { label: "倉庫番", href: "/ja/games/sokoban/" },
          { label: "五目並べ", href: "/ja/games/wuziqi/" },
          { label: "チェス", href: "/ja/games/chess/" },
        ],
      },
    ],
    downloadLabel: "App Storeで無料入手（GameHub 1.7.2）",
    links: [
      { label: "対応ゲーム一覧（全61種）を見る", href: "/ja/games/" },
      {
        label: "Apple Watchおすすめゲームガイド",
        href: "/ja/apple-watch-games/",
      },
      {
        label: "オフラインで遊べるWatchゲーム特集",
        href: "/ja/offline-apple-watch-games/",
      },
    ],
  },
  proofItems: [
    {
      title: "文字盤・ホームウィジェットで即起動",
      description:
        "お気に入りのミニゲームをApple Watchの文字盤（コンプリケーション）やスマートスタックに配置し、1タップで即ゲーム開始。",
    },
    {
      title: "日次・週次・総合ランキング",
      description:
        "Game Center対応の世界ランキング（デイリー／ウィークリー／オールタイム）で全国のプレイヤーとハイスコア競争。",
    },
    {
      title: "完全オフライン＆広告ゼロ",
      description:
        "通信やWi-Fiなしでも手首だけで即プレイ。動画広告やバナーに邪魔されず1分の休憩を快適に楽しめます。",
    },
    {
      title: "Digital Crownと触覚に最適化",
      description:
        "クラウンでのハンドル操作・釣り竿キャスト・化石ブラシ・盤面ズームなど約30作品がDigital Crownに対応。",
    },
    {
      title: "60種以上収録・10本以上ずっと無料",
      description:
        "ダウンロード無料で10本以上を無制限プレイ可能。新作を含む全61タイトルも各5回まで無料でお試しできます。",
    },
  ],
  galleryTitle: "GameHub 1.7.2 プレイ画面：文字盤ウィジェット＆60種以上の新作・定番",
  galleryLead:
    "文字盤からのワンタップ起動、60種以上のゲームラインナップ、オフライン動作、世界ランキング画面をまとめてチェックできます。",
  faqTitle: "よくある質問",
  faqLead: "収録ゲーム数（61種）、1.7.2の文字盤ウィジェット、オフライン動作、無料範囲についてまとめました。",
  faqs: [
    {
      question:
        "Apple Watch（アップルウォッチ）で遊べるゲームは現在何種類ありますか？",
      answer:
        "最新のバージョン1.7.2で全61種類（60種以上）のミニゲームに対応しました。2048・テトリス・数独・五目並べ・チェス・囲碁などの定番に加え、ポケット釣り・はらぺこホール・スピードロード・ねこ重ねパズル・ポケット化石発掘・城門ヒーローズなど多彩なジャンルを1つのアプリで遊べます。",
    },
    {
      question: "最新バージョン1.7.2の新機能は何ですか？",
      answer:
        "①Apple Watchの文字盤・スマートスタックおよびiPhoneホーム画面から好きなゲームを1タップで直接開ける「ウィジェット起動」、②日次・週次・総合の「Game Centerランキング」、③タワーディフェンスや化石発掘・重ね3マッチなど60種超へのラインナップ拡充です。",
    },
    {
      question: "オフライン（通信なし・圏外・機内モード）でも遊べますか？",
      answer:
        "はい、全61タイトルがApple Watch単体での完全オフラインプレイに対応しています。地下鉄での通勤中や飛行機内でもスマホを取り出さずに遊べます。",
    },
    {
      question: "課金しなくても無料で遊べますか？広告は出ますか？",
      answer:
        "ダウンロードは無料で、広告は一切表示されません。10本以上の定番ゲームは課金なしでずっと遊べ、その他の全ゲームも5回ずつ無料で試遊できます（全開放は買い切りまたは年額プランを選択可能）。",
    },
    {
      question: "なぜApp Storeでは「GameHub」という名前なのですか？",
      answer:
        "「Games for Watch」は公式サイトのブランド名で、App Store上では「GameHub: Watch Games」（App ID: 6752821820）として配信されています。",
    },
  ],
  closingTitle:
    "60種以上の広告なしミニゲームを、あなたのApple Watchの文字盤へ",
  closingLead:
    "App StoreからGameHub 1.7.2を無料ダウンロードして、スキマ時間を手首のゲームセンターに変えましょう。",
  closingSupport: [
    "完全オフライン",
    "広告ゼロ",
    "文字盤ウィジェット対応",
    "60種以上のゲーム",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch、watchOS、iPhone、App Store は Apple Inc. の商標です。",
};

export const koCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "ko",
  title:
    "Apple Watch 게임 추천 (GameHub 1.7.2) | 60+ 오프라인 워치 미니게임 & 위젯",
  description:
    "Apple Watch에서 즐기는 60개 이상의 오프라인 무광고 미니게임 모음 GameHub 1.7.2! 포켓 낚시, 먹보 블랙홀, 스피드 로드, 고양이 타일 쌓기, 2048, 테트리스, 스도쿠 및 워치 페이스 위젯 원탭 실행·글로벌 랭킹 지원.",
  url: "/ko/",
  nav: [
    { title: "1.7.2 화면", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("ko"),
  eyebrow: "60+ Apple Watch 미니게임 · 위젯 원탭 실행 · 글로벌 랭킹",
  heroTitle: "60개 이상의 Apple Watch 미니게임을 워치 위젯으로 1초 만에",
  heroLead:
    "1.7.2 업데이트로 워치 페이스 및 홈 화면 위젯 원탭 실행, 디지털 크라운 정밀 조작, 100% 오프라인 무광고 플레이, 일간·주간·전체 Game Center 랭킹을 모두 지원합니다.",
  ctaPrimary: "App Store에서 무료 다운로드",
  ctaSecondary: "1.7.2 화면 보기",
  proofItems: [
    {
      title: "워치 & 홈 위젯 원탭 실행",
      description:
        "자주 하는 미니게임을 워치 페이스나 스마트 스택 위젯에 등록해 메뉴 없이 즉시 시작할 수 있습니다.",
    },
    {
      title: "일간·주간·전체 글로벌 랭킹",
      description:
        "먹보 블랙홀, 스피드 로드, 포켓 낚시, 스네이크 아레나 등에서 전 세계 플레이어와 Game Center 기록을 겨루세요.",
    },
    {
      title: "100% 오프라인 & 광고 없음",
      description:
        "비행기나 지하철에서도 데이터와 광고 끊김 없이 손목 위에서 쾌적하게 플레이할 수 있습니다.",
    },
    {
      title: "디지털 크라운 맞춤 조작",
      description:
        "조향, 낚싯대 캐스팅, 화석 브러시, 보드 줌까지 Apple Watch 크라운과 햅틱에 최적화되었습니다.",
    },
    {
      title: "60개 이상의 미니게임 수록",
      description:
        "10개 이상의 클래식 게임 평생 무료 플레이 및 전 타이틀 무료 체험을 지원합니다.",
    },
  ],
  galleryTitle: "GameHub 1.7.2 실제 화면으로 보는 60+ 미니게임과 위젯",
  galleryLead:
    "워치 위젯 원탭 실행부터 신작 게임, 오프라인 모드, 글로벌 리더보드까지 한눈에 확인하세요.",
  faqTitle: "자주 묻는 질문",
  faqLead: "다운로드 전 궁금한 60+ 수록 게임, 1.7.2 위젯, 오프라인 및 무료 정책 안내입니다.",
  faqs: [
    {
      question: "현재 몇 개의 Apple Watch 게임이 들어 있나요?",
      answer:
        "1.7.2 버전 기준 총 61개(60+)의 Apple Watch 미니게임이 수록되어 있습니다. 성문 히어로즈, 포켓 화석 발굴, 데굴데굴 볼, 고양이 타일 쌓기, 포켓 낚시, 먹보 블랙홀, 스피드 로드, 스네이크 아레나부터 2048, 테트리스, 스도쿠, 오목, 체스, 바둑까지 한 앱에 담겼습니다.",
    },
    {
      question: "1.7.2 버전의 핵심 새 기능은 무엇인가요?",
      answer:
        "워치 페이스와 iPhone 홈 화면에서 원하는 게임을 한 번에 여는 '위젯 원탭 실행'과 일간·주간·전체 'Game Center 리더보드', 그리고 60개 이상으로 확장된 신규 아케이드·퍼즐 라인업입니다.",
    },
    {
      question: "인터넷이나 iPhone 없이도 워치만으로 플레이할 수 있나요?",
      answer:
        "네. 모든 61개 게임이 Apple Watch 단독 100% 오프라인 플레이를 지원하여 비행기 모드나 지하철 출퇴근길에 최적입니다.",
    },
    {
      question: "무료로 플레이할 수 있나요? 광고가 나오나요?",
      answer:
        "다운로드는 무료이며 광고가 전혀 없습니다. 10개 이상의 인기 게임은 무제한 무료이고 나머지 모든 게임도 5회씩 무료 체험 후 평생 소장 또는 연간 구독을 선택할 수 있습니다.",
    },
  ],
  closingTitle: "60개 이상의 무광고 오프라인 미니게임을 손목 위에 담아보세요",
  closingLead:
    "지금 App Store에서 GameHub 1.7.2를 무료로 다운로드하고 워치 위젯으로 바로 한 판을 시작해 보세요.",
  closingSupport: [
    "100% 오프라인",
    "광고 없음",
    "위젯 원탭 실행",
    "60+ 미니게임",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone 및 App Store는 Apple Inc.의 상표입니다.",
};

export const frCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "fr",
  title:
    "Jeux Apple Watch (GameHub 1.7.2) – 60+ Mini-Jeux Hors Ligne & Widgets",
  description:
    "Téléchargez 60+ mini-jeux Apple Watch dans une seule app watchOS sans pub (v1.7.2) : Pêche de poche, Trou gourmand, Route Rapide, 2048, Tetris, Sudoku. Widgets cadran 1-tap, Digital Crown, hors ligne et classements.",
  url: "/fr/",
  nav: [
    { title: "Nouveautés 1.7.2", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("fr"),
  eyebrow: "60+ mini-jeux Apple Watch · Widgets 1-Tap · Classements mondiaux",
  heroTitle: "60+ mini-jeux pensés d’abord pour Apple Watch",
  heroLead:
    "Lancez vos jeux favoris en un geste depuis les widgets du cadran ou de l’écran d’accueil, jouez 100 % hors ligne sans publicité avec la Digital Crown et grimpez dans les classements Game Center.",
  ctaPrimary: "Télécharger gratuitement sur l’App Store",
  ctaSecondary: "Voir les écrans 1.7.2",
  proofItems: [
    {
      title: "Widgets cadran & accueil · 1 geste",
      description:
        "Épinglez n’importe lequel des 60+ jeux sur votre cadran Apple Watch, pile intelligente ou iPhone pour jouer instantanément.",
    },
    {
      title: "Classements Jour, Semaine & Global",
      description:
        "Comparez vos scores mondiaux sur Game Center dans Trou gourmand, Route Rapide, Pêche de poche, Snake Arena et plus.",
    },
    {
      title: "100 % hors ligne & sans pub",
      description:
        "Jouez dans l’avion ou le métro sans Wi-Fi ni iPhone à proximité, sans aucune coupure publicitaire.",
    },
    {
      title: "Digital Crown & retours haptiques",
      description:
        "Près de 30 titres exploitent la couronne rotative pour piloter, pêcher, viser ou zoomer avec précision.",
    },
    {
      title: "60+ mini-jeux dans une seule app",
      description:
        "Plus de 10 classiques gratuits à vie et 5 parties d’essai offertes sur chaque nouveauté.",
    },
  ],
  galleryTitle: "Aperçu de GameHub 1.7.2 : 60+ jeux, widgets et classements",
  galleryLead:
    "Découvrez les nouvelles fonctionnalités 1.7.2 sur Apple Watch et iPhone : lancement par widget, nouveautés arcade et mode hors ligne.",
  faqTitle: "FAQ",
  faqLead:
    "Les réponses clés sur les 60+ jeux inclus, les widgets 1.7.2, le mode hors ligne et l’accès gratuit.",
  faqs: [
    {
      question: "Combien de mini-jeux Apple Watch sont inclus dans la version 1.7.2 ?",
      answer:
        "La version 1.7.2 réunit 61 mini-jeux (60+) jouables directement sur Apple Watch : Héros de la Porte, Fossiles de poche, Boule qui roule, Pile de chats, Pêche de poche, Trou gourmand, Route Rapide, Snake Arena, Billard 8, 2048, Tetris, Sudoku, Échecs, Go et bien d’autres.",
    },
    {
      question: "Quelles sont les nouveautés majeures de la mise à jour 1.7.2 ?",
      answer:
        "GameHub 1.7.2 ajoute les widgets de lancement direct sur cadran Apple Watch et écran d’accueil iPhone, les classements Game Center quotidiens/hebdomadaires/globaux et franchit le cap des 60+ mini-jeux.",
    },
    {
      question: "Peut-on jouer sans connexion internet ni iPhone ?",
      answer:
        "Oui. Les 61 mini-jeux fonctionnent 100 % hors ligne sur votre poignet, parfait pour le métro, l’avion et les salles d’attente.",
    },
    {
      question: "L’application est-elle gratuite et sans publicité ?",
      answer:
        "Le téléchargement est gratuit et garanti zéro publicité. Plus de 10 jeux sont gratuits sans limite, et tous les autres offrent 5 essais gratuits avant un achat unique ou abonnement annuel optionnel.",
    },
  ],
  closingTitle:
    "Emportez plus de 60 mini-jeux hors ligne et sans pub à votre poignet",
  closingLead:
    "Téléchargez GameHub 1.7.2 gratuitement sur l’App Store et lancez votre première partie en un geste depuis votre cadran.",
  closingSupport: [
    "100 % Hors ligne",
    "Zéro pub",
    "Widgets 1-Tap",
    "60+ mini-jeux",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone et App Store sont des marques d’Apple Inc.",
};

export const deCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "de",
  title:
    "Spiele für die Apple Watch – 60+ Minispiele (Kostenlos, Offline & Widgets) | GameHub 1.7.2",
  description:
    "Welche Spiele gibt es für die Apple Watch? Spiele 60+ Klassiker & neue Hits wie Taschenangeln, Hungriges Loch, Katzenstapel, 2048, Tetris & Sudoku am Handgelenk – Zifferblatt-Widgets, Digital Crown, ohne Werbung & 100 % offline.",
  url: "/de/",
  nav: [
    { title: "60+ Spiele", url: "#featured-games" },
    { title: "Neu in 1.7.2", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("de"),
  eyebrow: "60+ Minispiele für die Apple Watch · Zifferblatt-Widgets & Offline",
  heroTitle:
    "60+ Spiele für die Apple Watch – per Widget sofort am Handgelenk",
  heroLead:
    "Neu in Version 1.7.2: Starte deine Lieblingsspiele mit einem Fingertipp direkt über Zifferblatt- und Home-Widgets, steuere präzise per Digital Crown, spiele 100 % offline ohne Werbung und klettere in den Game-Center-Bestenlisten.",
  ctaPrimary: "Kostenlos im App Store laden",
  ctaSecondary: "1.7.2 Watch-Screens ansehen",
  heroSupport: [
    "Zifferblatt- & Home-Widgets (1-Tap)",
    "60+ Offline-Minispiele ohne Werbung",
    "Tages-, Wochen- & Allzeit-Bestenlisten",
  ],
  featuredCatalog: {
    eyebrow: "Version 1.7.2 · Alle 61 Titel",
    title: "Beliebte Puzzle-, Denk- und Arcade-Spiele für die Apple Watch",
    lead: "Statt dutzender Einzel-Apps bündelt GameHub 1.7.2 über 60 speziell für watchOS entwickelte Minispiele – inklusive Zifferblatt-Schnellstart und globalen Bestenlisten.",
    categories: [
      {
        badge: "Neu in 1.7.2",
        title: "Arcade, Angeln, Rennen & Black Hole",
        description:
          "Direkte Digital-Crown- und Wisch-Steuerung mit globalen Tages-, Wochen- und Gesamtwertungen.",
        games: [
          { label: "Taschenangeln", href: "/de/games/pocket-fishing/" },
          { label: "Hungriges Loch", href: "/de/games/hungry-hole/" },
          { label: "Tempostraße", href: "/de/games/speed-road/" },
          { label: "Snake Arena", href: "/de/games/snake2/" },
          { label: "Kugelrollen", href: "/de/games/rolling-ball/" },
        ],
      },
      {
        badge: "Denkspiele & Puzzle",
        title: "Katzenstapel, Fossilien, Logik & Tower Defense",
        description:
          "Perfekt für kurze Denkpausen auf dem Apple-Watch-Display – jederzeit unterbrechbar.",
        games: [
          { label: "Katzenstapel", href: "/de/games/cat-stack/" },
          { label: "Taschenfossilien", href: "/de/games/pocket-fossil/" },
          { label: "Torhelden", href: "/de/games/tower-heroes/" },
          { label: "2048", href: "/de/games/game2048/" },
          { label: "Sudoku", href: "/de/games/sudoku/" },
        ],
      },
      {
        badge: "Zeitlose Klassiker",
        title: "Brettspiele & Retro-Arcade komplett offline",
        description:
          "Klare Regeln ohne Internetzwang – ideal für U-Bahn, Flugmodus und Wartezimmer.",
        games: [
          { label: "Tetris", href: "/de/games/tetris/" },
          { label: "Ziegelbrecher", href: "/de/games/brick_breaker/" },
          { label: "Schach", href: "/de/games/chess/" },
          { label: "Gomoku", href: "/de/games/wuziqi/" },
          { label: "Minesweeper", href: "/de/games/minesweeper/" },
        ],
      },
    ],
    downloadLabel: "60+ Watch-Spiele kostenlos laden",
    links: [
      { label: "Alle 61 Apple-Watch-Spiele ansehen", href: "/de/games/" },
      {
        label: "Guide: Beste Apple Watch Spiele",
        href: "/de/apple-watch-games/",
      },
      {
        label: "Guide: Offline Apple Watch Spiele",
        href: "/de/offline-apple-watch-games/",
      },
    ],
  },
  proofItems: [
    {
      title: "Zifferblatt- & Home-Widgets · 1-Tap-Start",
      description:
        "Lege jedes der 60+ Spiele direkt als Komplikation aufs Apple-Watch-Zifferblatt, in den Smart-Stapel oder auf den iPhone-Homescreen.",
    },
    {
      title: "Tages-, Wochen- & Allzeit-Bestenlisten",
      description:
        "Miss dich weltweit im Game Center in Hungriges Loch, Tempostraße, Taschenangeln, Snake Arena und vielen weiteren Titeln.",
    },
    {
      title: "100 % offline & garantiert werbefrei",
      description:
        "Ohne WLAN, ohne Mobilfunk und ohne Werbevideos sofort losspielen – ideal für Pendler und Flugreisen.",
    },
    {
      title: "Präzise Digital-Crown-Steuerung",
      description:
        "Rund 30 Spiele nutzen die Digital Crown zum Lenken, Auswerfen, Bürsten, Zielen und Zoomen mit haptischem Feedback.",
    },
    {
      title: "Über 60 Minispiele (10+ dauerhaft gratis)",
      description:
        "Mehr als 10 Klassiker sind für immer kostenlos spielbar, alle weiteren Spiele lassen sich 5-mal gratis testen.",
    },
  ],
  galleryTitle: "GameHub 1.7.2 im Überblick: Widgets, 60+ Spiele & Bestenlisten",
  galleryLead:
    "Entdecke die neuen 1.7.2 Highlights auf Apple Watch und iPhone – vom Widget-Schnellstart bis zu den globalen Ranglisten.",
  faqTitle: "Häufige Fragen (FAQ)",
  faqLead:
    "Alle Antworten zu den 60+ enthaltenen Spielen, 1.7.2 Zifferblatt-Widgets, Offline-Modus und kostenlosem Zugang.",
  faqs: [
    {
      question:
        "Welche Puzzle- und Denkspiele gibt es auf der Apple Watch in GameHub 1.7.2?",
      answer:
        "In GameHub 1.7.2 spielst du über 60 Minispiele direkt am Handgelenk – darunter Denk- und Strategie-Hits wie Katzenstapel (tägliches Schicht-Match-3), Taschenfossilien, Torhelden (Tower Defense), 2048, Sudoku, Sokoban, Minesweeper, Schach, Go, Xiangqi, Gomoku, Reversi und Ein Strich.",
    },
    {
      question: "Was ist neu in Version 1.7.2?",
      answer:
        "Version 1.7.2 erweitert die Sammlung auf 61 spielbare Apple-Watch-Titel, bringt konfigurierbare Zifferblatt-, Smart-Stapel- und Home-Widgets zum Direktstart mit einem Tippen sowie Tages-, Wochen- und Allzeit-Bestenlisten im Game Center.",
    },
    {
      question: "Kann ich ohne Internetverbindung und ohne iPhone spielen?",
      answer:
        "Ja. Alle 61 Minispiele laufen zu 100 % offline direkt auf der Apple Watch – perfekt für Flugmodus, U-Bahn und kurze Pausen.",
    },
    {
      question: "Ist die App kostenlos und wirklich ohne Werbung?",
      answer:
        "Der Download im App Store ist kostenlos und komplett werbefrei. Über 10 Spiele sind dauerhaft gratis, alle übrigen Titel bieten 5 kostenlose Testrunden (optional per Einmalkauf oder Jahresabo komplett freischaltbar).",
    },
    {
      question: "Warum heißt die App im App Store „GameHub“?",
      answer:
        "Games for Watch ist unsere Website-Marke. Im App Store findest du die App unter „GameHub: Watch Games“ (App-ID 6752821820).",
    },
  ],
  closingTitle:
    "Bereit für über 60 werbefreie Offline-Spiele auf deiner Apple Watch?",
  closingLead:
    "Lade GameHub 1.7.2 kostenlos im App Store herunter und starte dein Lieblingsspiel per Widget mit nur einem Fingertipp.",
  closingSupport: [
    "100 % Offline",
    "Keine Werbung",
    "Zifferblatt-Widgets",
    "60+ Minispiele",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone und App Store sind Marken der Apple Inc.",
};

export const esCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "es",
  title:
    "Juegos para Apple Watch Gratis y Sin Internet – 60+ Minijuegos (GameHub 1.7.2)",
  description:
    "¿Buscas juegos Apple Watch? Descarga gratis GameHub 1.7.2 con 60+ juegos para Apple Watch gratis para probar y 100 % sin internet ni anuncios: Pesca de bolsillo, Agujero voraz, Ruta Veloz, 2048, Tetris, Sudoku y Ajedrez con widgets y Digital Crown.",
  url: "/es/",
  nav: [
    { title: "60+ Juegos", url: "#featured-games" },
    { title: "Novedades 1.7.2", url: "#gallery" },
    { title: "Preguntas", url: "#faq" },
  ],
  languages: localeLanguages("es"),
  eyebrow: "60+ Juegos Apple Watch · Gratis para descargar · 100 % Sin Internet",
  heroTitle:
    "60+ juegos para Apple Watch gratis para probar y sin internet",
  heroLead:
    "Convierte tu reloj en una consola portátil sin anuncios con GameHub 1.7.2: abre cualquier juego en un toque desde los widgets de tu esfera, controla con la Digital Crown sin Wi-Fi ni iPhone y compite en los rankings mundiales de Game Center.",
  ctaPrimary: "Descargar gratis en App Store",
  ctaSecondary: "Ver los 60+ juegos",
  heroSupport: [
    "60+ juegos Apple Watch sin internet",
    "Widgets en la esfera · Juega en 1 toque",
    "10+ juegos gratis para siempre y sin anuncios",
  ],
  featuredCatalog: {
    eyebrow: "Catálogo 1.7.2 · 61 Juegos para Apple Watch",
    title: "Los mejores juegos para Apple Watch gratis y sin conexión en una sola app",
    lead: "En lugar de llenar tu reloj con apps sueltas llenas de publicidad, GameHub 1.7.2 reúne 61 minijuegos optimizados para watchOS con controles Digital Crown, modo avión 100 % offline y widgets directos.",
    categories: [
      {
        badge: "Éxitos 1.7.2 · Arcade",
        title: "Pesca, agujero negro, carreras y Snake",
        description:
          "Partidas rápidas con Digital Crown y tablas de clasificación diarias, semanales y globales en Game Center.",
        games: [
          { label: "Pesca de bolsillo", href: "/es/games/pocket-fishing/" },
          { label: "Agujero voraz", href: "/es/games/hungry-hole/" },
          { label: "Ruta Veloz", href: "/es/games/speed-road/" },
          { label: "Snake Arena", href: "/es/games/snake2/" },
          { label: "Bola Rodante", href: "/es/games/rolling-ball/" },
        ],
      },
      {
        badge: "Puzles e Ingenio",
        title: "Retos diarios, fósiles y defensa de torres",
        description:
          "Juegos mentales y de colección pensados para la pantalla del Apple Watch que puedes pausar en cualquier momento.",
        games: [
          { label: "Pila de gatos", href: "/es/games/cat-stack/" },
          { label: "Fósiles de bolsillo", href: "/es/games/pocket-fossil/" },
          { label: "Héroes del Portón", href: "/es/games/tower-heroes/" },
          { label: "2048", href: "/es/games/game2048/" },
          { label: "Sudoku", href: "/es/games/sudoku/" },
        ],
      },
      {
        badge: "Clásicos Sin Internet",
        title: "Arcade retro y mesa gratis para empezar",
        description:
          "Ideales para vuelos, metro, clases o salas de espera sin gastar datos ni depender del iPhone.",
        games: [
          { label: "Tetris", href: "/es/games/tetris/" },
          { label: "Rompe Ladrillos", href: "/es/games/brick_breaker/" },
          { label: "Ajedrez", href: "/es/games/chess/" },
          { label: "Gomoku", href: "/es/games/wuziqi/" },
          { label: "Buscaminas", href: "/es/games/minesweeper/" },
        ],
      },
    ],
    downloadLabel: "Descargar 60+ Juegos Apple Watch Gratis",
    links: [
      {
        label: "Ver los 61 juegos para Apple Watch sin internet",
        href: "/es/games/",
      },
    ],
  },
  proofItems: [
    {
      title: "100 % sin internet (Offline)",
      description:
        "Juega en el metro, en modo avión o donde no tengas cobertura sin necesidad de Wi-Fi ni llevar el iPhone encima.",
    },
    {
      title: "Widgets en esfera e inicio · 1 toque",
      description:
        "Añade tus minijuegos favoritos a la esfera del Apple Watch, Grupo Inteligente o pantalla del iPhone para abrirlos al instante.",
    },
    {
      title: "Rankings mundiales Game Center",
      description:
        "Supera récords en clasificaciones diarias, semanales e históricas en Agujero voraz, Ruta Veloz, Pesca de bolsillo y más.",
    },
    {
      title: "Cero anuncios y descarga gratis",
      description:
        "Más de 10 juegos completos gratis para siempre y 5 partidas gratis en los 61 títulos, sin vídeos publicitarios.",
    },
    {
      title: "Control nativo con Digital Crown",
      description:
        "Gira la corona digital con respuesta háptica para conducir, lanzar la caña, apuntar en billar o hacer zoom en tableros.",
    },
  ],
  galleryTitle:
    "Pantallas reales de GameHub 1.7.2: 60+ juegos Apple Watch, widgets y rankings",
  galleryLead:
    "Comprueba cómo lucen los 60+ minijuegos en la pantalla del Apple Watch, los nuevos widgets de acceso rápido y las tablas de clasificación en iPhone.",
  faqTitle: "Preguntas frecuentes sobre juegos para Apple Watch",
  faqLead:
    "Resolvemos las dudas más buscadas sobre juegos Apple Watch gratis, modo sin internet y novedades de la versión 1.7.2.",
  faqs: [
    {
      question:
        "¿Qué juegos para Apple Watch gratis y sin internet incluye GameHub 1.7.2?",
      answer:
        "GameHub 1.7.2 incluye 61 minijuegos que funcionan 100 % sin conexión en tu muñeca: éxitos como Pesca de bolsillo (200+ peces), Agujero voraz, Ruta Veloz, Pila de gatos, Fósiles de bolsillo, Héroes del Portón, Bola Rodante, Snake Arena y Billar Bola 8, junto con clásicos como 2048, Tetris, Sudoku, Ajedrez, Buscaminas, Serpiente y Rompe Ladrillos.",
    },
    {
      question: "¿Se puede jugar en el Apple Watch sin llevar el iPhone ni tener Wi-Fi?",
      answer:
        "Sí. Todos los 61 juegos se ejecutan de forma nativa y sin internet directamente en watchOS. Es perfecto para viajar en avión, metro o desconectar unos minutos sin sacar el móvil.",
    },
    {
      question: "¿Qué novedades trae la actualización 1.7.2?",
      answer:
        "La versión 1.7.2 supera los 60+ juegos para Apple Watch, estrena widgets configurables para abrir cualquier juego con un solo toque desde la esfera del reloj o la pantalla del iPhone, e incorpora rankings diarios, semanales e históricos en Game Center.",
    },
    {
      question: "¿Es gratis de verdad y tiene anuncios?",
      answer:
        "La descarga en el App Store es totalmente gratuita y no contiene ningún anuncio. Más de 10 juegos clásicos son gratis sin límite para siempre, y el resto de los 61 juegos ofrece 5 partidas gratuitas antes de decidir si quieres el pase anual o pago único.",
    },
  ],
  closingTitle:
    "Descarga gratis la colección de 60+ juegos para Apple Watch sin internet",
  closingLead:
    "Instala GameHub 1.7.2 desde el App Store, coloca tu widget favorito en la esfera del reloj y empieza una partida en un segundo sin anuncios.",
  closingSupport: [
    "100 % Sin internet",
    "Cero anuncios",
    "Widgets 1 toque",
    "60+ juegos Apple Watch",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone y App Store son marcas de Apple Inc.",
};

export const ptCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "pt",
  title:
    "Jogos para Apple Watch Offline e Grátis – 60+ Minijogos (GameHub 1.7.2)",
  description:
    "Baixe grátis o GameHub 1.7.2 com 60+ jogos para Apple Watch offline e sem anúncios: Pesca de Bolso, Buraco Voraz, Estrada Veloz, 2048, Tetris, Sudoku e Xadrez com widgets de 1 toque e Digital Crown.",
  url: "/pt/",
  nav: [
    { title: "Novidades 1.7.2", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("pt"),
  eyebrow: "60+ Jogos para Apple Watch · Widgets 1 Toque · 100 % Offline",
  heroTitle: "60+ minijogos feitos para jogar direto no Apple Watch",
  heroLead:
    "Com o GameHub 1.7.2, abra seus jogos favoritos em um toque pelos widgets do mostrador ou do iPhone, controle pela Digital Crown sem internet nem anúncios e dispute rankings globais no Game Center.",
  ctaPrimary: "Baixar grátis na App Store",
  ctaSecondary: "Ver telas 1.7.2",
  proofItems: [
    {
      title: "Widgets no mostrador e início",
      description:
        "Fixe qualquer um dos 60+ minijogos no mostrador do Apple Watch ou na tela inicial do iPhone para jogar em um toque.",
    },
    {
      title: "Rankings Diário, Semanal e Geral",
      description:
        "Dispute pontuações globais no Game Center em Buraco Voraz, Estrada Veloz, Pesca de Bolso, Snake Arena e muito mais.",
    },
    {
      title: "100 % offline e sem anúncios",
      description:
        "Jogue no metrô, em voos ou filas sem Wi-Fi, sem precisar do iPhone por perto e sem interrupções.",
    },
    {
      title: "Precisão na Digital Crown",
      description:
        "Quase 30 jogos usam a coroa digital com resposta tátil para dirigir, pescar, mirar na sinuca e dar zoom.",
    },
    {
      title: "60+ minijogos em um único app",
      description:
        "Mais de 10 clássicos grátis para sempre e 5 rodadas grátis para testar cada um dos 61 títulos.",
    },
  ],
  galleryTitle: "Telas reais do GameHub 1.7.2: 60+ jogos, widgets e rankings",
  galleryLead:
    "Confira os destaques da versão 1.7.2 no Apple Watch e no iPhone — abertura instantânea por widget, modo offline e placares globais.",
  faqTitle: "Perguntas frequentes",
  faqLead:
    "Tudo sobre os 60+ jogos incluídos, widgets da versão 1.7.2, funcionamento offline e jogos gratuitos.",
  faqs: [
    {
      question: "Quantos minijogos para Apple Watch estão incluídos na versão 1.7.2?",
      answer:
        "O GameHub 1.7.2 traz 61 minijogos (60+) prontos para jogar no pulso: Pesca de Bolso, Buraco Voraz, Estrada Veloz, Pilha de Gatos, Fósseis de Bolso, Heróis do Portão, Bola Rolante, Snake Arena, Sinuca Bola 8, 2048, Tetris, Sudoku, Xadrez, Go e dezenas de outros.",
    },
    {
      question: "O que há de novo na atualização 1.7.2?",
      answer:
        "A versão 1.7.2 amplia a coleção para mais de 60 jogos, adiciona widgets configuráveis no mostrador do Apple Watch e na tela de início do iPhone e traz rankings diários, semanais e gerais no Game Center.",
    },
    {
      question: "Posso jogar offline sem internet e sem o iPhone?",
      answer:
        "Sim! Todos os 61 jogos rodam 100 % offline direto no Apple Watch, ideal para modo avião, metrô e pausas rápidas.",
    },
    {
      question: "Preciso pagar para jogar? Tem anúncios?",
      answer:
        "O download é grátis e totalmente livre de anúncios. Mais de 10 jogos são gratuitos para sempre e todos os demais oferecem 5 partidas grátis antes da opção de compra única ou assinatura anual.",
    },
  ],
  closingTitle:
    "Tenha 60+ minijogos offline e sem anúncios direto no seu Apple Watch",
  closingLead:
    "Baixe o GameHub 1.7.2 gratuitamente na App Store e comece uma partida em um toque pelo mostrador do relógio.",
  closingSupport: [
    "100 % Offline",
    "Zero anúncios",
    "Widgets 1 toque",
    "60+ minijogos",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone e App Store são marcas da Apple Inc.",
};

export const ruCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "ru",
  title:
    "Игры на Apple Watch (Эпл Вотч) — 60+ мини-игр офлайн, виджеты и рейтинги | GameHub 1.7.2",
  description:
    "Скачайте сборник из 60+ мини-игр на Apple Watch (Эпл Вотч) в GameHub 1.7.2: Карманная рыбалка, Голодная дыра, Скоростное шоссе, 2048, Тетрис, Судоку и Шахматы. Виджеты на циферблат, офлайн без интернета и без рекламы.",
  url: "/ru/",
  nav: [
    { title: "60+ игр", url: "#featured-games" },
    { title: "Новое в 1.7.2", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("ru"),
  eyebrow: "60+ мини-игр на Apple Watch (Эпл Вотч) · Виджеты · Офлайн без рекламы",
  heroTitle: "60+ игр на Apple Watch с запуском в одно касание с циферблата",
  heroLead:
    "Обновление 1.7.2: добавляйте любимые игры в виджеты на циферблат Эпл Вотч и экран iPhone, управляйте через Digital Crown без интернета и рекламы и соревнуйтесь в дневных, недельных и общих рейтингах Game Center.",
  ctaPrimary: "Скачать бесплатно в App Store",
  ctaSecondary: "Смотреть экраны 1.7.2",
  heroSupport: [
    "Виджеты на циферблат и экран «Домой»",
    "60+ офлайн мини-игр без рекламы",
    "Рейтинги дня, недели и за всё время",
  ],
  featuredCatalog: {
    eyebrow: "Версия 1.7.2 · Все 61 игра",
    title: "Во что поиграть на Apple Watch (Эпл Вотч): 60+ игр в одном приложении",
    lead: "Вместо десятков отдельных иконок — единая коллекция GameHub 1.7.2 с мгновенным запуском через виджеты, колёсиком Digital Crown и работой без сети.",
    categories: [
      {
        badge: "Хиты 1.7.2",
        title: "Рыбалка, чёрная дыра, гонки и Snake Arena",
        description:
          "Динамичные аркады с плавным откликом Digital Crown и мировыми таблицами рекордов Game Center.",
        games: [
          { label: "Карманная рыбалка", href: "/ru/games/pocket-fishing/" },
          { label: "Голодная дыра", href: "/ru/games/hungry-hole/" },
          { label: "Скоростное шоссе", href: "/ru/games/speed-road/" },
          { label: "Змеиная арена", href: "/ru/games/snake2/" },
          { label: "Катящийся шар", href: "/ru/games/rolling-ball/" },
        ],
      },
      {
        badge: "Головоломки и стратегия",
        title: "Кошачья башня, раскопки и защита ворот",
        description:
          "Чёткая графика и продуманные партии на 1–3 минуты, которые легко поставить на паузу.",
        games: [
          { label: "Кошачья башня", href: "/ru/games/cat-stack/" },
          { label: "Палеонтология", href: "/ru/games/pocket-fossil/" },
          { label: "Герои ворот", href: "/ru/games/tower-heroes/" },
          { label: "2048", href: "/ru/games/game2048/" },
          { label: "Судоку", href: "/ru/games/sudoku/" },
        ],
      },
      {
        badge: "Классика офлайн",
        title: "Настольные и ретро-игры без интернета",
        description:
          "Отлично подходят для метро, полёта и очередей — работают автономно на часах.",
        games: [
          { label: "Тетрис", href: "/ru/games/tetris/" },
          { label: "Арканоид", href: "/ru/games/brick_breaker/" },
          { label: "Шахматы", href: "/ru/games/chess/" },
          { label: "Гомоку", href: "/ru/games/wuziqi/" },
          { label: "Сапёр", href: "/ru/games/minesweeper/" },
        ],
      },
    ],
    downloadLabel: "Скачать 60+ игр бесплатно",
    links: [
      { label: "Смотреть все 61 игру в каталоге GameHub", href: "/ru/games/" },
    ],
  },
  proofItems: [
    {
      title: "Виджеты: запуск в 1 касание",
      description:
        "Закрепите любую из 60+ игр на циферблате Apple Watch, в смарт-стопке или на экране iPhone для мгновенного старта.",
    },
    {
      title: "Мировые рейтинги Game Center",
      description:
        "Ежедневные, еженедельные и общие таблицы рекордов в Голодной дыре, Скоростном шоссе, Карманной рыбалке и других хитах.",
    },
    {
      title: "100 % офлайн и без рекламы",
      description:
        "Играйте в самолёте, метро и очереди без Wi-Fi, без iPhone рядом и без рекламных роликов.",
    },
    {
      title: "Управление Digital Crown",
      description:
        "Почти 30 игр поддерживают точное вращение колёсика часов с тактильной отдачей.",
    },
    {
      title: "60+ игр (10+ бесплатно навсегда)",
      description:
        "Более 10 игр доступны полностью бесплатно, а в каждой из остальных 61 игры есть по 5 бесплатных пробных партий.",
    },
  ],
  galleryTitle:
    "Обзор GameHub 1.7.2: виджеты быстрого запуска, 60+ игр и рейтинги",
  galleryLead:
    "Посмотрите реальные экраны версии 1.7.2 на Apple Watch и iPhone — от виджетов и новых аркад до таблиц рекордов.",
  faqTitle: "Частые вопросы (FAQ)",
  faqLead: "Ответы на главные вопросы о 60+ играх, виджетах 1.7.2 и работе без сети.",
  faqs: [
    {
      question:
        "Сколько игр входит в сборник GameHub 1.7.2 для Apple Watch?",
      answer:
        "В версии 1.7.2 доступно уже 61 мини-игра (60+): Карманная рыбалка (200+ видов рыб), Голодная дыра, Скоростное шоссе, Кошачья башня, Карманная палеонтология, Герои ворот (Tower Defense), Катящийся шар, Змеиная арена, Бильярд 8, 2048, Тетрис, Судоку, Шахматы, Го, Гомоку, Сапёр, Сокобан и другие.",
    },
    {
      question: "Что нового появилось в обновлении 1.7.2?",
      answer:
        "Главные новинки 1.7.2 — настраиваемые виджеты на циферблат Apple Watch и экран «Домой» iPhone для запуска любой игры в одно касание, глобальные рейтинги Game Center (день / неделя / всё время) и расширение каталога до 61 игры.",
    },
    {
      question: "Можно ли играть на часах офлайн без интернета и телефона?",
      answer:
        "Да. Все 61 мини-игра работают на 100 % автономно прямо на Apple Watch — идеально для перелётов и метро.",
    },
    {
      question: "Приложение бесплатное? Есть ли внутри реклама?",
      answer:
        "Скачивание из App Store бесплатно, реклама полностью отсутствует. Более 10 классических игр открыты навсегда бесплатно, а все остальные можно попробовать по 5 партий перед разовой покупкой или подпиской.",
    },
  ],
  closingTitle:
    "Скачайте 60+ офлайн-игр на Apple Watch (Эпл Вотч) без рекламы",
  closingLead:
    "Установите GameHub 1.7.2 бесплатно в App Store, добавьте любимую игру в виджет на циферблат и играйте в любую свободную минуту.",
  closingSupport: [
    "100 % Офлайн",
    "Без рекламы",
    "Виджеты на циферблат",
    "60+ мини-игр",
  ],
  footer:
    "© 2027 Games for Watch. Apple Watch, watchOS, iPhone и App Store являются товарными знаками Apple Inc.",
};
