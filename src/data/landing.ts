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

const currentAppVersion = "1.7.1";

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
  title: "单机游戏大全 - Apple Watch 游戏 App | watchOS 小游戏合集",
  description:
    "单机游戏大全是一款适合 Apple Watch 的 watchOS 小游戏 App，支持 iPhone + Apple Watch 双端。包含 2048、俄罗斯方块、五子棋、泡泡龙、黄金矿工等经典玩法，支持离线游玩、排行榜共享与持续更新。",
  url: "/zh/",
  nav: [
    { title: "游戏展示", url: "#gallery" },
    { title: "常见问题", url: "#faq" },
  ],
  languages: localeLanguages("zh-CN"),
  eyebrow: "watchOS 小游戏与双端体验",
  heroTitle: "真正把 Apple Watch 当主场的小游戏合集",
  heroLead:
    "Apple Watch 上打开就能快速开一局。想看更多玩法和完整列表时，再切到 iPhone。",
  ctaPrimary: "去 App Store 下载",
  ctaSecondary: "看看实际游戏画面",
  heroSupport: ["Apple Watch 优先", "经典小游戏合集", "iPhone 补充浏览与排行"],
  appStoreUrl,
  availability: "已上架 App Store，支持 iPhone + Apple Watch 双端。",
  trustBadges: [
    "离线可玩",
    "无广告",
    "每周更新新游戏",
    "已更新 30+ 手表小游戏",
  ],
  socialProof: [
    { value: "704", label: "公开评分数" },
    { value: currentAppVersion, label: "当前版本" },
    { value: "16+", label: "年龄分级" },
  ],
  proofTitle: "不是只写着支持 watchOS，而是真的已经形成可信的下载理由",
  proofLead:
    "对 Apple Watch 游戏来说，用户最先在意的是是否真的能长期玩、是否轻松、是否还在维护。公开的 App Store 信息已经给出这些答案。",
  proofItems: [
    {
      title: "离线可玩",
      description: "没有网络也能直接开玩，更适合 Apple Watch 的碎片时间场景。",
    },
    {
      title: "无广告",
      description: "打开就玩，不被插页和激励广告打断，体验更干净。",
    },
    {
      title: "每周更新新游戏",
      description: "持续加入新玩法，让手表上的小游戏合集不会很快玩腻。",
    },
    {
      title: "专门为 Apple Watch 定制",
      description: "包含表冠交互、震动反馈、双端同步和排行榜，定位很明确。",
    },
    {
      title: "已更新 30+ 手表小游戏",
      description:
        "不只是几个示例玩法，已经覆盖 30+ 款适合 Apple Watch 快玩的经典小游戏。",
    },
  ],
  marquee: [
    "2048",
    "俄罗斯方块",
    "五子棋",
    "泡泡龙",
    "黄金矿工",
    "飞刀挑战",
    "足球之星",
    "都市赛车",
    "打砖块",
    "合成西红柿",
  ],
  reasonsTitle: "为什么这类游戏更适合出现在 Apple Watch 上",
  reasonsLead:
    "它不是把手机游戏硬塞进手表，而是把短时、轻量、容易马上开始的玩法，放到你最容易抬腕的设备上。",
  reasons: [
    {
      title: "抬腕就能开始",
      description: "Apple Watch 本来就更接近日常高频触达场景，打开门槛更低。",
      icon: "mdi:watch-variant",
    },
    {
      title: "经典玩法天然适配",
      description:
        "2048、俄罗斯方块、五子棋这类规则清晰的游戏，更适合 watchOS 小屏快玩。",
      icon: "mdi:cards-outline",
    },
    {
      title: "双端职责很清楚",
      description:
        "Apple Watch 负责快玩，iPhone 负责完整浏览、排行和沉浸一点的操作。",
      icon: "mdi:devices",
    },
    {
      title: "碎片时间更有价值",
      description: "不需要预留整段时间，几分钟也能完成一局，停下来也没有负担。",
      icon: "mdi:flash-outline",
    },
  ],
  scenariosTitle: "这些时刻，Apple Watch 游戏会比手机更顺手",
  scenariosLead:
    "当你只是想打发几分钟，又不想拿出手机时，这种 watchOS 小游戏会自然成为更好的入口。",
  scenarios: [
    {
      label: "通勤",
      title: "通勤路上来一局",
      description: "不用掏手机，也能轻松消磨几分钟。",
    },
    {
      label: "排队",
      title: "排队时不只是刷消息",
      description: "打开就能玩一小局，也更容易停下来。",
    },
    {
      label: "工作间隙",
      title: "工作间隙短暂停顿",
      description: "几分钟刚刚好，不会太沉浸。",
    },
  ],
  experienceTitle: "Apple Watch 负责快玩，iPhone 负责补全体验",
  experienceLead:
    "这不是简单的 iPhone + Apple Watch 双端支持，而是两个设备各自承担最合适的角色。",
  experience: [
    {
      platform: "watchOS",
      title: "在手腕上快速开始",
      points: [
        "更适合几分钟一局的短时玩法",
        "规则清晰，天然适合 Apple Watch 小屏交互",
        "让 watchOS 小游戏真正有独立存在的价值",
      ],
    },
    {
      platform: "iPhone",
      title: "在手机上看得更全",
      points: [
        "更方便浏览游戏列表和查看排行",
        "大屏展示更舒适，也更像完整小游戏合集",
        "让整个产品既能快玩，也能长期保留",
      ],
    },
  ],
  galleryTitle: "真实画面，能更快说明它值不值得下载",
  galleryLead:
    "先看 Apple Watch 上的核心体验，再看 iPhone 如何补全列表、排行和更多浏览场景。",
  watchGalleryTitle: "Apple Watch 上的小游戏",
  watchGalleryLead: "先看最能体现差异化的部分。",
  iosGalleryTitle: "iPhone 上的补充体验",
  iosGalleryLead: "再看手机端如何补全浏览和排行。",
  faqTitle: "常见问题",
  faqLead: "先把用户最容易关心的几个问题说清楚，下载决策会更轻松。",
  faqs: [
    {
      question: "这款 App 是真的主要给 Apple Watch 玩的吗？",
      answer:
        "是。Apple Watch 负责快速开玩，iPhone 更像补充浏览、收藏和排行榜的辅助入口，不是简单把手机游戏缩到手表上。",
    },
    {
      question: "没有网络也能玩吗？",
      answer:
        "可以。页面里已经明确强调了离线可玩，这也是它适合通勤、排队和短暂空档场景的重要原因。",
    },
    {
      question: "iPhone 端主要有什么用？",
      answer:
        "iPhone 端更适合看完整游戏列表、浏览收藏和查看排行榜；同时手表端的游戏在 iPhone 上也都可以玩，游戏进度和排行榜会在双端共享。",
    },
    {
      question: "这类游戏适合在什么场景玩？",
      answer:
        "很适合通勤路上、排队等待、工作间隙这类只有几分钟空档的场景。因为 Apple Watch 抬腕就能开始，不用特意掏手机，玩一小局也更容易及时停下来，不会有太强的打扰感。",
    },
    {
      question: "现在大概有多少小游戏？",
      answer:
        "当前已经更新 30+ 款适合 Apple Watch 快玩的小游戏，而且还在持续加入新内容。",
    },
    {
      question: "最近 1.3.1 更新了什么？",
      answer:
        "最新 1.3.1 版本新增了 Asteroid，同时也修复了几款旧游戏的玩法问题。这类持续更新对 Apple Watch 游戏合集尤其重要，因为用户会更容易判断它不是一次性上架后就停更的产品。",
    },
    {
      question: "现在支持哪些游戏？",
      answer:
        "当前游戏列表包括：月球着陆、记忆翻牌、推箱子、挖金子、打砖块、扫雷、合成西红柿、足球之星、彩球排序、飞刀挑战、都市赛车、泡泡消除、飞机大战、跳一跳、斗地主、飞机大冒险、别踩白块、堆木头、切水果、连连看、消消乐、功德木鱼、经典乒乓、颜色反应、躲避方块、井字棋、数独、五子棋、俄罗斯方块、2048、数字华容道、贪吃蛇、打地鼠。",
    },
    {
      question: "游戏是否收费？",
      answer:
        "游戏内提供了 10 多款免费游戏，其余游戏可以免费试玩 5 次；同时提供买断式购买选项，也可以选择按年订阅。",
    },
  ],
  closingTitle:
    "想找一款真正适合 Apple Watch 的小游戏 App，这一款已经很接近答案",
  closingLead:
    "如果你需要的是一款能在碎片时间随手开玩的 Apple Watch 游戏合集，同时又有 iPhone 端补全体验，单机游戏大全值得直接去 App Store 看看。",
  closingSupport: [
    "离线可玩",
    "无广告",
    "每周更新新游戏",
    "已更新 30+ 手表小游戏",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone and App Store are trademarks of Apple Inc.",
};

const baseEnCopy: LandingCopy = {
  lang: "en",
  title: "Games for Watch (GameHub) – Download 35+ Mini Games on Apple Watch",
  description:
    "What games can you download on an Apple Watch? Get 35+ wrist-ready mini games in one watchOS app — Tetris, 2048, Sudoku, Snake & Arcade classics. Offline play, Digital Crown controls, no ads, free to try.",
  url: "/",
  nav: [
    { title: "Top Games", url: "#featured-games" },
    { title: "Screenshots", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("en"),
  eyebrow: "watchOS mini games with an iPhone companion",
  heroTitle: "35+ classic mini games built for Apple Watch first",
  heroLead:
    "Play quick rounds right on your wrist with Digital Crown controls, zero ads, and 100% offline support — then switch to iPhone for the full catalog and Game Center leaderboards.",
  ctaPrimary: "Download Free on the App Store",
  ctaSecondary: "See Watch screenshots",
  heroSupport: [
    "Apple Watch first",
    "35+ classic mini games",
    "100% offline & no ads",
  ],
  appStoreUrl,
  availability: "Available on the App Store for both iPhone and Apple Watch.",
  trustBadges: [
    "Offline play",
    "No ads",
    "Digital Crown controls",
    "35+ watch mini games",
  ],
  socialProof: [
    { value: "704", label: "Public ratings" },
    { value: currentAppVersion, label: "Current version" },
    { value: "4+", label: "Age rating" },
  ],
  proofTitle:
    "This is more than a watchOS checkbox. The trust signals are already there.",
  proofLead:
    "For Apple Watch games, credibility comes from proof that the app is maintained, easy to pick up, and actually worth keeping installed. The public App Store page already supports that story.",
  proofItems: [
    {
      title: "100% offline play",
      description:
        "Jump into a quick round on flights, subways, or queues without needing Wi-Fi or your iPhone nearby.",
    },
    {
      title: "Zero ads",
      description:
        "Short wrist sessions stay clean and uninterrupted — no pop-ups or forced video ads.",
    },
    {
      title: "Regular new games",
      description:
        "Fresh titles and gameplay updates keep the collection active instead of static.",
    },
    {
      title: "Digital Crown & haptics",
      description:
        "Tactile Crown controls, crisp dark-mode visuals, iCloud sync, and Game Center leaderboards built for watchOS.",
    },
    {
      title: "35+ playable classics",
      description:
        "10+ mini games are completely free to play, with 5 free trial rounds on every other title in the collection.",
    },
  ],
  marquee: [
    "2048",
    "Tetris",
    "Gomoku",
    "Bubble Shooter",
    "Gold Miner",
    "Knife Challenge",
    "Soccer Star",
    "Racing",
    "Brick Breaker",
    "Merge Tomato",
  ],
  reasonsTitle: "Why this kind of game fits Apple Watch so well",
  reasonsLead:
    "It is not about shrinking phone games onto a watch. It is about putting short, clear, easy-to-start play on the device you already raise throughout the day.",
  reasons: [
    {
      title: "Instant from your wrist",
      description:
        "Apple Watch sits closer to high-frequency spare moments than your phone does.",
      icon: "mdi:watch-variant",
    },
    {
      title: "Classic formats fit naturally",
      description:
        "Games like 2048, Tetris, and Gomoku are clear enough to work well on a watch-sized canvas.",
      icon: "mdi:cards-outline",
    },
    {
      title: "Clear dual-device roles",
      description:
        "Apple Watch is for quick play, while iPhone covers deeper browsing and rankings.",
      icon: "mdi:devices",
    },
    {
      title: "Better for spare time",
      description:
        "A few minutes is enough for a satisfying round, without turning into a full commitment.",
      icon: "mdi:flash-outline",
    },
  ],
  scenariosTitle:
    "These are the moments where Apple Watch games feel more natural",
  scenariosLead:
    "When you only want a few minutes of play and do not want to reach for your phone, watchOS mini games become the better entry point.",
  scenarios: [
    {
      label: "Commute",
      title: "Quick play on the go",
      description: "You do not always need to pull out your phone.",
    },
    {
      label: "Waiting",
      title: "Better than endless message checking",
      description: "Open a short game, then stop easily when it is your turn.",
    },
    {
      label: "Short breaks",
      title: "A quick mental reset",
      description:
        "A few minutes is enough without losing your whole afternoon.",
    },
  ],
  experienceTitle:
    "Apple Watch handles fast play. iPhone completes the experience.",
  experienceLead:
    "This is not generic dual-device support. Each device has a clearer role in the overall product.",
  experience: [
    {
      platform: "watchOS",
      title: "Start fast on your wrist",
      points: [
        "Perfect for short sessions",
        "Games like 2048 and Gomoku fit the watch naturally",
        "It feels designed for Apple Watch instead of reduced from a phone app",
      ],
    },
    {
      platform: "iPhone",
      title: "See more on the phone",
      points: [
        "Better for lists and rankings",
        "The larger screen makes the collection feel fuller",
        "It helps the app stay worth keeping installed",
      ],
    },
  ],
  galleryTitle: "Real screens make the download decision easier",
  galleryLead:
    "Start with the Apple Watch core experience, then see how iPhone fills in browsing, rankings, and the rest of the collection.",
  watchGalleryTitle: "Mini games on Apple Watch",
  watchGalleryLead: "Start with the strongest differentiator.",
  iosGalleryTitle: "The iPhone companion layer",
  iosGalleryLead: "Then see how iPhone broadens browsing and support.",
  faqTitle: "FAQ",
  faqLead:
    "Answer the biggest questions up front so the download decision feels easier.",
  faqs: [
    {
      question: "What games can you download on an Apple Watch right now?",
      answer:
        "With GameHub (Games for Watch) on the App Store, you can download 35+ wrist-ready mini games in one app — including 2048, Tetris, Sudoku, Snake, Brick Breaker, Classic Pong, Space Invaders, Gomoku, Reversi, Minesweeper, Sokoban, Bubble Shooter, and Gold Miner.",
    },
    {
      question: "Is this really built for Apple Watch first?",
      answer:
        "Yes. Apple Watch is where quick play happens with Digital Crown and single-tap controls, while iPhone supports full catalog browsing, favorites, and Game Center rankings.",
    },
    {
      question: "Can I play offline without Wi-Fi or my iPhone?",
      answer:
        "Yes. Core gameplay runs 100% offline on your wrist, making it ideal for flights, underground subway commutes, waiting rooms, and quick breaks.",
    },
    {
      question: "What is the iPhone app mainly for?",
      answer:
        "The iPhone companion makes it comfortable to browse all 39 games, manage favorites, and check global leaderboards. Every Apple Watch game is also playable on iPhone with synced scores.",
    },
    {
      question: "How many mini games are included now?",
      answer:
        "The collection currently includes 39 playable Apple Watch mini games across puzzle, arcade, reaction, board, and casual genres, with new games added regularly.",
    },
    {
      question: "What is new in version 1.7.1?",
      answer:
        "Version 1.7.1 adds new mini games including Pocket Fossils, Rolling Ball, and Cat Stack, expands Pocket Fishing with 200 new fish species, and polishes controls across existing watchOS titles.",
    },
    {
      question: "Do I have to pay to play?",
      answer:
        "Downloading from the App Store is free and there are zero ads. Over 10 games are completely free to play forever, and every other game can be tried 5 times free before choosing an optional one-time unlock or annual pass.",
    },
    {
      question: "Why is the app named GameHub on the App Store?",
      answer:
        "Games for Watch is our official website brand, and the App Store listing is published under GameHub - Watch Games (App Store ID 6752821820).",
    },
  ],
  closingTitle:
    "If you want an Apple Watch game app that actually feels made for the watch, start here",
  closingLead:
    "Games for Watch gives you a real watchOS mini game collection first, then a broader companion experience on iPhone. That makes it easy to justify a download.",
  closingSupport: [
    "Offline play",
    "No ads",
    "Digital Crown controls",
    "35+ watch mini games",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone and App Store are trademarks of Apple Inc.",
};

export const enCopy: LandingCopy = {
  ...baseEnCopy,
  featuredCatalog: {
    eyebrow: "Playable Lineup",
    title: "What games can you download on an Apple Watch?",
    lead: "Download GameHub once to unlock 35+ bite-size watchOS classics designed for Digital Crown, quick taps, and offline play — no tiny shrunken phone UIs.",
    categories: [
      {
        badge: "Puzzle & Brain",
        title: "Logic & number classics",
        description:
          "Crisp, glanceable boards you can pause anytime and finish in one or two minutes.",
        games: [
          { label: "2048", href: "/games/game2048/" },
          { label: "Sudoku", href: "/games/sudoku/" },
          { label: "Sokoban", href: "/games/sokoban/" },
          { label: "Sliding Puzzle", href: "/games/hua_rong_dao/" },
        ],
      },
      {
        badge: "Arcade & Action",
        title: "Digital Crown & reflex hits",
        description:
          "Tactile Crown rotation and single-tap arcade loops built specifically for the wrist.",
        games: [
          { label: "Tetris", href: "/games/tetris/" },
          { label: "Brick Breaker", href: "/games/brick_breaker/" },
          { label: "Snake", href: "/games/snake/" },
          { label: "Space Invaders", href: "/games/space_invaders/" },
        ],
      },
      {
        badge: "Board & Casual",
        title: "Quick 1-minute breaks",
        description:
          "Zero-tutorial favorites for commutes, queues, and waiting rooms with 100% offline play.",
        games: [
          { label: "Gomoku", href: "/games/wuziqi/" },
          { label: "Minesweeper", href: "/games/minesweeper/" },
          { label: "Reversi", href: "/games/reversi/" },
          { label: "Bubble Shooter", href: "/games/bubble_shooter/" },
        ],
      },
    ],
    downloadLabel: "Get 35+ Watch Games Free",
    links: [
      { label: "Best Apple Watch Games Guide", href: "/apple-watch-games/" },
      {
        label: "Offline Watch Games (No Phone/Wi-Fi)",
        href: "/offline-apple-watch-games/",
      },
      { label: "watchOS Game Design Guide", href: "/watchos-games/" },
      { label: "Browse All 39 Playable Games", href: "/games/" },
    ],
  },
};

export const jaCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "ja",
  title:
    "Apple Watch（アップルウォッチ）ゲームおすすめ無料アプリ｜35種以上のミニゲーム集",
  description:
    "Apple Watch（アップルウォッチ）でできる無料・オフライン対応のおすすめミニゲーム集「GameHub」。テトリス・2048・五目並べ・数独・スネークなど人気の暇つぶしゲーム35種以上を手首ですぐプレイ。広告なし・ランキング対応。",
  url: "/ja/",
  nav: [
    { title: "人気ゲーム", url: "#featured-games" },
    { title: "プレイ画面", url: "#gallery" },
    { title: "よくある質問", url: "#faq" },
  ],
  languages: localeLanguages("ja"),
  eyebrow: "Apple Watch（アップルウォッチ）向け無料・オフラインミニゲーム集",
  heroTitle: "Apple Watchでできる定番ミニゲーム35種以上を、手首ですぐ。",
  heroLead:
    "通勤電車や待ち時間のちょっとした暇つぶしに、スマホを取り出さず手首で即プレイ。10本以上が完全無料・広告なし・オフライン対応で、対応ゲーム一覧やランキングはiPhoneとも同期します。",
  ctaPrimary: "App Storeで無料ダウンロード",
  ctaSecondary: "収録ゲームと画面を見る",
  featuredCatalog: {
    eyebrow: "人気ランキング・対応ジャンル",
    title: "Apple Watchで人気の定番ゲームランキング・対応一覧",
    lead: "「アップルウォッチでできるゲームは何がある？」という方に人気の定番タイトルを1つのアプリ（GameHub）に収録。Digital Crownとタップ操作で快適に遊べます。",
    categories: [
      {
        badge: "人気No.1 ジャンル",
        title: "パズル・脳トレ定番",
        description:
          "小さな画面でも見やすく、1〜2分のスキマ時間や通勤中の暇つぶしに最適。",
        games: [
          { label: "2048", href: "/ja/games/game2048/" },
          { label: "数独（ナンプレ）", href: "/ja/games/sudoku/" },
          { label: "倉庫番", href: "/ja/games/sokoban/" },
          { label: "15パズル", href: "/ja/games/hua_rong_dao/" },
        ],
      },
      {
        badge: "Digital Crown対応",
        title: "定番アーケード・アクション",
        description:
          "クラウン回転と触覚フィードバックで直感的に遊べる名作アーケード集。",
        games: [
          { label: "テトリス", href: "/ja/games/tetris/" },
          { label: "ブロック崩し", href: "/ja/games/brick_breaker/" },
          { label: "スネーク", href: "/ja/games/snake/" },
          { label: "スペースインベーダー", href: "/ja/games/space_invaders/" },
        ],
      },
      {
        badge: "オフライン・無料枠充実",
        title: "ボード＆短時間の暇つぶし",
        description:
          "機内や地下鉄など圏外でも通信なしでサッと1局遊べて、途中でいつでも中断可能。",
        games: [
          { label: "五目並べ", href: "/ja/games/wuziqi/" },
          { label: "リバーシ（オセロ）", href: "/ja/games/reversi/" },
          { label: "マインスイーパー", href: "/ja/games/minesweeper/" },
          { label: "バブルシューター", href: "/ja/games/bubble_shooter/" },
        ],
      },
    ],
    downloadLabel: "App Storeで無料入手（GameHub）",
    links: [
      { label: "対応ゲーム一覧（全39種）を見る", href: "/ja/games/" },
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
      title: "完全オフライン対応",
      description:
        "通信やWi-Fiがなくても手首ですぐ遊べるため、通勤電車・飛行機・待ち時間の暇つぶしに最適です。",
    },
    {
      title: "広告なしで快適",
      description:
        "短いプレイの途中で動画広告やバナーに邪魔されず、ストレスなく集中できます。",
    },
    {
      title: "継続アップデートで新作追加",
      description:
        "新しいミニゲームが順次追加されるため、長く入れておける定番アプリとして楽しめます。",
    },
    {
      title: "Apple Watch専用に最適化",
      description:
        "Digital Crown操作、触覚フィードバック、省電力ダーク画面、Game Centerランキングに対応。",
    },
    {
      title: "35種以上収録・10本以上無料",
      description:
        "ダウンロード無料で10本以上を制限なく無料プレイ可能。残りのゲームも各5回まで無料で試せます。",
    },
  ],
  galleryTitle: "実際のプレイ画面で見るApple Watchミニゲーム集",
  galleryLead:
    "まずApple Watchでの見やすい画面と操作感を確認し、そのあとiPhone側の対応ゲーム一覧・ランキング画面もチェックできます。",
  faqTitle: "よくある質問",
  faqLead: "ダウンロード前に気になる無料範囲・対応ゲーム・オフライン動作をまとめました。",
  faqs: [
    {
      question:
        "Apple Watch（アップルウォッチ）に入れられるおすすめの無料ゲームはありますか？",
      answer:
        "はい。「GameHub（Games for Watch）」をApp Storeから無料ダウンロードすると、2048・テトリス・五目並べ・数独・マインスイーパー・スネークなど10本以上の定番ミニゲームを広告なしで無料プレイできます。さらに全39種の収録タイトルもそれぞれ5回まで無料でお試し可能です。",
    },
    {
      question: "オフライン（通信なし・圏外）でも暇つぶしに遊べますか？",
      answer:
        "はい、すべてのミニゲームがオフラインプレイに対応しています。地下鉄での通勤中や飛行機内、ちょっとした待ち時間でもスマホを取り出さずに手首だけで遊べます。",
    },
    {
      question: "このアプリは本当にApple Watchメインで設計されていますか？",
      answer:
        "はい。スマホ画面を無理に縮小したものではなく、Apple Watchの小さな画面・Digital Crown回転・ワンタップ操作を主役に設計されています。iPhone側はゲーム一覧の閲覧やランキング確認を補完する役割です。",
    },
    {
      question: "現在どんなゲームに対応していますか？（対応ゲーム一覧）",
      answer:
        "現在39種類のミニゲームに対応しています：2048、テトリス、数独（ナンプレ）、五目並べ、リバーシ（オセロ）、倉庫番、マインスイーパー、ブロック崩し、スネーク、スペースインベーダー、バブルシューター、ゴールドマイナー、クラシックポン、15パズル、三目並べ、モグラたたき、神経衰弱、ボールソート、ムーンランダー、アステロイド、フロッガー、ナイフヒット、シティレーサー、フルーツカット、3マッチパズルなど幅広いジャンルを1本で遊べます。",
    },
    {
      question: "iPhoneアプリは主に何に使いますか？",
      answer:
        "iPhone側では全収録ゲームの一覧検索、お気に入り管理、Game Centerランキングの確認が見やすく行えます。また、Apple Watchと同じゲームをiPhoneの大画面でも遊べてスコアも同期されます。",
    },
    {
      question: "最新バージョン（1.7.1）では何が新しくなりましたか？",
      answer:
        "最新のバージョン1.7.1では「ポケット化石発掘」「コロコロボール」「ねこ重ねパズル」の新作3タイトルが追加され、「ポケット釣り」にも新魚種が追加されるなど継続的にアップデートされています。",
    },
    {
      question: "課金しないと遊べませんか？",
      answer:
        "アプリのダウンロードは無料で、10本以上の定番ゲームは課金なしでずっと遊べます。全タイトルを無制限に解放したい場合のみ、買い切り（1回払い）または年額プランから選べます。",
    },
    {
      question: "なぜApp Storeでは「GameHub」という名前で表示されるのですか？",
      answer:
        "「Games for Watch」は公式サイトのブランド名で、App Store上のアプリ名は「GameHub: Watch Games」（App ID: 6752821820）として配信されています。",
    },
  ],
  closingTitle:
    "Apple Watchで本当に遊べる定番ゲームアプリを探しているなら、まずは無料で体験",
  closingLead:
    "35種以上の定番パズル・アーケード・ボードゲームを、手首でいつでもオフライン＆広告なしで。App Storeから無料でダウンロードしてすぐ始められます。",
  closingSupport: [
    "オフライン対応",
    "広告なし",
    "10本以上無料",
    "35種以上のゲーム",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch、watchOS、iPhone、App Store は Apple Inc. の商標です。",
};

export const koCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "ko",
  title: "Apple Watch 게임 앱 | watchOS 미니게임 모음 - Games for Watch",
  description:
    "Apple Watch 게임을 찾는 사람을 위한 watchOS 미니게임 앱입니다. 2048, 테트리스, 오목, 버블 슈터, 골드 마이너 등을 Apple Watch와 iPhone에서 즐길 수 있고 오프라인 플레이도 지원합니다.",
  url: "/ko/",
  nav: [
    { title: "화면", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("ko"),
  eyebrow: "Apple Watch 우선 미니게임 컬렉션",
  heroTitle: "Apple Watch를 메인으로 만든 미니게임 모음",
  heroLead:
    "손목에서 바로 한 판 시작하고, 더 많은 게임과 목록은 iPhone에서 편하게 둘러볼 수 있습니다.",
  ctaPrimary: "App Store에서 다운로드",
  ctaSecondary: "실제 화면 보기",
  proofItems: [
    {
      title: "오프라인 플레이",
      description:
        "네트워크 없이도 바로 플레이할 수 있어 짧은 빈 시간에 잘 맞습니다.",
    },
    {
      title: "광고 없음",
      description: "짧은 플레이 흐름이 광고로 끊기지 않아 더 깔끔합니다.",
    },
    {
      title: "매주 새 게임 추가",
      description:
        "새로운 게임이 계속 추가되어 컬렉션이 금방 지루해지지 않습니다.",
    },
    {
      title: "Apple Watch 맞춤 설계",
      description:
        "디지털 크라운, 햅틱, 동기화, 랭킹까지 Apple Watch용으로 설계되었습니다.",
    },
    {
      title: "30개 이상의 미니게임",
      description:
        "스토어용 데모가 아니라 이미 충분히 많은 게임이 들어 있습니다.",
    },
  ],
  galleryTitle: "실제 화면을 보면 다운로드할 이유가 더 분명해집니다",
  galleryLead:
    "먼저 Apple Watch의 핵심 플레이를 보고, 그다음 iPhone이 목록과 랭킹을 어떻게 보완하는지 확인할 수 있습니다.",
  faqTitle: "자주 묻는 질문",
  faqLead: "다운로드 전에 가장 궁금한 점을 먼저 정리해 둔 섹션입니다.",
  faqs: [
    {
      question: "이 앱은 정말 Apple Watch 중심인가요?",
      answer:
        "네. 빠르게 한 판 즐기는 곳은 Apple Watch이고, iPhone은 목록 확인, 즐겨찾기, 랭킹 확인을 보완하는 역할입니다.",
    },
    {
      question: "인터넷 없이도 플레이할 수 있나요?",
      answer:
        "네. 오프라인 플레이를 지원해서 출퇴근길, 대기 시간, 짧은 공백 시간에 특히 잘 맞습니다.",
    },
    {
      question: "iPhone 앱은 주로 무엇에 쓰나요?",
      answer:
        "iPhone에서는 전체 게임 목록, 즐겨찾기, 랭킹을 더 편하게 볼 수 있습니다. Apple Watch 게임은 iPhone에서도 플레이 가능하며 진행 상황과 랭킹이 공유됩니다.",
    },
    {
      question: "어떤 상황에서 하기 좋나요?",
      answer:
        "출퇴근 중, 줄을 서 있을 때, 업무 사이 짧은 휴식 같은 몇 분짜리 빈 시간에 잘 맞습니다. 휴대폰을 꺼내지 않고 바로 시작하고, 한 판 후 바로 멈추기 쉽기 때문입니다.",
    },
    {
      question: "지금 게임은 몇 개 정도 있나요?",
      answer:
        "Apple Watch에 잘 맞는 미니게임이 이미 30개 이상 들어 있고 계속 추가되고 있습니다.",
    },
    {
      question: "1.3.1 업데이트에는 무엇이 추가되었나요?",
      answer:
        "최신 1.3.1 버전에서는 Asteroid가 추가되었고, 기존 여러 게임의 플레이 문제도 함께 다듬었습니다. 이런 업데이트 흐름은 컬렉션이 계속 관리되고 있다는 신호가 됩니다.",
    },
    {
      question: "현재 어떤 게임을 지원하나요?",
      answer:
        "현재 월구 착륙, 메모리 카드 뒤집기, 소코반, 골드 마이너, 브릭 브레이커, 지뢰찾기, 토마토 합치기, 축구 스타, 볼 정렬, 나이프 챌린지, 레이싱, 버블 슈터, 비행기 전투, 점프 점프, 두디주, 비행기 어드벤처, 화이트 타일 피하기, 나무 쌓기, 과일 자르기, 연련간, 매치3, 목어, 클래식 퐁, 컬러 반응, 블록 피하기, 틱택토, 스도쿠, 오목, 테트리스, 2048, 숫자 퍼즐, 스네이크, 두더지 잡기를 지원합니다.",
    },
    {
      question: "유료 결제가 필요한가요?",
      answer:
        "10개 이상 게임은 무료로 플레이할 수 있습니다. 나머지 게임도 5회까지 무료 체험이 가능하며, 영구 구매와 연간 구독 둘 다 제공합니다.",
    },
  ],
  closingTitle:
    "Apple Watch에 정말 잘 맞는 게임 앱을 찾는다면, 여기서 시작해 볼 만합니다",
  closingLead:
    "Games for Watch는 먼저 Apple Watch에서 빠르게 즐기는 경험을 제공하고, iPhone이 목록과 랭킹을 보완합니다. 다운로드할 이유를 만들기 좋은 구성입니다.",
  closingSupport: [
    "오프라인 플레이",
    "광고 없음",
    "매주 새 게임",
    "30개 이상의 게임",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone 및 App Store는 Apple Inc.의 상표입니다.",
};

export const frCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "fr",
  title: "Jeux Apple Watch | mini-jeux watchOS - Games for Watch",
  description:
    "Une app de jeux Apple Watch pour watchOS avec support iPhone. Retrouvez 2048, Tetris, Gomoku, Bubble Shooter, Gold Miner et d’autres mini-jeux jouables sur Apple Watch, meme hors ligne.",
  url: "/fr/",
  nav: [
    { title: "Captures", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("fr"),
  eyebrow: "Collection de mini-jeux d’abord pour Apple Watch",
  heroTitle: "Une collection de mini-jeux pensee pour Apple Watch",
  heroLead:
    "Lancez une partie directement au poignet. Quand vous voulez voir plus de jeux ou la liste complete, passez sur iPhone.",
  ctaPrimary: "Telecharger sur l’App Store",
  ctaSecondary: "Voir les ecrans",
  proofItems: [
    {
      title: "Mode hors ligne",
      description:
        "Vous pouvez jouer sans connexion, ce qui convient bien aux moments libres tres courts.",
    },
    {
      title: "Sans publicite",
      description:
        "Les sessions restent fluides et propres, sans interruption publicitaire.",
    },
    {
      title: "Nouveaux jeux chaque semaine",
      description: "La collection continue d’evoluer au lieu de rester figee.",
    },
    {
      title: "Concu pour Apple Watch",
      description:
        "Couronne, retours haptiques, synchro et classements renforcent l’usage montre.",
    },
    {
      title: "30+ mini-jeux",
      description:
        "Ce n’est pas une simple demo de boutique, mais deja une collection fournie.",
    },
  ],
  galleryTitle:
    "Les vraies captures rendent le telechargement plus facile a justifier",
  galleryLead:
    "Commencez par l’experience principale sur Apple Watch, puis voyez comment l’iPhone complete la navigation et les classements.",
  faqTitle: "FAQ",
  faqLead:
    "Les questions les plus importantes sont rassemblees ici avant le telechargement.",
  faqs: [
    {
      question: "Cette app est-elle vraiment pensee d’abord pour Apple Watch ?",
      answer:
        "Oui. L’Apple Watch sert au jeu rapide, tandis que l’iPhone complete surtout avec la navigation, les favoris et les classements.",
    },
    {
      question: "Peut-on jouer sans connexion ?",
      answer:
        "Oui. Le mode hors ligne est l’une des raisons pour lesquelles l’app convient bien aux trajets, aux files d’attente et aux petits moments libres.",
    },
    {
      question: "A quoi sert principalement l’app iPhone ?",
      answer:
        "L’iPhone permet de voir plus facilement la liste complete, les favoris et les classements. Les jeux jouables sur Apple Watch le sont aussi sur iPhone, avec progression et classements partages.",
    },
    {
      question: "Dans quels moments est-ce le plus adapte ?",
      answer:
        "C’est ideal pour les trajets, les files d’attente et les petites pauses au travail. On lance une partie sans sortir le telephone, puis on s’arrete facilement apres quelques minutes.",
    },
    {
      question: "Combien de mini-jeux sont inclus actuellement ?",
      answer:
        "L’app propose deja plus de 30 mini-jeux adaptes a Apple Watch, et la collection continue de s’agrandir.",
    },
    {
      question: "Quoi de neuf dans la version 1.3.1 ?",
      answer:
        "La version 1.3.1 ajoute Asteroid et apporte aussi plusieurs corrections de gameplay sur d’autres titres. Ce rythme de mise a jour aide a montrer que la collection continue d’etre entretenue.",
    },
    {
      question: "Quels jeux sont actuellement disponibles ?",
      answer:
        "La liste actuelle comprend Moon Landing, Memory Match, Sokoban, Gold Miner, Brick Breaker, Minesweeper, Merge Tomato, Soccer Star, Ball Sort, Knife Challenge, Racing Car, Bubble Shooter, Plane Battle, Jump Jump, Dou Dizhu, Plane Adventure, Don’t Tap the White Tile, Stack Wood, Fruit Cut, Lianliankan, Match-3, Wooden Fish, Classic Pong, Color Reaction, Dodge Blocks, Tic-Tac-Toe, Sudoku, Gomoku, Tetris, 2048, Number Puzzle, Snake et Whac-A-Mole.",
    },
    {
      question: "Faut-il payer pour jouer ?",
      answer:
        "Plus de 10 jeux sont gratuits. Les autres peuvent etre essayes 5 fois gratuitement, avec au choix un achat unique ou un abonnement annuel.",
    },
  ],
  closingTitle:
    "Si vous cherchez une app de jeux Apple Watch vraiment adaptee a la montre, commencez ici",
  closingLead:
    "Games for Watch offre d’abord une vraie experience de mini-jeux sur Apple Watch, puis l’iPhone complete avec plus de navigation et de contexte. C’est une base solide pour convaincre au telechargement.",
  closingSupport: [
    "Hors ligne",
    "Sans pub",
    "Nouveaux jeux chaque semaine",
    "30+ mini-jeux",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone et App Store sont des marques d’Apple Inc.",
};

export const deCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "de",
  title:
    "Spiele für die Apple Watch – 35+ Minispiele (Kostenlos & Offline) | GameHub",
  description:
    "Welche Spiele gibt es für die Apple Watch? Spiele 35+ Klassiker wie 2048, Tetris, Sudoku, Puzzle-, Denk- & Action-Spiele direkt am Handgelenk – kostenlos testen, ohne Werbung & komplett offline.",
  url: "/de/",
  nav: [
    { title: "Spiele-Genres", url: "#featured-games" },
    { title: "Screenshots", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("de"),
  eyebrow: "35+ Minispiele für die Apple Watch – kostenlos & offline",
  heroTitle:
    "35+ Spiele für die Apple Watch – direkt am Handgelenk, auch offline",
  heroLead:
    "Starte kurze Runden direkt auf deiner Uhr mit Digital-Crown-Steuerung, ohne Werbung und ohne Internet. Für die komplette Spieleliste und Bestenlisten wechselst du einfach aufs iPhone.",
  ctaPrimary: "Kostenlos im App Store laden",
  ctaSecondary: "Echte Watch-Screens ansehen",
  featuredCatalog: {
    eyebrow: "Genres & Klassiker",
    title: "Beliebte Puzzle-, Denk- und Action-Spiele für die Apple Watch",
    lead: "Ob für die U-Bahn, Warteschlange oder kurze Pause: GameHub bündelt über 35 speziell für watchOS optimierte Minispiele in einer einzigen werbefreien App.",
    categories: [
      {
        badge: "Puzzle-Spiele",
        title: "Schnelle Puzzle-Klassiker",
        description:
          "Übersichtliche Spielfelder für 1–2 Minuten zwischendurch – jederzeit pausierbar.",
        games: [
          { label: "2048", href: "/de/games/game2048/" },
          { label: "Sokoban", href: "/de/games/sokoban/" },
          { label: "Bubble Shooter", href: "/de/games/bubble_shooter/" },
          { label: "15er-Schiebepuzzle", href: "/de/games/hua_rong_dao/" },
        ],
      },
      {
        badge: "Denkspiele & Strategie",
        title: "Logik & Brettspiele am Handgelenk",
        description:
          "Klare Regeln ohne Zeitdruck – ideal für Denksport auf dem Apple-Watch-Display.",
        games: [
          { label: "Sudoku", href: "/de/games/sudoku/" },
          { label: "Gomoku", href: "/de/games/wuziqi/" },
          { label: "Minesweeper", href: "/de/games/minesweeper/" },
          { label: "Reversi", href: "/de/games/reversi/" },
        ],
      },
      {
        badge: "Action & Arcade",
        title: "Digital Crown & Reaktionsspiele",
        description:
          "Präzise Steuerung über die Digital Crown oder schnelles Antippen mit haptischem Feedback.",
        games: [
          { label: "Tetris", href: "/de/games/tetris/" },
          { label: "Brick Breaker", href: "/de/games/brick_breaker/" },
          { label: "Snake", href: "/de/games/snake/" },
          { label: "Space Invaders", href: "/de/games/space_invaders/" },
        ],
      },
    ],
    downloadLabel: "Kostenlos im App Store laden",
    links: [
      { label: "Alle 39 Apple-Watch-Spiele ansehen", href: "/de/games/" },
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
      title: "100 % offline spielbar",
      description:
        "Ohne WLAN oder Mobilfunk sofort loslegen – ideal für Pendler, Flüge und kurze Wartezeiten.",
    },
    {
      title: "Keine Werbung",
      description:
        "Kurze Sessions am Handgelenk bleiben sauber und werden nie durch Werbevideos unterbrochen.",
    },
    {
      title: "Regelmäßig neue Spiele",
      description:
        "Laufende Updates mit neuen Titeln halten die Sammlung langfristig abwechslungsreich.",
    },
    {
      title: "Für die Apple Watch gebaut",
      description:
        "Digital Crown, Haptik, akkuschonendes dunkles Design, iPhone-Sync und Game-Center-Ranglisten.",
    },
    {
      title: "Über 35 Minispiele (10+ gratis)",
      description:
        "Mehr als 10 Klassiker sind dauerhaft kostenlos spielbar, alle weiteren lassen sich 5-mal gratis testen.",
    },
  ],
  galleryTitle: "Echte Watch-Screens machen die Download-Entscheidung leicht",
  galleryLead:
    "Sieh dir zuerst das Kernerlebnis auf der Apple Watch an und danach, wie das iPhone Listen, Rankings und mehr Überblick ergänzt.",
  faqTitle: "Häufige Fragen (FAQ)",
  faqLead:
    "Die wichtigsten Fragen zu kostenlosen Spielen, Genres und Offline-Modus vor dem Download.",
  faqs: [
    {
      question:
        "Welche Puzzle- und Denkspiele kann ich auf der Apple Watch spielen?",
      answer:
        "In GameHub (Games for Watch) kannst du beliebte Puzzle- und Denkspiele wie 2048, Sudoku, Sokoban, Minesweeper, Gomoku (Fünf in einer Reihe), Reversi, Ball Sort, Memory und das 15er-Schiebepuzzle direkt auf der Apple Watch spielen.",
    },
    {
      question: "Welche Action-Spiele funktionieren auf der Apple Watch?",
      answer:
        "Für schnelle Action am Handgelenk bietet die Sammlung Arcade- und Reaktionsklassiker mit Digital-Crown- und Tipp-Steuerung – darunter Tetris, Brick Breaker, Space Invaders, Asteroids, Snake, Classic Pong, Knife Hit und Whack-a-Mole.",
    },
    {
      question: "Muss ich bezahlen oder gibt es kostenlose Spiele?",
      answer:
        "Der Download im App Store ist kostenlos und komplett werbefrei. Über 10 Spiele sind dauerhaft gratis spielbar; alle übrigen Titel lassen sich 5-mal kostenlos ausprobieren. Wer alles freischalten möchte, hat die Wahl zwischen Einmalkauf und Jahresabo.",
    },
    {
      question: "Kann ich auch ohne Internetverbindung und ohne iPhone spielen?",
      answer:
        "Ja. Alle Minispiele laufen offline direkt auf der Apple Watch – perfekt für Flugmodus, U-Bahn, Wartezimmer und kurze Pausen zwischendurch.",
    },
    {
      question: "Ist die App wirklich zuerst für die Apple Watch gedacht?",
      answer:
        "Ja. Schnelle Spielrunden finden direkt auf der Apple Watch statt, während die iPhone-App vor allem die gesamte Spieleliste, Favoriten und Game-Center-Ranglisten übersichtlich ergänzt.",
    },
    {
      question: "Wie viele Minispiele sind aktuell in Version 1.7.1 enthalten?",
      answer:
        "Aktuell umfasst die Sammlung 39 spielbare Apple-Watch-Minispiele. Version 1.7.1 hat unter anderem Taschenfossilien, Kugelrollen und Katzenstapel ergänzt sowie bestehende Spiele weiter optimiert.",
    },
    {
      question: "Warum heißt die App im App Store „GameHub“?",
      answer:
        "Games for Watch ist unsere Website-Marke. Im deutschen App Store findest du dieselbe App unter dem Namen „GameHub: Watch Games“ (App-ID 6752821820).",
    },
  ],
  closingTitle:
    "Bereit für über 35 Spiele direkt auf deiner Apple Watch?",
  closingLead:
    "Lade GameHub kostenlos im App Store herunter: über 10 Minispiele sofort gratis spielen, komplett offline und garantiert ohne Werbung.",
  closingSupport: [
    "Offline spielbar",
    "Keine Werbung",
    "10+ Spiele gratis",
    "Über 35 Minispiele",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone und App Store sind Marken der Apple Inc.",
};

export const esCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "es",
  title: "Juegos para Apple Watch | minijuegos watchOS - Games for Watch",
  description:
    "Una app de juegos para Apple Watch en watchOS con soporte para iPhone. Juega a 2048, Tetris, Gomoku, Bubble Shooter, Gold Miner y otros minijuegos para Apple Watch incluso sin conexion.",
  url: "/es/",
  nav: [
    { title: "Capturas", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("es"),
  eyebrow: "Coleccion de minijuegos para Apple Watch",
  heroTitle: "Una coleccion de minijuegos pensada para Apple Watch",
  heroLead:
    "Empieza una partida rapida desde la muneca. Cuando quieras ver mas juegos o la lista completa, pasas al iPhone.",
  ctaPrimary: "Descargar en App Store",
  ctaSecondary: "Ver pantallas reales",
  proofItems: [
    {
      title: "Jugar sin conexion",
      description:
        "Puedes empezar una partida incluso sin red, ideal para ratos cortos.",
    },
    {
      title: "Sin anuncios",
      description:
        "Las sesiones cortas se mantienen limpias y sin interrupciones.",
    },
    {
      title: "Nuevos juegos cada semana",
      description:
        "La coleccion sigue creciendo en lugar de quedarse estancada.",
    },
    {
      title: "Hecho para Apple Watch",
      description:
        "Corona digital, vibracion, sincronizacion y rankings refuerzan el uso en reloj.",
    },
    {
      title: "30+ minijuegos",
      description:
        "No es una demo de tienda, sino una coleccion ya bastante amplia.",
    },
  ],
  galleryTitle: "Las pantallas reales hacen mas facil justificar la descarga",
  galleryLead:
    "Primero mira la experiencia principal en Apple Watch y luego como el iPhone completa listas, rankings y navegacion.",
  faqTitle: "Preguntas frecuentes",
  faqLead: "Aqui reunimos las dudas mas importantes antes de descargar.",
  faqs: [
    {
      question: "Esta app esta pensada de verdad para Apple Watch?",
      answer:
        "Si. Apple Watch es el lugar para jugar rapido, mientras que el iPhone complementa con lista completa, favoritos y rankings.",
    },
    {
      question: "Puedo jugar sin conexion a internet?",
      answer:
        "Si. El juego sin conexion es una de las razones por las que encaja tan bien en trayectos, colas y pequenos momentos libres.",
    },
    {
      question: "Para que sirve principalmente la app de iPhone?",
      answer:
        "En iPhone es mas comodo ver la lista completa, favoritos y rankings. Los juegos del Apple Watch tambien se pueden jugar en iPhone con progreso y rankings compartidos.",
    },
    {
      question: "En que momentos encaja mejor?",
      answer:
        "Funciona especialmente bien en el trayecto diario, haciendo cola o en pausas cortas del trabajo. Puedes empezar al instante sin sacar el telefono y parar con facilidad tras una partida breve.",
    },
    {
      question: "Cuantos minijuegos incluye ahora mismo?",
      answer:
        "La app ya incluye mas de 30 minijuegos aptos para Apple Watch y sigue sumando nuevos con el tiempo.",
    },
    {
      question: "Que trae nuevo la version 1.3.1?",
      answer:
        "La version 1.3.1 anade Asteroid y tambien ajusta varios juegos ya incluidos. Esa continuidad ayuda a transmitir que la coleccion sigue activa y mantenida.",
    },
    {
      question: "Que juegos estan disponibles actualmente?",
      answer:
        "La lista actual incluye Moon Landing, Memory Match, Sokoban, Gold Miner, Brick Breaker, Minesweeper, Merge Tomato, Soccer Star, Ball Sort, Knife Challenge, Racing Car, Bubble Shooter, Plane Battle, Jump Jump, Dou Dizhu, Plane Adventure, Don’t Tap the White Tile, Stack Wood, Fruit Cut, Lianliankan, Match-3, Wooden Fish, Classic Pong, Color Reaction, Dodge Blocks, Tic-Tac-Toe, Sudoku, Gomoku, Tetris, 2048, Number Puzzle, Snake y Whac-A-Mole.",
    },
    {
      question: "Hay que pagar para jugar?",
      answer:
        "Mas de 10 juegos son gratuitos. El resto se puede probar 5 veces gratis y luego elegir entre compra unica o suscripcion anual.",
    },
  ],
  closingTitle:
    "Si buscas una app de juegos para Apple Watch que realmente encaje con el reloj, empieza aqui",
  closingLead:
    "Games for Watch ofrece primero una experiencia real de minijuegos en Apple Watch y despues el iPhone amplia listas, rankings y navegacion. Es una base muy solida para convertir la descarga.",
  closingSupport: [
    "Sin conexion",
    "Sin anuncios",
    "Nuevos juegos cada semana",
    "30+ minijuegos",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone y App Store son marcas de Apple Inc.",
};

export const ptCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "pt",
  title: "Jogos para Apple Watch | minijogos watchOS - Games for Watch",
  description:
    "Um app de jogos para Apple Watch no watchOS com suporte para iPhone. Jogue 2048, Tetris, Gomoku, Bubble Shooter, Gold Miner e outros minijogos para Apple Watch, ate offline.",
  url: "/pt/",
  nav: [
    { title: "Capturas", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("pt"),
  eyebrow: "Colecao de minijogos para Apple Watch",
  heroTitle: "Uma colecao de minijogos feita para Apple Watch",
  heroLead:
    "Comece uma partida rapida direto no pulso. Quando quiser ver mais jogos ou a lista completa, passe para o iPhone.",
  ctaPrimary: "Baixar na App Store",
  ctaSecondary: "Ver telas reais",
  proofItems: [
    {
      title: "Jogo offline",
      description:
        "Da para jogar sem conexao, ideal para intervalos bem curtos.",
    },
    {
      title: "Sem anuncios",
      description: "As partidas curtas continuam limpas e sem interrupcoes.",
    },
    {
      title: "Novos jogos toda semana",
      description: "A colecao continua crescendo em vez de ficar parada.",
    },
    {
      title: "Feito para Apple Watch",
      description:
        "Coroa digital, haptica, sincronizacao e rankings reforcam o uso no relogio.",
    },
    {
      title: "30+ minijogos",
      description:
        "Nao e apenas uma demo de loja, mas uma colecao que ja e bem ampla.",
    },
  ],
  galleryTitle: "As telas reais ajudam a justificar melhor o download",
  galleryLead:
    "Veja primeiro a experiencia principal no Apple Watch e depois como o iPhone completa listas, rankings e navegacao.",
  faqTitle: "Perguntas frequentes",
  faqLead: "Aqui ficam reunidas as duvidas mais importantes antes do download.",
  faqs: [
    {
      question: "Este app foi mesmo pensado primeiro para Apple Watch?",
      answer:
        "Sim. O Apple Watch e o lugar para jogar rapido, enquanto o iPhone complementa com lista completa, favoritos e rankings.",
    },
    {
      question: "Posso jogar sem conexao com a internet?",
      answer:
        "Sim. O modo offline e uma das razoes mais claras para o app funcionar bem em deslocamentos, filas e pequenos intervalos.",
    },
    {
      question: "Para que serve principalmente o app no iPhone?",
      answer:
        "No iPhone fica mais facil ver a lista completa, favoritos e rankings. Os jogos do Apple Watch tambem podem ser jogados no iPhone, com progresso e rankings compartilhados.",
    },
    {
      question: "Em que momentos ele combina mais?",
      answer:
        "Funciona muito bem no trajeto diario, em filas e em pausas curtas do trabalho. Voce comeca na hora sem tirar o celular do bolso e tambem para com facilidade depois de uma rodada rapida.",
    },
    {
      question: "Quantos minijogos existem agora?",
      answer:
        "O app ja inclui mais de 30 minijogos adequados para Apple Watch e continua recebendo novos jogos com o tempo.",
    },
    {
      question: "O que ha de novo na versao 1.3.1?",
      answer:
        "A versao 1.3.1 adiciona Asteroid e tambem melhora varios jogos que ja estavam no app. Isso reforca que a colecao continua sendo mantida com frequencia.",
    },
    {
      question: "Quais jogos estao incluidos atualmente?",
      answer:
        "A lista atual inclui Moon Landing, Memory Match, Sokoban, Gold Miner, Brick Breaker, Minesweeper, Merge Tomato, Soccer Star, Ball Sort, Knife Challenge, Racing Car, Bubble Shooter, Plane Battle, Jump Jump, Dou Dizhu, Plane Adventure, Don’t Tap the White Tile, Stack Wood, Fruit Cut, Lianliankan, Match-3, Wooden Fish, Classic Pong, Color Reaction, Dodge Blocks, Tic-Tac-Toe, Sudoku, Gomoku, Tetris, 2048, Number Puzzle, Snake e Whac-A-Mole.",
    },
    {
      question: "Preciso pagar para jogar?",
      answer:
        "Mais de 10 jogos sao gratuitos. Os demais podem ser testados 5 vezes gratis, com opcao de compra unica ou assinatura anual.",
    },
  ],
  closingTitle:
    "Se voce procura um app de jogos para Apple Watch que realmente combine com o relogio, comece por aqui",
  closingLead:
    "Games for Watch entrega primeiro uma experiencia real de minijogos no Apple Watch e depois amplia tudo no iPhone com listas, rankings e mais contexto. Isso ajuda bastante na conversao de download.",
  closingSupport: [
    "Offline",
    "Sem anuncios",
    "Novos jogos toda semana",
    "30+ minijogos",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone e App Store sao marcas da Apple Inc.",
};

export const ruCopy: LandingCopy = {
  ...baseEnCopy,
  lang: "ru",
  title:
    "Игры на Apple Watch (Эпл Вотч) — 35+ мини-игр офлайн и бесплатно | GameHub",
  description:
    "Скачайте сборник из 35+ мини-игр на Apple Watch (Эпл Вотч): 2048, Тетрис, Судоку, Гомоку, Змейка и аркады на запястье. Работают офлайн без интернета и без рекламы — более 10 игр бесплатно в App Store.",
  url: "/ru/",
  nav: [
    { title: "Подборка игр", url: "#featured-games" },
    { title: "Скриншоты", url: "#gallery" },
    { title: "FAQ", url: "#faq" },
  ],
  languages: localeLanguages("ru"),
  eyebrow: "35+ мини-игр на Apple Watch (Эпл Вотч) — офлайн и без рекламы",
  heroTitle: "Игры на Apple Watch, в которые удобно играть прямо с запястья",
  heroLead:
    "Запускайте быструю партию на часах Эпл Вотч без телефона и интернета: головоломки, аркады и настольная классика с управлением Digital Crown. Полный каталог и таблицы рекордов — на iPhone.",
  ctaPrimary: "Скачать бесплатно в App Store",
  ctaSecondary: "Смотреть экраны на часах",
  featuredCatalog: {
    eyebrow: "Популярные жанры",
    title: "Во что поиграть на Apple Watch (Эпл Вотч): 35+ игр в одном приложении",
    lead: "Вместо десятка мелких иконок — единая коллекция GameHub, адаптированная под экран часов, колёсико Digital Crown и игру без сети.",
    categories: [
      {
        badge: "Головоломки",
        title: "Логика и цифры на запястье",
        description:
          "Чёткая графика и короткие партии на 1–2 минуты, которые легко поставить на паузу.",
        games: [
          { label: "2048", href: "/ru/games/game2048/" },
          { label: "Судоку", href: "/ru/games/sudoku/" },
          { label: "Сокобан", href: "/ru/games/sokoban/" },
          { label: "Пятнашки", href: "/ru/games/hua_rong_dao/" },
        ],
      },
      {
        badge: "Аркады и экшен",
        title: "Управление Digital Crown",
        description:
          "Классические аркады с плавным откликом колёсика часов и тактильной вибрацией.",
        games: [
          { label: "Тетрис", href: "/ru/games/tetris/" },
          { label: "Змейка", href: "/ru/games/snake/" },
          { label: "Арканоид", href: "/ru/games/brick_breaker/" },
          { label: "Space Invaders", href: "/ru/games/space_invaders/" },
        ],
      },
      {
        badge: "Офлайн без сети",
        title: "Настольные и быстрые игры",
        description:
          "Отлично подходят для метро, полёта, очередей и коротких перерывов без интернета.",
        games: [
          { label: "Гомоку", href: "/ru/games/wuziqi/" },
          { label: "Сапёр", href: "/ru/games/minesweeper/" },
          { label: "Реверси", href: "/ru/games/reversi/" },
          { label: "Шарики", href: "/ru/games/bubble_shooter/" },
        ],
      },
    ],
    downloadLabel: "Скачать GameHub бесплатно",
    links: [
      { label: "Смотреть все 39 игр в каталоге GameHub", href: "/ru/games/" },
    ],
  },
  proofItems: [
    {
      title: "100% офлайн без сети",
      description:
        "Играйте в метро, самолёте и очереди без Wi-Fi и без необходимости доставать iPhone.",
    },
    {
      title: "Никакой рекламы",
      description:
        "Короткие игровые сессии на часах не прерываются баннерами и рекламными роликами.",
    },
    {
      title: "Регулярные обновления",
      description:
        "Коллекция постоянно пополняется новыми мини-играми для watchOS.",
    },
    {
      title: "Создано для Apple Watch",
      description:
        "Управление Digital Crown, тактильный отклик, экономичный тёмный экран и синхронизация рекордов.",
    },
    {
      title: "35+ игр (10+ бесплатно)",
      description:
        "Более 10 игр доступны полностью бесплатно, а остальные можно протестировать по 5 бесплатных партий.",
    },
  ],
  galleryTitle:
    "Реальные экраны на часах лучше всего показывают удобство игры",
  galleryLead:
    "Сначала оцените геймплей на экране Apple Watch, а затем посмотрите, как приложение на iPhone дополняет каталог и рейтинги.",
  faqTitle: "Частые вопросы (FAQ)",
  faqLead: "Ответы на главные вопросы перед бесплатной загрузкой из App Store.",
  faqs: [
    {
      question:
        "Какие бесплатные игры можно скачать на Эпл Вотч (Apple Watch)?",
      answer:
        "Скачав приложение GameHub (Games for Watch) в App Store, вы сразу получаете более 10 полностью бесплатных мини-игр без рекламы (включая классические головоломки и аркады), а также по 5 бесплатных пробных партий в каждой из остальных 39 игр коллекции.",
    },
    {
      question: "Можно ли играть на часах офлайн без интернета и телефона?",
      answer:
        "Да. Все мини-игры работают автономно без подключения к интернету — удобно в метро, самолёте, очереди или на коротком перерыве.",
    },
    {
      question:
        "Это приложение действительно создано специально для Apple Watch?",
      answer:
        "Да. В отличие от уменьшенных телефонных игр, здесь интерфейс, контрастность и управление через Digital Crown и касания изначально спроектированы под экран Apple Watch.",
    },
    {
      question: "Какие игры входят в сборник сейчас?",
      answer:
        "Сейчас в коллекции 39 мини-игр: 2048, Тетрис, Судоку, Гомоку (Пять в ряд), Змейка, Сапёр, Сокобан, Реверси, Арканоид (Brick Breaker), Шарики (Bubble Shooter), Space Invaders, Астероиды, Посадка на Луну, Пятнашки, Крестики-нолики, Классический Понг, Золотоискатель, Метание ножей, Поймай крота и другие.",
    },
    {
      question: "Для чего нужна версия приложения на iPhone?",
      answer:
        "На большом экране iPhone удобнее просматривать весь список игр, избранное и мировые таблицы рекордов Game Center. Все игры также работают на iPhone с общей синхронизацией прогресса.",
    },
    {
      question: "Что нового в актуальной версии 1.7.1?",
      answer:
        "В версии 1.7.1 добавлены три новые мини-игры, расширена коллекция в мини-рыбалке и улучшена отзывчивость управления на watchOS.",
    },
    {
      question: "Нужно ли платить, чтобы играть?",
      answer:
        "Загрузка бесплатна, более 10 игр открыты навсегда без оплаты и без рекламы. Для безлимитного доступа ко всем 39+ играм можно выбрать разовую покупку навсегда или годовую подписку.",
    },
  ],
  closingTitle:
    "Ищете удобные игры на Apple Watch (Эпл Вотч)? Попробуйте бесплатно",
  closingLead:
    "35+ классических головоломок и аркад прямо на запястье — офлайн, без рекламы и с поддержкой Digital Crown.",
  closingSupport: [
    "Офлайн без интернета",
    "Без рекламы",
    "10+ игр бесплатно",
    "35+ мини-игр",
  ],
  footer:
    "© 2026 Games for Watch. Apple Watch, watchOS, iPhone и App Store являются товарными знаками Apple Inc.",
};
