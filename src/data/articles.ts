import type { CollectionEntry } from "astro:content";
import { getCollection } from "astro:content";
import type { LandingLocale } from "~/data/landing";

export type ArticleLocale = "en" | "zh-CN" | "ja" | "de";
export type ArticleEntry = CollectionEntry<"articles">;

interface ArticleLocaleConfig {
  segment: string;
  langAttr: string;
  ogLocale: string;
  label: string;
  hreflang: string;
  homePath: string;
}

export interface ArticleUi {
  eyebrow: string;
  title: string;
  description: string;
  homeLabel: string;
  gamesLabel: string;
  blogLabel: string;
  languageLabel: string;
  storeLabel: string;
  emptyTitle: string;
  emptyDescription: string;
  readArticleLabel: string;
  backToBlogLabel: string;
  updatedLabel: string;
  ctaEyebrow: string;
  ctaTitle: string;
  ctaLead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  footerNote: string;
}

export interface ArticleListPage {
  locale: ArticleLocale;
  path: string;
  homePath: string;
  langAttr: string;
  ogLocale: string;
  title: string;
  description: string;
  languages: Array<{
    title: string;
    url: string;
    locale: ArticleLocale;
    active: boolean;
  }>;
  alternatePaths: Array<{ hreflang: string; path: string }>;
  defaultPath: string;
  articles: ArticleEntry[];
  ui: ArticleUi;
}

export interface ArticleDetailPage {
  entry: ArticleEntry;
  locale: ArticleLocale;
  path: string;
  homePath: string;
  blogPath: string;
  langAttr: string;
  ogLocale: string;
  languages: Array<{
    title: string;
    url: string;
    locale: ArticleLocale;
    active: boolean;
  }>;
  alternatePaths: Array<{ hreflang: string; path: string }>;
  defaultPath: string;
  relatedArticles: ArticleEntry[];
  ui: ArticleUi;
}

export const supportedArticleLocales: ArticleLocale[] = [
  "en",
  "zh-CN",
  "ja",
  "de",
];

const localeConfig: Record<ArticleLocale, ArticleLocaleConfig> = {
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
  de: {
    segment: "de",
    langAttr: "de",
    ogLocale: "de_DE",
    label: "DE",
    hreflang: "de",
    homePath: "/de/",
  },
};

export const articleUiByLocale: Record<ArticleLocale, ArticleUi> = {
  en: {
    eyebrow: "Watch Gaming Guides & Insights",
    title: "Guides & notes on Apple Watch mini games",
    description:
      "Practical guides on watchOS mini games, Watch face widgets, Digital Crown controls, offline travel play, and the 60+ games inside GameHub 1.7.2.",
    homeLabel: "Home",
    gamesLabel: "60+ Games",
    blogLabel: "Blog",
    languageLabel: "Language",
    storeLabel: "App Store",
    emptyTitle: "Articles are coming soon",
    emptyDescription:
      "This language is ready for publishing. Add a Markdown file under src/content/articles/en to make it appear here.",
    readArticleLabel: "Read article",
    backToBlogLabel: "Back to blog",
    updatedLabel: "Updated",
    ctaEyebrow: "GameHub 1.7.2 · 60+ Watch Arcade",
    ctaTitle: "Play 60+ offline Apple Watch mini games in one ad-free app",
    ctaLead:
      "Pin your favorite mini games to your Watch face with 1-tap widgets, steer with the Digital Crown, and climb Daily, Weekly & All-Time Game Center leaderboards.",
    ctaPrimary: "Download Free on the App Store",
    ctaSecondary: "Browse All 61 Games",
    footerNote:
      "Games for Watch is the website brand. In the App Store, the app appears as GameHub - Watch Games (v1.7.2).",
  },
  "zh-CN": {
    eyebrow: "Apple Watch 游戏专栏",
    title: "Apple Watch 小游戏攻略、测评与体验笔记",
    description:
      "深入解读 watchOS 小游戏玩法、表盘小组件一键启动、数码表冠微操、无网离线体验以及 GameHub 1.7.2 内置 60+ 款精品游戏。",
    homeLabel: "首页",
    gamesLabel: "60+ 游戏",
    blogLabel: "博客",
    languageLabel: "语言",
    storeLabel: "App Store",
    emptyTitle: "文章即将发布",
    emptyDescription:
      "这个语言入口已经准备好。把 Markdown 文件放到 src/content/articles/zh 就会显示在这里。",
    readArticleLabel: "阅读文章",
    backToBlogLabel: "返回博客",
    updatedLabel: "更新于",
    ctaEyebrow: "单机游戏大全 · GameHub 1.7.2",
    ctaTitle: "一次安装畅玩 60+ 款无广告离线 Apple Watch 小游戏",
    ctaLead:
      "支持表盘与智能叠放小组件一键秒开、数码表冠丝滑微操、100% 离线单机畅玩与 Game Center 日榜/周榜/总榜竞技。",
    ctaPrimary: "去 App Store 免费下载",
    ctaSecondary: "浏览全部 61 款游戏",
    footerNote:
      "Games for Watch 是网站品牌；在 App Store 中，应用名称为单机游戏大全 / GameHub - Watch Games (v1.7.2)。",
  },
  ja: {
    eyebrow: "Apple Watch ゲーム特集・ガイド",
    title: "Apple Watchミニゲーム攻略＆おすすめ特集",
    description:
      "watchOS向けミニゲーム60種以上の遊び方、文字盤ウィジェット起動、Digital Crown操作、完全オフライン活用術を詳しく解説します。",
    homeLabel: "ホーム",
    gamesLabel: "収録60+一覧",
    blogLabel: "ブログ",
    languageLabel: "言語",
    storeLabel: "App Store",
    emptyTitle: "記事はまもなく公開されます",
    emptyDescription:
      "この言語の入口は準備済みです。src/content/articles/ja に Markdown を追加すると表示されます。",
    readArticleLabel: "記事を読む",
    backToBlogLabel: "ブログへ戻る",
    updatedLabel: "更新日",
    ctaEyebrow: "GameHub 1.7.2 · 収録60種以上",
    ctaTitle: "60種以上のオフライン・広告なしApple Watchミニゲームを1本で",
    ctaLead:
      "文字盤ウィジェットから1タップ即起動、Digital Crown操作、日次・週次・総合のGame Center世界ランキングに対応。10本以上ずっと無料で遊べます。",
    ctaPrimary: "App Storeで無料ダウンロード",
    ctaSecondary: "全61タイトル一覧を見る",
    footerNote:
      "Games for Watch はWebサイト上のブランド名で、App Storeでは GameHub: Watch Games (v1.7.2) と表示されます。",
  },
  de: {
    eyebrow: "Apple-Watch-Spiele Guides",
    title: "Guides & Vergleiche zu Apple-Watch-Minispielen",
    description:
      "Praxisnahe Artikel über watchOS-Minispiele, Zifferblatt-Widgets, Digital-Crown-Steuerung, Offline-Spiele und die 60+ Titel in GameHub 1.7.2.",
    homeLabel: "Startseite",
    gamesLabel: "Alle 60+ Spiele",
    blogLabel: "Blog",
    languageLabel: "Sprache",
    storeLabel: "App Store",
    emptyTitle: "Artikel erscheinen bald",
    emptyDescription:
      "Dieser Sprachbereich ist vorbereitet. Lege Markdown-Dateien unter src/content/articles/de ab, damit sie hier erscheinen.",
    readArticleLabel: "Artikel lesen",
    backToBlogLabel: "Zurück zum Blog",
    updatedLabel: "Aktualisiert",
    ctaEyebrow: "GameHub 1.7.2 · 60+ Minispiele",
    ctaTitle: "Über 60 werbefreie Offline-Minispiele direkt auf deiner Apple Watch",
    ctaLead:
      "Starte dein Lieblingsspiel per Zifferblatt-Widget mit einem Tippen, steuere präzise über die Digital Crown und klettere in den Game-Center-Bestenlisten.",
    ctaPrimary: "Kostenlos im App Store laden",
    ctaSecondary: "Alle 61 Spiele ansehen",
    footerNote:
      "Games for Watch ist die Website-Marke. Im App Store erscheint die App als GameHub: Watch Games (v1.7.2).",
  },
};

export function isArticleLocale(
  locale: LandingLocale | string,
): locale is ArticleLocale {
  return supportedArticleLocales.includes(locale as ArticleLocale);
}

export function getArticleIndexPath(locale: ArticleLocale) {
  const config = localeConfig[locale];
  return config.segment ? `/${config.segment}/articles/` : "/articles/";
}

export function getArticlePath(locale: ArticleLocale, slug: string) {
  const config = localeConfig[locale];
  return config.segment
    ? `/${config.segment}/articles/${slug}/`
    : `/articles/${slug}/`;
}

export function getArticleIndexPathForLanding(locale: LandingLocale | string) {
  return isArticleLocale(locale) ? getArticleIndexPath(locale) : "/articles/";
}

function sortArticles(items: ArticleEntry[]) {
  return [...items].sort(
    (a, b) => b.data.publishDate.getTime() - a.data.publishDate.getTime(),
  );
}

export function getPublishAsOfDate(): string {
  const envVal = process.env.PUBLISH_AS_OF_DATE?.trim();
  if (envVal && /^\d{4}-\d{2}-\d{2}$/.test(envVal)) {
    return envVal;
  }
  return new Date().toISOString().slice(0, 10);
}

export function isArticlePublishedAsOf(
  data: { draft?: boolean; publishDate: Date },
  asOfDate: string = getPublishAsOfDate(),
): boolean {
  if (data.draft === true) return false;
  const articleDate = data.publishDate.toISOString().slice(0, 10);
  return articleDate <= asOfDate;
}

export async function getPublishedArticles() {
  const asOfDate = getPublishAsOfDate();
  return getCollection("articles", ({ data }) =>
    isArticlePublishedAsOf(data, asOfDate),
  );
}

export async function getArticleListPage(
  locale: ArticleLocale,
): Promise<ArticleListPage> {
  const config = localeConfig[locale];
  const ui = articleUiByLocale[locale];
  const articles = sortArticles(
    (await getPublishedArticles()).filter(
      (item) => item.data.locale === locale,
    ),
  );

  return {
    locale,
    path: getArticleIndexPath(locale),
    homePath: config.homePath,
    langAttr: config.langAttr,
    ogLocale: config.ogLocale,
    title: `${ui.title} | Games for Watch`,
    description: ui.description,
    languages: supportedArticleLocales.map((item) => ({
      title: localeConfig[item].label,
      url: getArticleIndexPath(item),
      locale: item,
      active: item === locale,
    })),
    alternatePaths: supportedArticleLocales.map((item) => ({
      hreflang: localeConfig[item].hreflang,
      path: getArticleIndexPath(item),
    })),
    defaultPath: getArticleIndexPath("en"),
    articles,
    ui,
  };
}

export async function getArticleDetailPage(
  entry: ArticleEntry,
): Promise<ArticleDetailPage> {
  const locale = entry.data.locale;
  const config = localeConfig[locale];
  const allArticles = await getPublishedArticles();
  const translations = allArticles.filter(
    (item) => item.data.translationKey === entry.data.translationKey,
  );
  const relatedArticles = sortArticles(
    allArticles.filter(
      (item) =>
        item.data.locale === locale &&
        item.id !== entry.id &&
        item.data.translationKey !== entry.data.translationKey,
    ),
  ).slice(0, 3);

  return {
    entry,
    locale,
    path: getArticlePath(locale, entry.data.articleSlug),
    homePath: config.homePath,
    blogPath: getArticleIndexPath(locale),
    langAttr: config.langAttr,
    ogLocale: config.ogLocale,
    languages: translations.map((item) => ({
      title: localeConfig[item.data.locale].label,
      url: getArticlePath(item.data.locale, item.data.articleSlug),
      locale: item.data.locale,
      active: item.data.locale === locale,
    })),
    alternatePaths: translations.map((item) => ({
      hreflang: localeConfig[item.data.locale].hreflang,
      path: getArticlePath(item.data.locale, item.data.articleSlug),
    })),
    defaultPath: translations.find((item) => item.data.locale === "en")?.data
      .articleSlug
      ? getArticlePath(
          "en",
          translations.find((item) => item.data.locale === "en")!.data
            .articleSlug,
        )
      : getArticlePath(locale, entry.data.articleSlug),
    relatedArticles,
    ui: articleUiByLocale[locale],
  };
}

export async function getEnglishArticleIndexStaticPaths() {
  return [{ params: {}, props: { page: await getArticleListPage("en") } }];
}

export async function getLocalizedArticleIndexStaticPaths() {
  return Promise.all(
    supportedArticleLocales
      .filter((locale) => locale !== "en")
      .map(async (locale) => ({
        params: { locale: localeConfig[locale].segment },
        props: { page: await getArticleListPage(locale) },
      })),
  );
}

export async function getEnglishArticleStaticPaths() {
  const articles = await getPublishedArticles();
  return Promise.all(
    articles
      .filter((entry) => entry.data.locale === "en")
      .map(async (entry) => ({
        params: { slug: entry.data.articleSlug },
        props: { page: await getArticleDetailPage(entry) },
      })),
  );
}

export async function getLocalizedArticleStaticPaths() {
  const articles = await getPublishedArticles();
  return Promise.all(
    articles
      .filter((entry) => entry.data.locale !== "en")
      .map(async (entry) => ({
        params: {
          locale: localeConfig[entry.data.locale].segment,
          slug: entry.data.articleSlug,
        },
        props: { page: await getArticleDetailPage(entry) },
      })),
  );
}
