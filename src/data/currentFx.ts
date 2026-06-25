import type { CurrentFxRateRecord } from "../types";

export const currentJpyCnyRate: CurrentFxRateRecord = {
  pair: "JPY_CNY",
  // 中国银行外汇牌价以 100 日元兑人民币报价；这里换算成 1 日元兑人民币。
  jpyToCny: 0.041954,
  cnyToJpy: 1 / 0.041954,
  quoteUnit: "1 JPY",
  quotedAt: "2026-06-25",
  sourceType: "actual",
  sourceName: "中国银行外汇牌价",
  sourceUrl: "https://www.bankofchina.com/sourcedb/whpj/enindex_1619.html",
  note: "静态快照：100 日元约 4.1954 元人民币。实际交易以银行柜台或网银成交价为准。",
};
