import { getCurrentLanguage } from "../i18n/language";

export function formatFxDirection(changeRate: number) {
  const isJa = getCurrentLanguage() === "ja";

  if (changeRate > 0) {
    return isJa
      ? `円は人民元に対して約 ${(changeRate * 100).toFixed(1)}% 上昇`
      : `日元兑人民币升值约 ${(changeRate * 100).toFixed(1)}%`;
  }

  if (changeRate < 0) {
    return isJa
      ? `円は人民元に対して約 ${(Math.abs(changeRate) * 100).toFixed(1)}% 下落`
      : `日元兑人民币贬值约 ${(Math.abs(changeRate) * 100).toFixed(1)}%`;
  }

  return isJa ? "円と人民元はほぼ横ばい" : "日元兑人民币基本持平";
}
