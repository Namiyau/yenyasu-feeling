export type Language = "zh" | "ja";

export const LANGUAGE_STORAGE_KEY = "yenyasu-language";

export function getCurrentLanguage(): Language {
  if (typeof window === "undefined") return "zh";
  return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === "ja" ? "ja" : "zh";
}
