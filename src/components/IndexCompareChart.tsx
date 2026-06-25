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

interface IndexCompareChartProps {
  title: string;
  description?: string;
  data: {
    year: string;
    tokyo: number;
    beijing: number;
  }[];
  tokyoLabel: string;
  beijingLabel: string;
}

export function IndexCompareChart({
  title,
  description,
  data,
  tokyoLabel,
  beijingLabel,
}: IndexCompareChartProps) {
  return (
    <section className="panel chart-panel">
      <h2>{title}</h2>
      {description && <p className="muted">{description}</p>}

      <div className="chart-box">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="tokyo" name={tokyoLabel} stroke="#172033" />
            <Line type="monotone" dataKey="beijing" name={beijingLabel} stroke="#ef4444" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
