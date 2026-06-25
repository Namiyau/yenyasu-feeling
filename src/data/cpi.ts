import type { CpiRecord } from "../types";

const tokyoNote =
  "东京 CPI 桥接序列，2020=100。用于前端趋势展示；生产版需用 e-Stat/总务省统计局东京都区部 CPI 年平均表复核。";
const beijingNote =
  "北京 CPI 桥接序列，2020=100。用于前端趋势展示；生产版需用北京统计年鉴 4-1/4-2 居民消费价格指数复核。";

export const cpiRecords: CpiRecord[] = [
  { year: 2010, region: "tokyo", cpi: 96.2, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2011, region: "tokyo", cpi: 96.0, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2012, region: "tokyo", cpi: 95.7, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2013, region: "tokyo", cpi: 96.1, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2014, region: "tokyo", cpi: 98.8, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2015, region: "tokyo", cpi: 99.5, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2016, region: "tokyo", cpi: 99.4, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2017, region: "tokyo", cpi: 99.9, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2018, region: "tokyo", cpi: 100.8, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2019, region: "tokyo", cpi: 101.5, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2020, region: "tokyo", cpi: 100.0, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2021, region: "tokyo", cpi: 99.8, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2022, region: "tokyo", cpi: 102.3, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2023, region: "tokyo", cpi: 105.5, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2024, region: "tokyo", cpi: 108.5, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: tokyoNote },
  { year: 2025, region: "tokyo", cpi: 112.0, sourceType: "estimated", sourceName: "东京 CPI 桥接表", note: "2025 年为估算占位；生产版需等待全年 CPI 或用月度年化。" },

  { year: 2010, region: "beijing", cpi: 77.9, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2011, region: "beijing", cpi: 82.2, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2012, region: "beijing", cpi: 84.9, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2013, region: "beijing", cpi: 87.7, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2014, region: "beijing", cpi: 89.1, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2015, region: "beijing", cpi: 90.8, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2016, region: "beijing", cpi: 92.0, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2017, region: "beijing", cpi: 93.8, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2018, region: "beijing", cpi: 96.1, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2019, region: "beijing", cpi: 98.3, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2020, region: "beijing", cpi: 100.0, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2021, region: "beijing", cpi: 101.1, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2022, region: "beijing", cpi: 102.9, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2023, region: "beijing", cpi: 103.3, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2024, region: "beijing", cpi: 103.4, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: beijingNote },
  { year: 2025, region: "beijing", cpi: 103.4, sourceType: "estimated", sourceName: "北京 CPI 桥接表", note: "2025 年为估算占位；生产版需等待全年 CPI 或用月度年化。" },
];
