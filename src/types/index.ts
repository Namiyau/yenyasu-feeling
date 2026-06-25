export type IndustryCode =
  | "all"
  | "manufacturing"
  | "construction"
  | "it"
  | "finance"
  | "retail"
  | "food_hotel"
  | "medical";

export interface Industry {
  code: IndustryCode;
  nameZh: string;
  tokyoName: string;
  beijingName: string;
}

export type SourceType = "actual" | "estimated" | "mock";

export interface SourceMeta {
  sourceType: SourceType;
  sourceName?: string;
  sourceUrl?: string;
  note?: string;
}

export interface WageRecord extends SourceMeta {
  year: number;
  industry: IndustryCode;
  monthlyWage: number;
  currency: "JPY" | "CNY";
}

export interface FxRateRecord extends SourceMeta {
  year: number;
  jpyToCny: number;
}

export interface CurrentFxRateRecord extends SourceMeta {
  pair: "JPY_CNY";
  jpyToCny: number;
  cnyToJpy: number;
  quoteUnit: "1 JPY" | "100 JPY";
  quotedAt: string;
}

export interface CpiRecord extends SourceMeta {
  year: number;
  region: "tokyo" | "beijing";
  cpi: number;
}

export type SalaryCurrency = "JPY" | "CNY";
export type TaxRegion = "tokyo" | "beijing";
export type TaxFormulaType = "japan_salary" | "china_salary";

export interface TaxBracket {
  threshold: number;
  rate: number;
  quickDeduction: number;
}

export interface TaxProfile extends SourceMeta {
  year: number;
  region: TaxRegion;
  currency: SalaryCurrency;
  formulaType: TaxFormulaType;
  pensionRate?: number;
  healthInsuranceRate?: number;
  unemploymentInsuranceRate?: number;
  housingFundRate?: number;
  socialInsuranceBaseFloor?: number;
  socialInsuranceBaseCeiling?: number;
  incomeTaxBasicDeductionAnnual: number;
  residentTaxBasicDeductionAnnual?: number;
  residentTaxRate?: number;
  residentTaxFlatAnnual?: number;
  reconstructionTaxRate?: number;
  incomeTaxBrackets: TaxBracket[];
}

export interface UserScenario {
  startYear: number;
  endYear: number;
  industry: IndustryCode;
  startMonthlySalary: number | null;
  startSalaryCurrency: SalaryCurrency;
  annualRaiseRate: number | null;
}

export interface MoneyValue {
  monthly: number;
  annual: number;
}

export interface TaxEstimate {
  region: TaxRegion;
  year: number;
  currency: SalaryCurrency;
  gross: MoneyValue;
  pension: MoneyValue;
  healthInsurance: MoneyValue;
  unemploymentInsurance: MoneyValue;
  housingFund: MoneyValue;
  socialInsurance: MoneyValue;
  incomeTax: MoneyValue;
  residentTax: MoneyValue;
  totalDeduction: MoneyValue;
  net: MoneyValue;
  effectiveDeductionRate: number;
  sourceType: SourceType;
  note?: string;
}

export interface NormalizedScenarioSalary {
  startMonthlyGrossSalaryJpy: number;
  startMonthlyGrossSalaryCny: number;
  startFx: number;
}

export interface TokyoResult {
  startGrossSalaryJpy: MoneyValue;
  nominalEndGrossSalaryJpy: MoneyValue;
  startTax: TaxEstimate;
  endTax: TaxEstimate;

  startSalaryJpy: MoneyValue;
  nominalEndSalaryJpy: MoneyValue;
  nominalGrowthRate: number;

  startSalaryCnyByStartFx: MoneyValue;
  endSalaryCnyByEndFx: MoneyValue;
  fxAdjustedGrowthRate: number;

  tokyoRealEndSalaryJpy: MoneyValue;
  tokyoRealGrowthRate: number;

  beijingPurchasingPowerEndCny: MoneyValue;
  beijingPurchasingPowerGrowthRate: number;

  /* factors for "计算依据" */
  tokyoIndustryWageMultiplier: number;
  fxMultiplier: number;
  tokyoIndustryAverageStartJpy: MoneyValue;
  tokyoIndustryAverageEndJpy: MoneyValue;
  startFx: number;
  endFx: number;
  fxChangePercent: number;
  tokyoCpiMultiplier: number;
  tokyoStartCpi: number;
  tokyoEndCpi: number;
  beijingStartCpi: number;
  beijingEndCpi: number;
  beijingCpiMultiplier: number;
}

export interface BeijingCompareResult {
  beijingSameStartGrossSalaryCny: MoneyValue;
  beijingSameEndGrossSalaryCny: MoneyValue;
  beijingStartTax: TaxEstimate;
  beijingEndTax: TaxEstimate;

  beijingSameStartSalaryCny: MoneyValue;
  beijingSameEndSalaryCny: MoneyValue;
  beijingNominalGrowthRate: number;

  beijingSameStartSalaryJpy: MoneyValue;
  beijingSameEndSalaryJpy: MoneyValue;
  beijingAsJpyGrowthRate: number;

  beijingRealEndSalaryCny: MoneyValue;
  beijingRealGrowthRate: number;

  beijingTokyoRealEndSalaryJpy: MoneyValue;
  beijingTokyoRealGrowthRate: number;

  beijingIndustryAverageStartCny: MoneyValue;
  beijingIndustryAverageEndCny: MoneyValue;

  tokyoIndustryAverageStartJpy: MoneyValue;
  tokyoIndustryAverageEndJpy: MoneyValue;
}
