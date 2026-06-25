import { tokyoWages } from "../data/tokyoWages";
import { beijingWages } from "../data/beijingWages";
import { fxRates } from "../data/fxRates";
import { cpiRecords } from "../data/cpi";
import { taxProfiles } from "../data/taxProfiles";

function uniqueSortedYears(years: number[]) {
  return Array.from(new Set(years)).sort((a, b) => a - b);
}

function intersect(a: number[], b: number[]) {
  const bSet = new Set(b);
  return a.filter((year) => bSet.has(year));
}

export function getAvailableYears() {
  const tokyoYears = uniqueSortedYears(
    tokyoWages.filter((item) => item.industry === "all").map((item) => item.year)
  );
  const beijingYears = uniqueSortedYears(
    beijingWages.filter((item) => item.industry === "all").map((item) => item.year)
  );
  const fxYears = uniqueSortedYears(fxRates.map((item) => item.year));
  const cpiYears = uniqueSortedYears(cpiRecords.map((item) => item.year));
  const taxYears = uniqueSortedYears(taxProfiles.map((item) => item.year));

  return intersect(
    intersect(intersect(tokyoYears, beijingYears), intersect(fxYears, cpiYears)),
    taxYears
  );
}

export function hasCompleteDataForScenario(startYear: number, endYear: number) {
  const hasTokyoStart = tokyoWages.some(
    (item) => item.year === startYear && item.industry === "all"
  );
  const hasTokyoEnd = tokyoWages.some(
    (item) => item.year === endYear && item.industry === "all"
  );

  const hasBeijingStart = beijingWages.some(
    (item) => item.year === startYear && item.industry === "all"
  );
  const hasBeijingEnd = beijingWages.some(
    (item) => item.year === endYear && item.industry === "all"
  );

  const hasStartFx = fxRates.some((item) => item.year === startYear);
  const hasEndFx = fxRates.some((item) => item.year === endYear);

  const hasTokyoStartCpi = cpiRecords.some(
    (item) => item.year === startYear && item.region === "tokyo"
  );
  const hasTokyoEndCpi = cpiRecords.some(
    (item) => item.year === endYear && item.region === "tokyo"
  );
  const hasBeijingStartCpi = cpiRecords.some(
    (item) => item.year === startYear && item.region === "beijing"
  );
  const hasBeijingEndCpi = cpiRecords.some(
    (item) => item.year === endYear && item.region === "beijing"
  );

  const hasStartTokyoTax = taxProfiles.some(
    (item) => item.year === startYear && item.region === "tokyo"
  );
  const hasEndTokyoTax = taxProfiles.some(
    (item) => item.year === endYear && item.region === "tokyo"
  );
  const hasStartBeijingTax = taxProfiles.some(
    (item) => item.year === startYear && item.region === "beijing"
  );
  const hasEndBeijingTax = taxProfiles.some(
    (item) => item.year === endYear && item.region === "beijing"
  );

  return (
    hasTokyoStart &&
    hasTokyoEnd &&
    hasBeijingStart &&
    hasBeijingEnd &&
    hasStartFx &&
    hasEndFx &&
    hasTokyoStartCpi &&
    hasTokyoEndCpi &&
    hasBeijingStartCpi &&
    hasBeijingEndCpi &&
    hasStartTokyoTax &&
    hasEndTokyoTax &&
    hasStartBeijingTax &&
    hasEndBeijingTax
  );
}
