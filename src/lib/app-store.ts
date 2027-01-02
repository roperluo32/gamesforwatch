export const APP_STORE_BASE_URL = "https://geo.itunes.apple.com/app";
export const GAMEHUB_TRACK_ID = "6752821820";

/**
 * Apple Developer Provider Token (`pt`) for App Store Connect Campaign Links.
 * Apple App Analytics requires BOTH a valid `pt` and `ct` (`+ mt=8`) to record
 * campaign attribution. Set `PUBLIC_APP_STORE_PT` in repository/build env vars
 * (or fill `DEFAULT_PROVIDER_TOKEN` below) once confirmed in App Store Connect.
 */
const DEFAULT_PROVIDER_TOKEN = "";
export const GAMEHUB_PROVIDER_TOKEN =
  (import.meta.env?.PUBLIC_APP_STORE_PT as string | undefined)?.trim() ||
  DEFAULT_PROVIDER_TOKEN;

export interface AppStoreUrlOptions {
  campaign?: string;
  providerToken?: string;
}

export interface GameHubCampaignOptions {
  locale?: string;
  surface?: string;
  placement?: string;
  providerToken?: string;
}

export function sanitizeCampaignToken(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, "-")
    .replace(/-{2,}/g, "-")
    .replace(/^[-_]+|[-_]+$/g, "")
    .slice(0, 40);
}

export function buildGameHubCampaign({
  locale = "en",
  surface = "site",
  placement,
}: Omit<GameHubCampaignOptions, "providerToken"> = {}): string {
  const normalizedLocale = locale.toLowerCase().replace("zh-cn", "zh");
  const parts = ["web", normalizedLocale, surface, placement].filter(Boolean);
  return sanitizeCampaignToken(parts.join("_"));
}

export function getAppStoreUrl(
  trackId: string | number = GAMEHUB_TRACK_ID,
  options?: AppStoreUrlOptions,
): string {
  const id = String(trackId);
  const baseUrl = `${APP_STORE_BASE_URL}/id${id}`;
  const isGameHub = id === GAMEHUB_TRACK_ID;
  const pt = (
    options?.providerToken ?? (isGameHub ? GAMEHUB_PROVIDER_TOKEN : "")
  ).trim();

  // Never emit fake `pt` or orphaned `ct` parameters without a valid Provider Token.
  if (!pt) {
    return baseUrl;
  }

  const params = new URLSearchParams();
  params.set("pt", pt);
  if (options?.campaign) {
    const ct = sanitizeCampaignToken(options.campaign);
    if (ct) {
      params.set("ct", ct);
    }
  }
  params.set("mt", "8");
  return `${baseUrl}?${params.toString()}`;
}

export function getGameHubAppStoreUrl(
  options: GameHubCampaignOptions = {},
): string {
  return getAppStoreUrl(GAMEHUB_TRACK_ID, {
    campaign: buildGameHubCampaign(options),
    providerToken: options.providerToken,
  });
}

export function getSmartAppBannerContent(appArgumentUrl?: string): string {
  if (appArgumentUrl) {
    return `app-id=${GAMEHUB_TRACK_ID}, app-argument=${appArgumentUrl}`;
  }
  return `app-id=${GAMEHUB_TRACK_ID}`;
}
