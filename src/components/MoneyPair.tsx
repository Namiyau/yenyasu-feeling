import type { MoneyValue } from "../types";

interface MoneyPairProps {
  label: string;
  value: MoneyValue;
  formatter: (value: number) => string;
}

export function MoneyPair({ label, value, formatter }: MoneyPairProps) {
  return (
    <div className="money-pair">
      <span>{label}</span>
      <b>月薪：{formatter(value.monthly)}</b>
      <b>年薪：{formatter(value.annual)}</b>
    </div>
  );
}
