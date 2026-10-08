import { Capacitor } from "@capacitor/core";

export const AUTH_REFRESH_EVENT = "english-club:auth-refresh";

const LIVE_ORIGIN = "https://englishclubwebsite.com";

export function getPublicAppOrigin() {
  return Capacitor.isNativePlatform() ? LIVE_ORIGIN : window.location.origin;
}

export function getAuthReturnUrl(path: "/login" | "/reset-password") {
  return `${getPublicAppOrigin()}${path}`;
}

export function requestAuthRefresh() {
  window.dispatchEvent(new Event(AUTH_REFRESH_EVENT));
}

export function sanitizeAppPath(rawUrl: string) {
  try {
    const openedUrl = new URL(rawUrl);
    const allowedHosts = new Set([
      "englishclubwebsite.com",
      "www.englishclubwebsite.com",
      "the-english-club.lovable.app",
      "f5e26bd0-bb06-4389-b12a-029b2738b94e.lovableproject.com",
    ]);

    const isAppScheme = openedUrl.protocol === "app.lovable.f5e26bd0bb064389b12a029b2738b94e:";
    if (!isAppScheme && !allowedHosts.has(openedUrl.hostname)) return null;

    const schemePath = isAppScheme && openedUrl.hostname
      ? `/${openedUrl.hostname}${openedUrl.pathname}`
      : openedUrl.pathname;
    const path = schemePath.startsWith("/") ? schemePath : `/${schemePath}`;
    return `${path}${openedUrl.search}${openedUrl.hash}`;
  } catch {
    return null;
  }
}