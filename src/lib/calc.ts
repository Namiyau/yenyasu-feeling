import type {
  BeijingCompareResult,
  CpiRecord,
  FxRateRecord,
  IndustryCode,
  MoneyValue,
  NormalizedScenarioSalary,
  TokyoResult,
  UserScenario,
  WageRecord,
} from "../types";

import { tokyoWages } from "../data/tokyoWages";
import { beijingWages } from "../data/beijingWages";
import { fxRates } from "../data/fxRates";
import { cpiRecords } from "../data/cpi";
import { estimateNetSalary } from "./tax";

function toMoneyValue(monthly: number): MoneyValue {
  return {
    monthly,
    annual: monthly * 12,
  };
}

function growthRate(endValue: number, startValue: number): number {
  if (startValue === 0) return 0;
  return endValue / startValue - 1;
}

function compoundGrowthMultiplier(annualRaiseRate: number, years: number): number {
  return (1 + annualRaiseRate / 100) ** years;
}

function findWage(
  records: WageRecord[],
  year: number,
  industry: IndustryCode,
  currency: "JPY" | "CNY"
): WageRecord {
  const record = records.find(
    (item) =>
      item.year === year &&
      item.industry === industry &&
      item.currency === currency
  );

  if (!record) {
    throw new Error(`缺少工资数据：${year} ${industry} ${currency}`);
  }

  return record;
}

function findFx(year: number): FxRateRecord {
  const record = fxRates.find((item) => item.year === year);

  if (!record) {
    throw new Error(`缺少汇率数据：${year}`);
  }

  return record;
}

export function getFxRate(year: number): number {
  return findFx(year).jpyToCny;
}

function findCpi(year: number, region: "tokyo" | "beijing"): CpiRecord {
  const record = cpiRecords.find(
    (item) => item.year === year && item.region === region
  );

  if (!record) {
    throw new Error(`缺少 CPI 数据：${year} ${region}`);
  }

  return record;
}

export function normalizeScenarioSalary(
  scenario: UserScenario
): NormalizedScenarioSalary {
  const startFx = findFx(scenario.startYear).jpyToCny;

  if (scenario.startMonthlySalary === null || scenario.startMonthlySalary <= 0) {
    throw new Error("请输入有效的税前月薪");
  }

  if (scenario.startSalaryCurrency === "JPY") {
    return {
      startMonthlyGrossSalaryJpy: scenario.startMonthlySalary,
      startMonthlyGrossSalaryCny: scenario.startMonthlySalary * startFx,
      startFx,
    };
  }

  return {
    startMonthlyGrossSalaryJpy: scenario.startMonthlySalary / startFx,
    startMonthlyGrossSalaryCny: scenario.startMonthlySalary,
    startFx,
  };
}

export function calculateTokyoResult(scenario: UserScenario): TokyoResult {
  const { startYear, endYear } = scenario;
  if (scenario.annualRaiseRate === null) {
    throw new Error("请选择年涨薪");
  }
  const industry: IndustryCode = "all";
  const { startMonthlyGrossSalaryJpy } = normalizeScenarioSalary(scenario);

  const tokyoStartAvg = findWage(tokyoWages, startYear, industry, "JPY");
  const tokyoEndAvg = findWage(tokyoWages, endYear, industry, "JPY");

  const startFx = findFx(startYear).jpyToCny;
  const endFx = findFx(endYear).jpyToCny;

  const tokyoStartCpi = findCpi(startYear, "tokyo").cpi;
  const tokyoEndCpi = findCpi(endYear, "tokyo").cpi;

  const beijingStartCpi = findCpi(startYear, "beijing").cpi;
  const beijingEndCpi = findCpi(endYear, "beijing").cpi;

  const tokyoIndustryWageMultiplier = compoundGrowthMultiplier(
    scenario.annualRaiseRate,
    endYear - startYear
  );

  const nominalEndMonthlyGrossSalaryJpy =
    startMonthlyGrossSalaryJpy * tokyoIndustryWageMultiplier;

  const startTax = estimateNetSalary(
    startMonthlyGrossSalaryJpy,
    startYear,
    "tokyo"
  );
  const endTax = estimateNetSalary(
    nominalEndMonthlyGrossSalaryJpy,
    endYear,
    "tokyo"
  );

  const startMonthlyNetSalaryJpy = startTax.net.monthly;
  const endMonthlyNetSalaryJpy = endTax.net.monthly;

  const startMonthlyNetSalaryCnyByStartFx = startMonthlyNetSalaryJpy * startFx;
  const endMonthlyNetSalaryCnyByEndFx = endMonthlyNetSalaryJpy * endFx;

  const tokyoCpiMultiplier = tokyoEndCpi / tokyoStartCpi;
  const fxMultiplier = endFx / startFx;
  const tokyoRealEndMonthlySalaryJpy =
    endMonthlyNetSalaryJpy / tokyoCpiMultiplier;

  const beijingCpiMultiplier = beijingEndCpi / beijingStartCpi;
  const beijingPurchasingPowerEndMonthlyCny =
    endMonthlyNetSalaryCnyByEndFx / beijingCpiMultiplier;

  return {
    startGrossSalaryJpy: toMoneyValue(startMonthlyGrossSalaryJpy),
    nominalEndGrossSalaryJpy: toMoneyValue(nominalEndMonthlyGrossSalaryJpy),
    startTax,
    endTax,

    startSalaryJpy: toMoneyValue(startMonthlyNetSalaryJpy),

    nominalEndSalaryJpy: toMoneyValue(endMonthlyNetSalaryJpy),
    nominalGrowthRate: growthRate(
      endMonthlyNetSalaryJpy,
      startMonthlyNetSalaryJpy
    ),

    startSalaryCnyByStartFx: toMoneyValue(startMonthlyNetSalaryCnyByStartFx),
    endSalaryCnyByEndFx: toMoneyValue(endMonthlyNetSalaryCnyByEndFx),
    fxAdjustedGrowthRate: growthRate(
      endMonthlyNetSalaryCnyByEndFx,
      startMonthlyNetSalaryCnyByStartFx
    ),

    tokyoRealEndSalaryJpy: toMoneyValue(tokyoRealEndMonthlySalaryJpy),
    tokyoRealGrowthRate: growthRate(
      tokyoRealEndMonthlySalaryJpy,
      startMonthlyNetSalaryJpy
    ),

    beijingPurchasingPowerEndCny: toMoneyValue(
      beijingPurchasingPowerEndMonthlyCny
    ),
    beijingPurchasingPowerGrowthRate: growthRate(
      beijingPurchasingPowerEndMonthlyCny,
      startMonthlyNetSalaryCnyByStartFx
    ),

    tokyoIndustryWageMultiplier,
    fxMultiplier,
    tokyoIndustryAverageStartJpy: toMoneyValue(tokyoStartAvg.monthlyWage),
    tokyoIndustryAverageEndJpy: toMoneyValue(tokyoEndAvg.monthlyWage),
    startFx,
    endFx,
    fxChangePercent: growthRate(endFx, startFx),
    tokyoCpiMultiplier,
    tokyoStartCpi,
    tokyoEndCpi,
    beijingStartCpi,
    beijingEndCpi,
    beijingCpiMultiplier,
  };
}

export function calculateBeijingCompareResult(
  scenario: UserScenario
): BeijingCompareResult {
  const { startYear, endYear } = scenario;
  if (scenario.annualRaiseRate === null) {
    throw new Error("请选择年涨薪");
  }
  const industry: IndustryCode = "all";
  const { startMonthlyGrossSalaryJpy } = normalizeScenarioSalary(scenario);

  const startFx = findFx(startYear).jpyToCny;
  const endFx = findFx(endYear).jpyToCny;

  const beijingStartAvg = findWage(beijingWages, startYear, industry, "CNY");
  const beijingEndAvg = findWage(beijingWages, endYear, industry, "CNY");

  const tokyoStartAvg = findWage(tokyoWages, startYear, industry, "JPY");
  const tokyoEndAvg = findWage(tokyoWages, endYear, industry, "JPY");

  const beijingStartCpi = findCpi(startYear, "beijing").cpi;
  const beijingEndCpi = findCpi(endYear, "beijing").cpi;

  const tokyoStartCpi = findCpi(startYear, "tokyo").cpi;
  const tokyoEndCpi = findCpi(endYear, "tokyo").cpi;
  const tokyoCpiMultiplier = tokyoEndCpi / tokyoStartCpi;

  const beijingSameStartMonthlyGrossSalaryCny =
    startMonthlyGrossSalaryJpy * startFx;

  const beijingIndustryWageMultiplier =
    beijingEndAvg.monthlyWage / beijingStartAvg.monthlyWage;

  const beijingSameEndMonthlyGrossSalaryCny =
    beijingSameStartMonthlyGrossSalaryCny * beijingIndustryWageMultiplier;

  const beijingStartTax = estimateNetSalary(
    beijingSameStartMonthlyGrossSalaryCny,
    startYear,
    "beijing"
  );
  const beijingEndTax = estimateNetSalary(
    beijingSameEndMonthlyGrossSalaryCny,
    endYear,
    "beijing"
  );

  const beijingSameStartMonthlySalaryCny = beijingStartTax.net.monthly;
  const beijingSameEndMonthlySalaryCny = beijingEndTax.net.monthly;

  const beijingSameStartMonthlySalaryJpy =
    beijingSameStartMonthlySalaryCny / startFx;

  const beijingSameEndMonthlySalaryJpy =
    beijingSameEndMonthlySalaryCny / endFx;

  const beijingTokyoRealEndMonthlySalaryJpy =
    beijingSameEndMonthlySalaryJpy / tokyoCpiMultiplier;

  const beijingCpiMultiplier = beijingEndCpi / beijingStartCpi;
  const beijingRealEndMonthlySalaryCny =
    beijingSameEndMonthlySalaryCny / beijingCpiMultiplier;

  return {
    beijingSameStartGrossSalaryCny: toMoneyValue(
      beijingSameStartMonthlyGrossSalaryCny
    ),
    beijingSameEndGrossSalaryCny: toMoneyValue(
      beijingSameEndMonthlyGrossSalaryCny
    ),
    beijingStartTax,
    beijingEndTax,

    beijingSameStartSalaryCny: toMoneyValue(beijingSameStartMonthlySalaryCny),
    beijingSameEndSalaryCny: toMoneyValue(beijingSameEndMonthlySalaryCny),
    beijingNominalGrowthRate: growthRate(
      beijingSameEndMonthlySalaryCny,
      beijingSameStartMonthlySalaryCny
    ),

    beijingSameStartSalaryJpy: toMoneyValue(beijingSameStartMonthlySalaryJpy),
    beijingSameEndSalaryJpy: toMoneyValue(beijingSameEndMonthlySalaryJpy),
    beijingAsJpyGrowthRate: growthRate(
      beijingSameEndMonthlySalaryJpy,
      beijingSameStartMonthlySalaryJpy
    ),

    beijingRealEndSalaryCny: toMoneyValue(beijingRealEndMonthlySalaryCny),
    beijingRealGrowthRate: growthRate(
      beijingRealEndMonthlySalaryCny,
      beijingSameStartMonthlySalaryCny
    ),

    beijingTokyoRealEndSalaryJpy: toMoneyValue(
      beijingTokyoRealEndMonthlySalaryJpy
    ),
    beijingTokyoRealGrowthRate: growthRate(
      beijingTokyoRealEndMonthlySalaryJpy,
      beijingSameStartMonthlySalaryJpy
    ),

    beijingIndustryAverageStartCny: toMoneyValue(beijingStartAvg.monthlyWage),
    beijingIndustryAverageEndCny: toMoneyValue(beijingEndAvg.monthlyWage),

    tokyoIndustryAverageStartJpy: toMoneyValue(tokyoStartAvg.monthlyWage),
    tokyoIndustryAverageEndJpy: toMoneyValue(tokyoEndAvg.monthlyWage),
  };
}
