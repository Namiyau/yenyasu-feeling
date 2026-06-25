import type { SourceType } from "../types";

export function mergeSourceTypes(sourceTypes: SourceType[]): SourceType {
  if (sourceTypes.includes("mock")) return "mock";
  if (sourceTypes.includes("estimated")) return "estimated";
  return "actual";
}
