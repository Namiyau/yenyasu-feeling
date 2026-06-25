import { taxProfiles } from "../data/taxProfiles";
import type { TaxBracket, TaxEstimate, TaxRegion } from "../types";

function toMoneyValue(monthly: number) {
  return {
    monthly,
    annual: monthly * 12,
  };
}

function clamp(value: number, floor?: number, ceiling?: number) {
  let next = value;
  if (typeof floor === "number") next = Math.max(next, floor);
  if (typeof ceiling === "number") next = Math.min(next, ceiling);
  return next;
}

function applyProgressiveTax(taxableAnnual: number, brackets: TaxBracket[]) {
  const taxable = Math.max(0, taxableAnnual);
  const bracket = brackets.find((item) => taxable <= item.threshold);

  if (!bracket) return 0;

  return Math.max(0, taxable * bracket.rate - bracket.quickDeduction);
}

function japanEmploymentIncomeDeduction(grossAnnual: number, year: number) {
  if (year >= 2025) {
    if (grossAnnual <= 1_900_000) return 650_000;
    if (grossAnnual <= 3_600_000) return grossAnnual * 0.3 + 80_000;
    if (grossAnnual <= 6_600_000) return grossAnnual * 0.2 + 440_000;
    if (grossAnnual <= 8_500_000) return grossAnnual * 0.1 + 1_100_000;
    return 1_950_000;
  }

  if (year >= 2020) {
    if (grossAnnual <= 1_625_000) return 550_000;
    if (grossAnnual <= 1_800_000) return grossAnnual * 0.4 - 100_000;
    if (grossAnnual <= 3_600_000) return grossAnnual * 0.3 + 80_000;
    if (grossAnnual <= 6_600_000) return grossAnnual * 0.2 + 440_000;
    if (grossAnnual <= 8_500_000) return grossAnnual * 0.1 + 1_100_000;
    return 1_950_000;
  }

  if (grossAnnual <= 1_625_000) return 650_000;
  if (grossAnnual <= 1_800_000) return grossAnnual * 0.4;
  if (grossAnnual <= 3_600_000) return grossAnnual * 0.3 + 180_000;
  if (grossAnnual <= 6_600_000) return grossAnnual * 0.2 + 540_000;
  if (grossAnnual <= 10_000_000) return grossAnnual * 0.1 + 1_200_000;
  return grossAnnual * 0.05 + 1_700_000;
}

export function getTaxProfile(year: number, region: TaxRegion) {
  const profile = taxProfiles.find(
    (item) => item.year === year && item.region === region
  );

  if (!profile) {
    throw new Error(`缺少税费数据：${year} ${region}`);
  }

  return profile;
}

export function estimateNetSalary(
  monthlyGrossSalary: number,
  year: number,
  region: TaxRegion
): TaxEstimate {
  const profile = getTaxProfile(year, region);
  const grossMonthly = Math.max(0, monthlyGrossSalary);
  const socialBaseMonthly = clamp(
    grossMonthly,
    profile.socialInsuranceBaseFloor,
    profile.socialInsuranceBaseCeiling
  );

  const pensionMonthly = socialBaseMonthly * (profile.pensionRate ?? 0);
  const healthMonthly = socialBaseMonthly * (profile.healthInsuranceRate ?? 0);
  const unemploymentMonthly = socialBaseMonthly * (profile.unemploymentInsuranceRate ?? 0);
  const housingFundMonthly = socialBaseMonthly * (profile.housingFundRate ?? 0);

  const socialInsuranceMonthly =
    pensionMonthly + healthMonthly + unemploymentMonthly + housingFundMonthly;
  const socialInsuranceAnnual = socialInsuranceMonthly * 12;
  const grossAnnual = grossMonthly * 12;

  let taxableIncomeForIncomeTax = 0;
  let taxableIncomeForResidentTax = 0;

  if (profile.formulaType === "japan_salary") {
    const employmentIncome = Math.max(
      0,
      grossAnnual - japanEmploymentIncomeDeduction(grossAnnual, year)
    );
    taxableIncomeForIncomeTax = Math.max(
      0,
      employmentIncome - socialInsuranceAnnual - profile.incomeTaxBasicDeductionAnnual
    );
    taxableIncomeForResidentTax = Math.max(
      0,
      employmentIncome -
        socialInsuranceAnnual -
        (profile.residentTaxBasicDeductionAnnual ?? profile.incomeTaxBasicDeductionAnnual)
    );
  } else {
    taxableIncomeForIncomeTax = Math.max(
      0,
      grossAnnual - socialInsuranceAnnual - profile.incomeTaxBasicDeductionAnnual
    );
  }

  const baseIncomeTaxAnnual = applyProgressiveTax(
    taxableIncomeForIncomeTax,
    profile.incomeTaxBrackets
  );
  const incomeTaxAnnual = baseIncomeTaxAnnual * (1 + (profile.reconstructionTaxRate ?? 0));
  const residentTaxAnnual =
    Math.max(0, taxableIncomeForResidentTax) * (profile.residentTaxRate ?? 0) +
    (taxableIncomeForResidentTax > 0 ? profile.residentTaxFlatAnnual ?? 0 : 0);

  const totalDeductionMonthly =
    socialInsuranceMonthly + incomeTaxAnnual / 12 + residentTaxAnnual / 12;
  const netMonthly = Math.max(0, grossMonthly - totalDeductionMonthly);

  return {
    region,
    year,
    currency: profile.currency,
    gross: toMoneyValue(grossMonthly),
    pension: toMoneyValue(pensionMonthly),
    healthInsurance: toMoneyValue(healthMonthly),
    unemploymentInsurance: toMoneyValue(unemploymentMonthly),
    housingFund: toMoneyValue(housingFundMonthly),
    socialInsurance: toMoneyValue(socialInsuranceMonthly),
    incomeTax: toMoneyValue(incomeTaxAnnual / 12),
    residentTax: toMoneyValue(residentTaxAnnual / 12),
    totalDeduction: toMoneyValue(totalDeductionMonthly),
    net: toMoneyValue(netMonthly),
    effectiveDeductionRate: grossMonthly === 0 ? 0 : totalDeductionMonthly / grossMonthly,
    sourceType: profile.sourceType,
    note: profile.note,
  };
}

export function getTaxProfileSourceType(year: number, region: TaxRegion) {
  return getTaxProfile(year, region).sourceType;
}

export function getTaxProfileNote(year: number, region: TaxRegion) {
  return getTaxProfile(year, region).note;
}
