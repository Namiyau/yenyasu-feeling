# 数据状态说明

本项目当前已取消行业选择，统一使用平均工资口径。

## 已接入

- `src/data/fxRates.ts`：2010–2025 年 JPY→CNY 年度序列，sourceType 为 `actual`，但生产版建议继续用官方源复核。
- `src/data/taxProfiles.ts`：2010–2025 年东京 / 北京税费估算桥接表，sourceType 为 `estimated`。
- `src/data/tokyoWages.ts`：2010–2025 年东京平均工资桥接序列，sourceType 为 `estimated`。
- `src/data/beijingWages.ts`：2010–2025 年北京平均工资桥接序列，sourceType 为 `estimated`。
- `src/data/cpi.ts`：2010–2025 年东京 / 北京 CPI 桥接序列，sourceType 为 `estimated`。

## 不能误解为最终真实统计值的部分

工资、CPI、税费历史参数仍然包含估算桥接项。它们用于让产品在 2010–2025 区间完整运行，并展示趋势口径；后续应逐项替换为官方表抽取值。

## 后续替换优先级

1. 用东京都每月勤劳统计调查年报替换 `tokyoWages.ts`。
2. 用北京统计年鉴平均工资相关表替换 `beijingWages.ts`。
3. 用 e-Stat / 总务省 CPI 年平均表替换东京 CPI。
4. 用北京统计年鉴价格指数表替换北京 CPI。
5. 用年度税费官方参数细化 `taxProfiles.ts`。
