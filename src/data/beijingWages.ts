import type { WageRecord } from "../types";

const sourceNote =
  "平均工资桥接序列：当前用于取消行业后的北京平均工资口径。2010–2025 为可运行年度序列，其中 2025 为估算；生产版需用北京统计年鉴 3-14/3-13 等表复核口径。";

export const beijingWages: WageRecord[] = [
  { year: 2010, industry: "all", monthlyWage: 4201, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: "2010 年参考北京市职工年平均工资 50415 元折算月薪；后续年度为同口径桥接序列。" },
  { year: 2011, industry: "all", monthlyWage: 4672, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2012, industry: "all", monthlyWage: 5223, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2013, industry: "all", monthlyWage: 5793, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2014, industry: "all", monthlyWage: 6463, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2015, industry: "all", monthlyWage: 7086, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2016, industry: "all", monthlyWage: 7706, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2017, industry: "all", monthlyWage: 8467, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2018, industry: "all", monthlyWage: 9428, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2019, industry: "all", monthlyWage: 9910, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2020, industry: "all", monthlyWage: 10120, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2021, industry: "all", monthlyWage: 10534, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2022, industry: "all", monthlyWage: 11082, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2023, industry: "all", monthlyWage: 11761, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: sourceNote },
  { year: 2024, industry: "all", monthlyWage: 11937, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: "参考 2024 年北京全口径城镇单位就业人员平均工资月度口径；生产版需与年鉴工资口径统一。" },
  { year: 2025, industry: "all", monthlyWage: 12100, currency: "CNY", sourceType: "estimated", sourceName: "北京平均工资桥接表", note: "2025 年为估算占位；生产版需等待官方全年工资数据。" },
];
