interface MetricCardProps {
  title: string;
  value: string;
  subtitle?: string;
}

export function MetricCard({ title, value, subtitle }: MetricCardProps) {
  return (
    <div className="metric-card">
      <h3>{title}</h3>
      <strong>{value}</strong>
      {subtitle && <p>{subtitle}</p>}
    </div>
  );
}
