import type { LandingLocale } from "~/data/landing";
import { getArticleIndexPathForLanding } from "~/data/articles";
import { ownGames, ownGamesMeta, type OwnGame } from "~/lib/catalog";

export type GamesLocale = LandingLocale;
export type GameCategory =
  | "arcade"
  | "puzzle"
  | "match"
  | "board"
  | "reflex"
  | "sport"
  | "casual";
export type GameControl = "digital_crown" | "tap" | "swipe" | "tilt";

interface GamesLocaleConfig {
  segment: string;
  langAttr: string;
  ogLocale: string;
  label: string;
  hreflang: string;
  homePath: string;
}

export interface GamesUi {
  brandTagline: string;
  gamesNav: string;
  appsNav: string;
  updatedNav: string;
  freeNav: string;
  blogNav: string;
  downloadNav: string;
  languageLabel: string;
  contactLabel: string;
  storeLabel: string;
  footerNote: string;
  listEyebrow: string;
  listTitle: string;
  listLead: string;
  listMetaTitle: string;
  listMetaDescription: string;
  downloadCta: string;
  badgeNew: string;
  badgeVip: string;
  badgeFeatured: string;
  offlineBadge: string;
  widgetBadge: string;
  leaderboardBadge: string;
  categories: Record<GameCategory, string>;
  controls: Record<GameControl, string>;
  syncedLabel: string;
  homeLabel: string;
  noPreview: string;
  playCta: string;
  playSupport: string;
  moreGames: string;
  detailTitleSuffix: string;
  detailDescriptionFallback: (name: string) => string;
}

export interface LocalizedOwnGame {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  preview: string | null;
  category: GameCategory;
  categoryLabel: string;
  controls: GameControl[];
  controlLabels: string[];
  offline: boolean;
  hasWidget: boolean;
  hasLeaderboard: boolean;
  isNew: boolean;
  isVip: boolean;
  isFeatured: boolean;
}

export interface GamesChrome {
  locale: GamesLocale;
  path: string;
  homePath: string;
  gamesPath: string;
  appsPath: string;
  updatedPath: string;
  freePath: string;
  blogPath: string;
  langAttr: string;
  ogLocale: string;
  languages: Array<{
    title: string;
    url: string;
    locale: GamesLocale;
    active: boolean;
  }>;
  alternatePaths: Array<{ hreflang: string; path: string }>;
  defaultPath: string;
  ui: GamesUi;
}

export interface GamesListPage extends GamesChrome {
  title: string;
  description: string;
  games: LocalizedOwnGame[];
  exportedAt: string;
}

export interface GamesDetailPage extends GamesChrome {
  title: string;
  description: string;
  game: LocalizedOwnGame;
  related: LocalizedOwnGame[];
  ogImage?: string;
}

export const supportedGamesLocales: GamesLocale[] = [
  "en",
  "zh-CN",
  "ja",
  "ko",
  "fr",
  "de",
  "es",
  "pt",
  "ru",
];

const localeConfig: Record<GamesLocale, GamesLocaleConfig> = {
  en: {
    segment: "",
    langAttr: "en",
    ogLocale: "en_US",
    label: "EN",
    hreflang: "en",
    homePath: "/",
  },
  "zh-CN": {
    segment: "zh",
    langAttr: "zh-CN",
    ogLocale: "zh_CN",
    label: "中文",
    hreflang: "zh-CN",
    homePath: "/zh/",
  },
  ja: {
    segment: "ja",
    langAttr: "ja",
    ogLocale: "ja_JP",
    label: "日本語",
    hreflang: "ja",
    homePath: "/ja/",
  },
  ko: {
    segment: "ko",
    langAttr: "ko",
    ogLocale: "ko_KR",
    label: "한국어",
    hreflang: "ko",
    homePath: "/ko/",
  },
  fr: {
    segment: "fr",
    langAttr: "fr",
    ogLocale: "fr_FR",
    label: "Fr",
    hreflang: "fr",
    homePath: "/fr/",
  },
  de: {
    segment: "de",
    langAttr: "de",
    ogLocale: "de_DE",
    label: "DE",
    hreflang: "de",
    homePath: "/de/",
  },
  es: {
    segment: "es",
    langAttr: "es",
    ogLocale: "es_ES",
    label: "ES",
    hreflang: "es",
    homePath: "/es/",
  },
  pt: {
    segment: "pt",
    langAttr: "pt",
    ogLocale: "pt_BR",
    label: "PT",
    hreflang: "pt",
    homePath: "/pt/",
  },
  ru: {
    segment: "ru",
    langAttr: "ru",
    ogLocale: "ru_RU",
    label: "RU",
    hreflang: "ru",
    homePath: "/ru/",
  },
};

export const gamesUiByLocale: Record<GamesLocale, GamesUi> = {
  en: {
    brandTagline: "Apple Watch games",
    gamesNav: "Our Games",
    appsNav: "Watch Apps",
    updatedNav: "Updated",
    freeNav: "Free",
    blogNav: "Blog",
    downloadNav: "Download",
    languageLabel: "Language",
    contactLabel: "Contact",
    storeLabel: "App Store",
    footerNote: "Games for Watch · Discover 60+ Apple Watch games (v1.7.2)",
    listEyebrow: "GameHub 1.7.2 · 60+ Watch Arcade",
    listTitle: "All 60+ playable Watch mini games in GameHub",
    listLead:
      "Browse all {count} wrist-ready mini games included inside GameHub 1.7.2 — playable 100% offline with Digital Crown controls, Watch face widgets, and Game Center leaderboards.",
    listMetaTitle:
      "All 60+ Playable Apple Watch Mini Games in GameHub (v1.7.2) | Games for Watch",
    listMetaDescription:
      "Browse all 60+ playable Apple Watch mini games in GameHub 1.7.2 — Pocket Fishing, Danger Hole, Speed Road, Cat Stack, Pocket Fossils, 2048, Tetris & Sudoku. Offline, Watch widgets & no ads.",
    downloadCta: "Download Free on the App Store",
    badgeNew: "New in 1.7.2",
    badgeVip: "Pro",
    badgeFeatured: "Popular",
    offlineBadge: "100% Offline",
    widgetBadge: "Watch & Home Widget",
    leaderboardBadge: "Game Center Rank",
    categories: {
      arcade: "Arcade",
      puzzle: "Puzzle & Logic",
      match: "Match & Merge",
      board: "Board & Strategy",
      reflex: "Reflex",
      sport: "Sports & Racing",
      casual: "Casual & Collect",
    },
    controls: {
      digital_crown: "Digital Crown",
      tap: "Tap",
      swipe: "Swipe",
      tilt: "Wrist Tilt",
    },
    syncedLabel: "Synced from GameHub v1.7.2",
    homeLabel: "Home",
    noPreview: "No preview",
    playCta: "Play in GameHub on Apple Watch",
    playSupport:
      "Included in GameHub 1.7.2 — Mini Games for Watch. 100% offline, one-tap Watch widgets, and global leaderboards.",
    moreGames: "More GameHub Watch games",
    detailTitleSuffix: "for Apple Watch | Games for Watch",
    detailDescriptionFallback: (name) =>
      `Play ${name} offline on Apple Watch with GameHub 1.7.2 — Digital Crown & tap mini games with Watch widgets and zero ads.`,
  },
  "zh-CN": {
    brandTagline: "Apple Watch 游戏",
    gamesNav: "我们的游戏",
    appsNav: "Watch 游戏目录",
    updatedNav: "最近更新",
    freeNav: "免费",
    blogNav: "博客",
    downloadNav: "下载",
    languageLabel: "语言",
    contactLabel: "联系我",
    storeLabel: "App Store",
    footerNote: "Games for Watch · 60+ 款 Apple Watch 单机小游戏合集 (v1.7.2)",
    listEyebrow: "GameHub 1.7.2 合集",
    listTitle: "全部 60+ 款 Apple Watch 小游戏",
    listLead:
      "共 {count} 款专为 Apple Watch 打造的腕上小游戏。支持表盘与桌面小组件一键秒开、离线畅玩与 Game Center 全球排行榜。",
    listMetaTitle:
      "全部 60+ 款 Apple Watch 小游戏一览（v1.7.2）| 单机游戏大全 Games for Watch",
    listMetaDescription:
      "浏览单机游戏大全（GameHub 1.7.2）内置全部 60+ 款 Apple Watch 小游戏：口袋考古、猫咪叠叠消、口袋钓鱼、吞噬黑洞、极速公路、塔防英雄、2048、俄罗斯方块等，离线无广告。",
    downloadCta: "前往 App Store 免费下载",
    badgeNew: "1.7.2 新游",
    badgeVip: "会员",
    badgeFeatured: "热门",
    offlineBadge: "离线畅玩",
    widgetBadge: "支持表盘/桌面小组件",
    leaderboardBadge: "全球排行榜",
    categories: {
      arcade: "街机动作",
      puzzle: "益智解谜",
      match: "合成消除",
      board: "棋牌博弈",
      reflex: "反应挑战",
      sport: "运动竞速",
      casual: "休闲收集",
    },
    controls: {
      digital_crown: "数码表冠",
      tap: "点击",
      swipe: "滑动",
      tilt: "手腕倾斜",
    },
    syncedLabel: "同步自 GameHub v1.7.2",
    homeLabel: "首页",
    noPreview: "暂无预览",
    playCta: "在 Apple Watch 的 GameHub 中开玩",
    playSupport:
      "收录于单机游戏大全（GameHub 1.7.2）。支持离线畅玩、小组件一键直达与日榜/周榜/总榜。",
    moreGames: "更多同合集 Apple Watch 游戏",
    detailTitleSuffix: "Apple Watch 手表版 | Games for Watch",
    detailDescriptionFallback: (name) =>
      `用 GameHub 1.7.2 在 Apple Watch 上离线畅玩《${name}》——无广告、支持小组件与全球排行榜。`,
  },
  ja: {
    brandTagline: "Apple Watchゲーム",
    gamesNav: "収録ゲーム一覧",
    appsNav: "Watchアプリ",
    updatedNav: "更新",
    freeNav: "無料",
    blogNav: "ブログ",
    downloadNav: "無料入手",
    languageLabel: "言語",
    contactLabel: "お問い合わせ",
    storeLabel: "App Store",
    footerNote: "Games for Watch · Apple Watch対応ミニゲーム60種以上 (v1.7.2)",
    listEyebrow: "GameHub 1.7.2 コレクション",
    listTitle: "GameHub収録のApple Watch対応ゲーム一覧（60種以上）",
    listLead:
      "Apple Watch（アップルウォッチ）で遊べるミニゲーム全{count}本。文字盤ウィジェットから1タップ起動、完全オフライン・広告なし・Game Centerランキング対応。",
    listMetaTitle:
      "Apple Watch対応ゲーム一覧（60種以上・v1.7.2）｜GameHub収録ミニゲーム集",
    listMetaDescription:
      "Apple Watch（アップルウォッチ）で遊べる全60種以上のミニゲーム一覧。ポケット釣り・はらぺこホール・ねこ重ねパズル・化石発掘・2048・テトリス・数独などオフライン＆文字盤ウィジェット対応。",
    downloadCta: "App Storeで無料ダウンロード",
    badgeNew: "新作",
    badgeVip: "VIP",
    badgeFeatured: "人気",
    offlineBadge: "完全オフライン",
    widgetBadge: "文字盤ウィジェット対応",
    leaderboardBadge: "世界ランキング",
    categories: {
      arcade: "アーケード",
      puzzle: "パズル・脳トレ",
      match: "マッチ＆合体",
      board: "ボード・定番",
      reflex: "反射・アクション",
      sport: "スポーツ・レース",
      casual: "カジュアル・収集",
    },
    controls: {
      digital_crown: "Digital Crown",
      tap: "タップ",
      swipe: "スワイプ",
      tilt: "手首の傾き",
    },
    syncedLabel: "GameHub v1.7.2から同期",
    homeLabel: "ホーム",
    noPreview: "プレビューなし",
    playCta: "Apple WatchのGameHubで遊ぶ",
    playSupport:
      "GameHub 1.7.2 — Mini Games for Watchに収録。オフライン・文字盤ウィジェット・ランキング対応。",
    moreGames: "ほかのGameHub収録ゲーム",
    detailTitleSuffix: "Apple Watch版 | Games for Watch",
    detailDescriptionFallback: (name) =>
      `GameHub 1.7.2でApple Watchの「${name}」をオフライン＆広告なしでプレイ。Digital Crown・ウィジェット対応。`,
  },
  ko: {
    brandTagline: "Apple Watch 게임",
    gamesNav: "수록 게임",
    appsNav: "Watch 앱",
    updatedNav: "업데이트",
    freeNav: "무료",
    blogNav: "블로그",
    downloadNav: "다운로드",
    languageLabel: "언어",
    contactLabel: "문의",
    storeLabel: "App Store",
    footerNote: "Games for Watch · 60개 이상의 Apple Watch 미니게임 (v1.7.2)",
    listEyebrow: "GameHub 1.7.2 컬렉션",
    listTitle: "GameHub 수록 Apple Watch 미니게임 60+ 전체 목록",
    listLead:
      "Apple Watch용 미니게임 총 {count}개. 워치 페이스·홈 위젯 원탭 실행, 오프라인 플레이, Game Center 글로벌 랭킹을 지원합니다.",
    listMetaTitle:
      "60개 이상의 Apple Watch 미니게임 전체 목록 (v1.7.2) | Games for Watch",
    listMetaDescription:
      "GameHub 1.7.2로 Apple Watch에서 포켓 낚시, 먹보 블랙홀, 고양이 타일 쌓기, 2048, 테트리스, 스도쿠 등 60개 이상의 미니게임을 오프라인·광고 없이 즐기세요.",
    downloadCta: "App Store에서 무료 다운로드",
    badgeNew: "신규",
    badgeVip: "VIP",
    badgeFeatured: "인기",
    offlineBadge: "100% 오프라인",
    widgetBadge: "위젯 원탭 실행",
    leaderboardBadge: "글로벌 랭킹",
    categories: {
      arcade: "아케이드",
      puzzle: "퍼즐 & 두뇌",
      match: "매치 & 머지",
      board: "보드 & 전략",
      reflex: "순발력",
      sport: "스포츠 & 레이싱",
      casual: "캐주얼 & 수집",
    },
    controls: {
      digital_crown: "디지털 크라운",
      tap: "탭",
      swipe: "스와이프",
      tilt: "기울이기",
    },
    syncedLabel: "GameHub v1.7.2 동기화",
    homeLabel: "홈",
    noPreview: "미리보기 없음",
    playCta: "Apple Watch의 GameHub에서 플레이",
    playSupport:
      "GameHub 1.7.2 — Mini Games for Watch 수록. 오프라인·위젯·글로벌 랭킹 지원.",
    moreGames: "더 많은 GameHub 게임",
    detailTitleSuffix: "Apple Watch용 | Games for Watch",
    detailDescriptionFallback: (name) =>
      `GameHub 1.7.2로 Apple Watch에서 ${name} 플레이 — 오프라인·무광고 손목용 미니게임.`,
  },
  fr: {
    brandTagline: "Jeux Apple Watch",
    gamesNav: "Nos 60+ jeux",
    appsNav: "Apps Watch",
    updatedNav: "Mis à jour",
    freeNav: "Gratuit",
    blogNav: "Blog",
    downloadNav: "Télécharger",
    languageLabel: "Langue",
    contactLabel: "Contact",
    storeLabel: "App Store",
    footerNote: "Games for Watch · 60+ jeux Apple Watch hors ligne (v1.7.2)",
    listEyebrow: "Collection GameHub 1.7.2",
    listTitle: "Les 60+ mini-jeux Apple Watch inclus dans GameHub",
    listLead:
      "Découvrez les {count} mini-jeux conçus pour Apple Watch dans GameHub 1.7.2 : widgets cadran/accueil en un geste, Digital Crown, 100 % hors ligne et classements Game Center.",
    listMetaTitle:
      "Les 60+ Mini-Jeux Apple Watch dans GameHub (v1.7.2) | Games for Watch",
    listMetaDescription:
      "Jouez à plus de 60 mini-jeux sur Apple Watch avec GameHub 1.7.2 : Pêche de poche, Trou gourmand, Route Rapide, 2048, Tetris, Sudoku — hors ligne, widgets et sans pub.",
    downloadCta: "Télécharger gratuitement sur l’App Store",
    badgeNew: "Nouveau",
    badgeVip: "VIP",
    badgeFeatured: "Populaire",
    offlineBadge: "100 % Hors ligne",
    widgetBadge: "Widget 1-Tap",
    leaderboardBadge: "Classements",
    categories: {
      arcade: "Arcade",
      puzzle: "Puzzle & Logique",
      match: "Match & Fusion",
      board: "Plateau & Stratégie",
      reflex: "Réflexes",
      sport: "Sport & Course",
      casual: "Détente & Collection",
    },
    controls: {
      digital_crown: "Digital Crown",
      tap: "Toucher",
      swipe: "Glisser",
      tilt: "Inclinaison",
    },
    syncedLabel: "Synchronisé depuis GameHub v1.7.2",
    homeLabel: "Accueil",
    noPreview: "Pas d’aperçu",
    playCta: "Jouer dans GameHub sur Apple Watch",
    playSupport:
      "Inclus dans GameHub 1.7.2 — Mini Games for Watch. Hors ligne, widgets cadran et classements.",
    moreGames: "Plus de jeux GameHub",
    detailTitleSuffix: "pour Apple Watch | Games for Watch",
    detailDescriptionFallback: (name) =>
      `Jouez à ${name} hors ligne sur Apple Watch avec GameHub 1.7.2 — mini-jeux sans pub au poignet.`,
  },
  de: {
    brandTagline: "Apple-Watch-Spiele",
    gamesNav: "Alle 60+ Spiele",
    appsNav: "Watch Apps",
    updatedNav: "Aktualisiert",
    freeNav: "Kostenlos",
    blogNav: "Blog",
    downloadNav: "Laden",
    languageLabel: "Sprache",
    contactLabel: "Kontakt",
    storeLabel: "App Store",
    footerNote: "Games for Watch · 60+ Apple-Watch-Minispiele entdecken (v1.7.2)",
    listEyebrow: "GameHub 1.7.2 Sammlung",
    listTitle: "Alle 60+ spielbaren Apple-Watch-Minispiele in GameHub",
    listLead:
      "Alle {count} Minispiele für die Apple Watch in GameHub 1.7.2: 100 % offline, ohne Werbung, mit Digital-Crown-Steuerung, Zifferblatt-Widgets und Game-Center-Bestenlisten.",
    listMetaTitle:
      "Alle 60+ Apple-Watch-Minispiele in GameHub (v1.7.2) | Games for Watch",
    listMetaDescription:
      "Entdecke alle 60+ spielbaren Minispiele für die Apple Watch in GameHub 1.7.2 — Taschenangeln, Hungriges Loch, Katzenstapel, Taschenfossilien, 2048, Tetris & Sudoku komplett offline.",
    downloadCta: "Kostenlos im App Store laden",
    badgeNew: "Neu in 1.7.2",
    badgeVip: "VIP",
    badgeFeatured: "Beliebt",
    offlineBadge: "100 % Offline",
    widgetBadge: "Zifferblatt-Widget",
    leaderboardBadge: "Bestenlisten",
    categories: {
      arcade: "Arcade & Action",
      puzzle: "Puzzle & Denksport",
      match: "Match & Merge",
      board: "Brett & Strategie",
      reflex: "Reaktion",
      sport: "Sport & Rennen",
      casual: "Casual & Sammeln",
    },
    controls: {
      digital_crown: "Digital Crown",
      tap: "Tippen",
      swipe: "Wischen",
      tilt: "Neigen",
    },
    syncedLabel: "Aus GameHub v1.7.2 synchronisiert",
    homeLabel: "Startseite",
    noPreview: "Keine Vorschau",
    playCta: "In GameHub auf der Apple Watch spielen",
    playSupport:
      "Enthalten in GameHub 1.7.2 — Mini Games for Watch. Offline spielbar, Widget-Schnellstart & Bestenlisten.",
    moreGames: "Weitere GameHub-Spiele",
    detailTitleSuffix: "für die Apple Watch | Games for Watch",
    detailDescriptionFallback: (name) =>
      `Spiele ${name} auf der Apple Watch mit GameHub 1.7.2 — Offline-Minispiele ohne Werbung direkt am Handgelenk.`,
  },
  es: {
    brandTagline: "Juegos para Apple Watch",
    gamesNav: "60+ Juegos",
    appsNav: "Apps Watch",
    updatedNav: "Actualizados",
    freeNav: "Gratis",
    blogNav: "Blog",
    downloadNav: "Descargar",
    languageLabel: "Idioma",
    contactLabel: "Contacto",
    storeLabel: "App Store",
    footerNote:
      "Games for Watch · 60+ juegos para Apple Watch gratis y sin internet (v1.7.2)",
    listEyebrow: "Colección GameHub 1.7.2 · 60+ Juegos",
    listTitle: "Los 60+ juegos para Apple Watch gratis y sin internet en GameHub",
    listLead:
      "Explora los {count} juegos para Apple Watch incluidos en GameHub 1.7.2: juega sin conexión (sin Wi-Fi ni iPhone), sin anuncios, con Digital Crown, widgets en la esfera y rankings mundiales.",
    listMetaTitle:
      "60+ Juegos para Apple Watch Gratis y Sin Internet (v1.7.2) | GameHub",
    listMetaDescription:
      "Catálogo completo de 60+ juegos Apple Watch gratis para probar y 100 % sin internet en GameHub 1.7.2: Pesca de bolsillo, Agujero voraz, Ruta Veloz, 2048, Tetris, Sudoku y Ajedrez.",
    downloadCta: "Descargar gratis en el App Store",
    badgeNew: "Nuevo 1.7.2",
    badgeVip: "VIP",
    badgeFeatured: "Popular",
    offlineBadge: "Sin internet",
    widgetBadge: "Widget 1 toque",
    leaderboardBadge: "Rankings Game Center",
    categories: {
      arcade: "Arcade",
      puzzle: "Puzles y Lógica",
      match: "Combinar y Fusión",
      board: "Mesa y Estrategia",
      reflex: "Reflejos",
      sport: "Deportes y Carreras",
      casual: "Casual y Colección",
    },
    controls: {
      digital_crown: "Digital Crown",
      tap: "Toque",
      swipe: "Deslizar",
      tilt: "Inclinación",
    },
    syncedLabel: "Sincronizado desde GameHub v1.7.2",
    homeLabel: "Inicio",
    noPreview: "Sin vista previa",
    playCta: "Jugar gratis en GameHub para Apple Watch",
    playSupport:
      "Incluido en GameHub 1.7.2 — Juegos para Apple Watch sin internet, sin anuncios y con widgets.",
    moreGames: "Más juegos para Apple Watch en GameHub",
    detailTitleSuffix: "para Apple Watch (Sin Internet) | Games for Watch",
    detailDescriptionFallback: (name) =>
      `Juega a ${name} en Apple Watch sin internet y sin anuncios con GameHub 1.7.2 — colección de 60+ minijuegos en tu muñeca.`,
  },
  pt: {
    brandTagline: "Jogos para Apple Watch",
    gamesNav: "60+ Jogos",
    appsNav: "Apps Watch",
    updatedNav: "Atualizados",
    freeNav: "Grátis",
    blogNav: "Blog",
    downloadNav: "Baixar",
    languageLabel: "Idioma",
    contactLabel: "Contato",
    storeLabel: "App Store",
    footerNote: "Games for Watch · 60+ jogos offline para Apple Watch (v1.7.2)",
    listEyebrow: "Coleção GameHub 1.7.2",
    listTitle: "Todos os 60+ minijogos para Apple Watch no GameHub",
    listLead:
      "Confira todos os {count} minijogos feitos para Apple Watch no GameHub 1.7.2: 100 % offline, sem anúncios, com Digital Crown, widgets no mostrador e rankings no Game Center.",
    listMetaTitle:
      "Todos os 60+ Jogos para Apple Watch no GameHub (v1.7.2) | Games for Watch",
    listMetaDescription:
      "Jogue mais de 60 minijogos no Apple Watch com o GameHub 1.7.2 — Pesca de Bolso, Buraco Voraz, Estrada Veloz, 2048, Tetris e Sudoku offline, sem anúncios e com widgets.",
    downloadCta: "Baixar grátis na App Store",
    badgeNew: "Novo",
    badgeVip: "VIP",
    badgeFeatured: "Destaque",
    offlineBadge: "100 % Offline",
    widgetBadge: "Widget 1 Toque",
    leaderboardBadge: "Rankings",
    categories: {
      arcade: "Arcade",
      puzzle: "Quebra-Cabeças",
      match: "Combinar e Fusão",
      board: "Tabuleiro e Cartas",
      reflex: "Reflexos",
      sport: "Esporte e Corrida",
      casual: "Casual e Coleção",
    },
    controls: {
      digital_crown: "Digital Crown",
      tap: "Toque",
      swipe: "Deslizar",
      tilt: "Inclinação",
    },
    syncedLabel: "Sincronizado do GameHub v1.7.2",
    homeLabel: "Início",
    noPreview: "Sem prévia",
    playCta: "Jogar no GameHub no Apple Watch",
    playSupport:
      "Incluído no GameHub 1.7.2 — Mini Games for Watch. Offline, widgets e rankings globais.",
    moreGames: "Mais jogos do GameHub",
    detailTitleSuffix: "para Apple Watch | Games for Watch",
    detailDescriptionFallback: (name) =>
      `Jogue ${name} offline no Apple Watch com o GameHub 1.7.2 — 60+ minijogos sem anúncios no pulso.`,
  },
  ru: {
    brandTagline: "Игры для Apple Watch",
    gamesNav: "Все 60+ игр",
    appsNav: "Watch Apps",
    updatedNav: "Обновления",
    freeNav: "Бесплатно",
    blogNav: "Блог",
    downloadNav: "Скачать",
    languageLabel: "Язык",
    contactLabel: "Контакт",
    storeLabel: "App Store",
    footerNote: "Games for Watch · 60+ мини-игр для Apple Watch офлайн (v1.7.2)",
    listEyebrow: "Коллекция GameHub 1.7.2",
    listTitle: "Все 60+ мини-игр для Apple Watch в GameHub",
    listLead:
      "Полный каталог из {count} мини-игр для Apple Watch (Эпл Вотч) в GameHub 1.7.2: офлайн без интернета, без рекламы, с виджетами на циферблате, Digital Crown и рейтингами Game Center.",
    listMetaTitle:
      "Все 60+ игр на Apple Watch (Эпл Вотч) в GameHub 1.7.2 | Games for Watch",
    listMetaDescription:
      "Полный список из 60+ мини-игр для Apple Watch (Эпл Вотч) в GameHub 1.7.2: Карманная рыбалка, Голодная дыра, Скоростное шоссе, 2048, Тетрис, Судоку и Шахматы офлайн без рекламы.",
    downloadCta: "Скачать бесплатно в App Store",
    badgeNew: "Новинка 1.7.2",
    badgeVip: "VIP",
    badgeFeatured: "Хит",
    offlineBadge: "100 % Офлайн",
    widgetBadge: "Виджет на циферблат",
    leaderboardBadge: "Рейтинги Game Center",
    categories: {
      arcade: "Аркады",
      puzzle: "Головоломки",
      match: "Три в ряд и слияние",
      board: "Настольные и стратегия",
      reflex: "На реакцию",
      sport: "Спорт и гонки",
      casual: "Казуальные",
    },
    controls: {
      digital_crown: "Digital Crown",
      tap: "Касание",
      swipe: "Свайп",
      tilt: "Наклон",
    },
    syncedLabel: "Синхронизировано из GameHub v1.7.2",
    homeLabel: "Главная",
    noPreview: "Нет превью",
    playCta: "Играть в GameHub на Apple Watch",
    playSupport:
      "Входит в GameHub 1.7.2 — Mini Games for Watch. Офлайн, виджеты быстрого запуска и таблицы рекордов.",
    moreGames: "Ещё игры GameHub",
    detailTitleSuffix: "для Apple Watch | Games for Watch",
    detailDescriptionFallback: (name) =>
      `Играйте в ${name} офлайн на Apple Watch с GameHub 1.7.2 — более 60 мини-игр на запястье без рекламы.`,
  },
};

export function isGamesLocale(
  locale: LandingLocale | string,
): locale is GamesLocale {
  return supportedGamesLocales.includes(locale as GamesLocale);
}

export function getGamesIndexPath(locale: GamesLocale) {
  const config = localeConfig[locale];
  return config.segment ? `/${config.segment}/games/` : "/games/";
}

export function getGamesPath(locale: GamesLocale, slug: string) {
  const config = localeConfig[locale];
  return config.segment
    ? `/${config.segment}/games/${slug}/`
    : `/games/${slug}/`;
}

export function getGamesIndexPathForLanding(locale: LandingLocale | string) {
  return isGamesLocale(locale) ? getGamesIndexPath(locale) : "/games/";
}

const hasHanChars = (text: string) => /[\u4e00-\u9fff]/.test(text);

type ExtendedOwnGame = OwnGame & {
  category?: GameCategory;
  controls?: GameControl[];
  offline?: boolean;
  hasWidget?: boolean;
  hasLeaderboard?: boolean;
  locales?: Partial<
    Record<GamesLocale, { title: string; description: string }>
  >;
};

export function localizeOwnGame(
  rawGame: OwnGame,
  locale: GamesLocale,
): LocalizedOwnGame {
  const game = rawGame as ExtendedOwnGame;
  const ui = gamesUiByLocale[locale];
  const category: GameCategory = game.category || "arcade";
  const controls: GameControl[] =
    Array.isArray(game.controls) && game.controls.length
      ? game.controls
      : ["tap"];
  const localizedEntry = game.locales?.[locale];

  if (locale === "zh-CN") {
    const title = localizedEntry?.title || game.name;
    const description =
      localizedEntry?.description ||
      game.descriptionZh ||
      (hasHanChars(game.description)
        ? game.description
        : ui.detailDescriptionFallback(title));

    return {
      slug: game.slug,
      title,
      subtitle: `${game.nameEn} · ${ui.categories[category]}`,
      description,
      preview: game.preview,
      category,
      categoryLabel: ui.categories[category],
      controls,
      controlLabels: controls.map((c) => ui.controls[c]),
      offline: game.offline !== false,
      hasWidget: game.hasWidget !== false,
      hasLeaderboard: game.hasLeaderboard !== false,
      isNew: game.isNew,
      isVip: game.isVip,
      isFeatured: game.isFeatured,
    };
  }

  const allowHan = locale === "ja";
  const rawTitle = localizedEntry?.title || game.nameEn;
  const safeTitle =
    !allowHan && hasHanChars(rawTitle) ? game.nameEn : rawTitle;
  const rawDesc = localizedEntry?.description || "";
  const safeDesc =
    rawDesc && (allowHan || !hasHanChars(rawDesc))
      ? rawDesc
      : ui.detailDescriptionFallback(safeTitle);

  const subtitle =
    safeTitle !== game.nameEn
      ? `${game.nameEn} · ${ui.categories[category]}`
      : `${ui.categories[category]} · ${ui.brandTagline}`;

  return {
    slug: game.slug,
    title: safeTitle,
    subtitle,
    description: safeDesc,
    preview: game.preview,
    category,
    categoryLabel: ui.categories[category],
    controls,
    controlLabels: controls.map((c) => ui.controls[c]),
    offline: game.offline !== false,
    hasWidget: game.hasWidget !== false,
    hasLeaderboard: game.hasLeaderboard !== false,
    isNew: game.isNew,
    isVip: game.isVip,
    isFeatured: game.isFeatured,
  };
}

function buildChrome(
  locale: GamesLocale,
  path: string,
  languagePathFor: (item: GamesLocale) => string,
): GamesChrome {
  const config = localeConfig[locale];

  return {
    locale,
    path,
    homePath: config.homePath,
    gamesPath: getGamesIndexPath(locale),
    appsPath: "/apps/",
    updatedPath: "/apps/updated/",
    freePath: "/apps/free/",
    blogPath: getArticleIndexPathForLanding(locale),
    langAttr: config.langAttr,
    ogLocale: config.ogLocale,
    languages: supportedGamesLocales.map((item) => ({
      title: localeConfig[item].label,
      url: languagePathFor(item),
      locale: item,
      active: item === locale,
    })),
    alternatePaths: supportedGamesLocales.map((item) => ({
      hreflang: localeConfig[item].hreflang,
      path: languagePathFor(item),
    })),
    defaultPath: languagePathFor("en"),
    ui: gamesUiByLocale[locale],
  };
}

export function getGamesListPage(locale: GamesLocale): GamesListPage {
  const ui = gamesUiByLocale[locale];
  const games = ownGames.map((game) => localizeOwnGame(game, locale));

  return {
    ...buildChrome(locale, getGamesIndexPath(locale), getGamesIndexPath),
    title: ui.listMetaTitle,
    description: ui.listMetaDescription,
    games,
    exportedAt: ownGamesMeta.exportedAt,
  };
}

export function getGamesDetailPage(
  locale: GamesLocale,
  slug: string,
): GamesDetailPage | null {
  const raw = ownGames.find((game) => game.slug === slug);
  if (!raw) return null;

  const ui = gamesUiByLocale[locale];
  const game = localizeOwnGame(raw, locale);
  const sameCategory = ownGames.filter(
    (item) =>
      item.slug !== slug &&
      ((item as ExtendedOwnGame).category || "arcade") === game.category,
  );
  const otherFeatured = ownGames.filter(
    (item) =>
      item.slug !== slug &&
      ((item as ExtendedOwnGame).category || "arcade") !== game.category,
  );
  const related = [...sameCategory, ...otherFeatured]
    .slice(0, 6)
    .map((item) => localizeOwnGame(item, locale));

  return {
    ...buildChrome(locale, getGamesPath(locale, slug), (item) =>
      getGamesPath(item, slug),
    ),
    title: `${game.title} ${ui.detailTitleSuffix}`,
    description:
      game.description || ui.detailDescriptionFallback(game.title),
    game,
    related,
    ogImage: game.preview || undefined,
  };
}

export function getLocalizedGamesIndexStaticPaths() {
  return supportedGamesLocales
    .filter((locale) => locale !== "en")
    .map((locale) => ({
      params: { locale: localeConfig[locale].segment },
      props: { page: getGamesListPage(locale) },
    }));
}

export function getLocalizedGamesDetailStaticPaths() {
  return supportedGamesLocales
    .filter((locale) => locale !== "en")
    .flatMap((locale) =>
      ownGames.map((game) => ({
        params: {
          locale: localeConfig[locale].segment,
          slug: game.slug,
        },
        props: { page: getGamesDetailPage(locale, game.slug)! },
      })),
    );
}
