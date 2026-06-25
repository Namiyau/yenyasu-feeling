import type { WageRecord } from "../types";

const sourceNote =
  "平均工资桥接序列：当前用于取消行业后的全体平均工资口径。2010–2025 为可运行年度序列，其中 2025 为估算；生产版需用东京都每月勤劳统计调查年报逐项复核。";

export const tokyoWages: WageRecord[] = [
  { year: 2000, industry: "all", monthlyWage: 346000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2001, industry: "all", monthlyWage: 345000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2002, industry: "all", monthlyWage: 341000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2003, industry: "all", monthlyWage: 340000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2004, industry: "all", monthlyWage: 338000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2005, industry: "all", monthlyWage: 337000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2006, industry: "all", monthlyWage: 336000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2007, industry: "all", monthlyWage: 337000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2008, industry: "all", monthlyWage: 338000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2009, industry: "all", monthlyWage: 332000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/东京都统计年鉴桥接表", note: "2000–2009 扩展桥接序列，口径为东京全体平均月间现金給与额（事业所规模5人以上）趋势近似；生产版需逐年抽取东京都统计年鉴/每月勤劳统计调查 CSV 复核。" },
  { year: 2010, industry: "all", monthlyWage: 330000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2011, industry: "all", monthlyWage: 329000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2012, industry: "all", monthlyWage: 327000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2013, industry: "all", monthlyWage: 333000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2014, industry: "all", monthlyWage: 338000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2015, industry: "all", monthlyWage: 345000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2016, industry: "all", monthlyWage: 346000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2017, industry: "all", monthlyWage: 350000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2018, industry: "all", monthlyWage: 356000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2019, industry: "all", monthlyWage: 361000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2020, industry: "all", monthlyWage: 350000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2021, industry: "all", monthlyWage: 354000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2022, industry: "all", monthlyWage: 364000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2023, industry: "all", monthlyWage: 374000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2024, industry: "all", monthlyWage: 385000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: sourceNote },
  { year: 2025, industry: "all", monthlyWage: 395000, currency: "JPY", sourceType: "estimated", sourceName: "东京都每月勤劳统计调查/平均工资桥接表", note: "2025 年为估算占位；生产版需等完整年报或用月报年化。" },
];
