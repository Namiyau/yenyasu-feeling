import { useLanguage } from "../i18n/useLanguage";

interface DeltaBlockProps {
  label: string;
  startValue: number;
  endValue: number;
  formatter: (value: number) => string;
}

export function DeltaBlock({
  label,
  startValue,
  endValue,
  formatter,
}: DeltaBlockProps) {
  const { language } = useLanguage();
  const isJa = language === "ja";
  const delta = endValue - startValue;
  const growthRate = startValue === 0 ? 0 : endValue / startValue - 1;
  const sign = delta >= 0 ? "+" : "";
  const direction = delta >= 0 ? (isJa ? "増加" : "增加") : (isJa ? "減少" : "减少");

  return (
    <div className="delta-block">
      <h3>{label}</h3>
      <p className="delta-transition">
        {formatter(startValue)} <span className="arrow">→</span>{" "}
        {formatter(endValue)}
      </p>
      <p className={delta >= 0 ? "delta-positive" : "delta-negative"}>
        {direction}：{formatter(Math.abs(delta))} / {isJa ? "月" : "月"}
      </p>
      <p className={delta >= 0 ? "delta-positive" : "delta-negative"}>
        {isJa ? "変化率" : "变化率"}：{sign}{(growthRate * 100).toFixed(1)}%
      </p>
    </div>
  );
}
