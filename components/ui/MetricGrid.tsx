type Metric = { value: string; label: string };

export function MetricGrid({
  metrics,
  className = "",
  label,
}: {
  metrics: readonly Metric[];
  className?: string;
  label?: string;
}) {
  return (
    <dl className={`outcome-grid ${className}`} aria-label={label}>
      {metrics.map((metric) => (
        <div key={metric.label}>
          <dt>{metric.label}</dt>
          <dd>{metric.value}</dd>
        </div>
      ))}
    </dl>
  );
}
