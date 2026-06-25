import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useLanguage } from "../i18n/useLanguage";

interface FactorIndexChartProps {
  title: string;
  description?: string;
  data: {
    year: string;
    grossWage: number;
    netWage: number;
    fx: number;
    tokyoPricePower: number;
    beijingPricePower: number;
  }[];
}

export function FactorIndexChart({
  title,
  description,
  data,
}: FactorIndexChartProps) {
  const { language } = useLanguage();
  const isJa = language === "ja";

  return (
    <section className="panel chart-panel">
      <h2>{title}</h2>
      {description && <p className="chart-explanation">{description}</p>}
      <div className="chart-box chart-box-large">
        <ResponsiveContainer width="100%" height={340}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="grossWage"
              name={isJa ? "東京の税前平均給料" : "东京税前平均工资"}
              stroke="#172033"
            />
            <Line
              type="monotone"
              dataKey="netWage"
              name={isJa ? "東京の推計手取り給料" : "东京税后到手工资"}
              stroke="#8b5cf6"
            />
            <Line
              type="monotone"
              dataKey="fx"
              name={isJa ? "円・人民元レート" : "日元兑人民币汇率"}
              stroke="#22c55e"
            />
            <Line
              type="monotone"
              dataKey="tokyoPricePower"
              name={isJa ? "東京物価の購買力残存" : "东京物价购买力保留"}
              stroke="#3b82f6"
            />
            <Line
              type="monotone"
              dataKey="beijingPricePower"
              name={isJa ? "北京物価の購買力残存" : "北京物价购买力保留"}
              stroke="#ef4444"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
