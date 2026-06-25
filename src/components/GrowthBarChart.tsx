import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface GrowthBarChartProps {
  title: string;
  description?: string;
  data: {
    name: string;
    value: number;
  }[];
}

export function GrowthBarChart({
  title,
  description,
  data,
}: GrowthBarChartProps) {
  const chartData = data.map((item) => ({
    ...item,
    percent: Number((item.value * 100).toFixed(1)),
  }));

  return (
    <section className="panel chart-panel">
      <h2>{title}</h2>
      {description && <p className="muted">{description}</p>}

      <div className="chart-box">
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis tickFormatter={(value) => `${value}%`} />
            <Tooltip formatter={(value) => `${value}%`} />
            <Bar dataKey="percent" fill="#172033" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
