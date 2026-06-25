import { getCurrentLanguage } from "../i18n/language";

export function formatJpy(value: number): string {
  const unit = getCurrentLanguage() === "ja" ? "円" : "日元";
  return `${Math.round(value).toLocaleString("ja-JP")} ${unit}`;
}

export function formatCny(value: number): string {
  const unit = getCurrentLanguage() === "ja" ? "人民元" : "元";
  return `${Math.round(value).toLocaleString("zh-CN")} ${unit}`;
}

export function formatPercent(value: number): string {
  const percent = value * 100;
  const sign = percent > 0 ? "+" : "";
  return `${sign}${percent.toFixed(1)}%`;
}

export function formatYearRange(startYear: number, endYear: number): string {
  return `${startYear} → ${endYear}`;
}
