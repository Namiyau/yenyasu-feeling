import type { BeijingCompareResult, TokyoResult, UserScenario } from "../types";
import { tokyoWages } from "../data/tokyoWages";
import { calculateTokyoResult } from "./calc";
import { estimateNetSalary } from "./tax";

function toIndex(rate: number) {
  return Number(((1 + rate) * 100).toFixed(1));
}

function makeYearRange(startYear: number, endYear: number) {
  const years: number[] = [];
  for (let year = startYear; year <= endYear; year += 1) {
    years.push(year);
  }
  return years;
}

function findTokyoAverageWage(year: number) {
  const record = tokyoWages.find((item) => item.year === year && item.industry === "all");

  if (!record) {
    throw new Error(`缺少东京平均工资数据：${year}`);
  }

  return record.monthlyWage;
}

export function buildTokyoGrowthChartData(result: TokyoResult) {
  return [
    { name: "日元到手", value: result.nominalGrowthRate },
    { name: "折人民币", value: result.fxAdjustedGrowthRate },
    { name: "东京到手购买力", value: result.tokyoRealGrowthRate },
    {
      name: "人民币+北京物价",
      value: result.beijingPurchasingPowerGrowthRate,
    },
  ];
}

export function buildTokyoYearlyIndexData(
  scenario: UserScenario,
  result: TokyoResult
) {
  const years = makeYearRange(scenario.startYear, scenario.endYear);
  const startNetJpy = result.startSalaryJpy.monthly;
  const startNetCny = result.startSalaryCnyByStartFx.monthly;

  return years.map((year) => {
    const yearResult = calculateTokyoResult({
      ...scenario,
      industry: "all",
      startSalaryCurrency: "JPY",
      endYear: year,
    });

    return {
      year: String(year),
      netJpy: Number(
        ((yearResult.nominalEndSalaryJpy.monthly / startNetJpy) * 100).toFixed(1)
      ),
      netCny: Number(
        ((yearResult.endSalaryCnyByEndFx.monthly / startNetCny) * 100).toFixed(1)
      ),
      tokyoReal: Number(
        ((yearResult.tokyoRealEndSalaryJpy.monthly / startNetJpy) * 100).toFixed(1)
      ),
      beijingPurchasingPower: Number(
        ((yearResult.beijingPurchasingPowerEndCny.monthly / startNetCny) * 100).toFixed(1)
      ),
    };
  });
}

export function buildTokyoFactorIndexData(scenario: UserScenario) {
  const years = makeYearRange(scenario.startYear, scenario.endYear);
  const startAverageGross = findTokyoAverageWage(scenario.startYear);
  const startAverageNet = estimateNetSalary(
    startAverageGross,
    scenario.startYear,
    "tokyo"
  ).net.monthly;

  return years.map((year) => {
    const averageGross = findTokyoAverageWage(year);
    const averageNet = estimateNetSalary(averageGross, year, "tokyo").net.monthly;
    const yearResult = calculateTokyoResult({
      ...scenario,
      industry: "all",
      startSalaryCurrency: "JPY",
      endYear: year,
    });

    return {
      year: String(year),
      grossWage: Number(((averageGross / startAverageGross) * 100).toFixed(1)),
      netWage: Number(((averageNet / startAverageNet) * 100).toFixed(1)),
      fx: Number((yearResult.fxMultiplier * 100).toFixed(1)),
      tokyoPricePower: Number(((1 / yearResult.tokyoCpiMultiplier) * 100).toFixed(1)),
      beijingPricePower: Number(((1 / yearResult.beijingCpiMultiplier) * 100).toFixed(1)),
    };
  });
}

export function buildBeijingGrowthChartData(result: BeijingCompareResult) {
  return [
    { name: "人民币到手", value: result.beijingNominalGrowthRate },
    { name: "折日元", value: result.beijingAsJpyGrowthRate },
    { name: "北京到手购买力", value: result.beijingRealGrowthRate },
    { name: "日元+东京物价", value: result.beijingTokyoRealGrowthRate },
  ];
}

export function buildNominalCompareIndexData(
  scenario: UserScenario,
  tokyoResult: TokyoResult,
  beijingResult: BeijingCompareResult
) {
  return [
    {
      year: String(scenario.startYear),
      tokyo: 100,
      beijing: 100,
    },
    {
      year: String(scenario.endYear),
      tokyo: toIndex(tokyoResult.nominalGrowthRate),
      beijing: toIndex(beijingResult.beijingNominalGrowthRate),
    },
  ];
}

export function buildRealCompareIndexData(
  scenario: UserScenario,
  tokyoResult: TokyoResult,
  beijingResult: BeijingCompareResult
) {
  return [
    {
      year: String(scenario.startYear),
      tokyo: 100,
      beijing: 100,
    },
    {
      year: String(scenario.endYear),
      tokyo: toIndex(tokyoResult.tokyoRealGrowthRate),
      beijing: toIndex(beijingResult.beijingRealGrowthRate),
    },
  ];
}

export function buildCrossCityPurchasingPowerData(
  tokyoResult: TokyoResult,
  beijingResult: BeijingCompareResult
) {
  return [
    {
      name: "东京到手→北京购买力",
      value: tokyoResult.beijingPurchasingPowerGrowthRate,
    },
    {
      name: "北京到手→东京购买力",
      value: beijingResult.beijingTokyoRealGrowthRate,
    },
  ];
}
