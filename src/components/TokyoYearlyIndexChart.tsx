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

interface TokyoYearlyIndexChartProps {
  title: string;
  description?: string;
  data: {
    year: string;
    netJpy: number;
    netCny: number;
    tokyoReal: number;
    beijingPurchasingPower: number;
  }[];
}

export function TokyoYearlyIndexChart({
  title,
  description,
  data,
}: TokyoYearlyIndexChartProps) {
  const { language } = useLanguage();
  const isJa = language === "ja";

  return (
    <section className="panel chart-panel">
      <h2>{title}</h2>
      {description && <p className="chart-explanation">{description}</p>}
      <div className="chart-box chart-box-large">
        <ResponsiveContainer width="100%" height={360}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis tickFormatter={(value) => `${value}`} />
            <Tooltip formatter={(value) => `${value}`} />
            <Legend />
            <Line
              type="monotone"
              dataKey="netJpy"
              name={isJa ? "円の手取り名目給料" : "日元到手名义工资"}
              stroke="#172033"
            />
            <Line
              type="monotone"
              dataKey="netCny"
              name={isJa ? "人民元換算の手取り名目給料" : "人民币到手名义工资"}
              stroke="#22c55e"
            />
            <Line
              type="monotone"
              dataKey="tokyoReal"
              name={isJa ? "東京物価で見た実質給料" : "东京实际工资"}
              stroke="#3b82f6"
            />
            <Line
              type="monotone"
              dataKey="beijingPurchasingPower"
              name={isJa ? "北京物価で見た人民元実質給料" : "北京物价口径人民币实际工资"}
              stroke="#ef4444"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
