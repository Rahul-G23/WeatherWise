export default function LoadingSkeleton() {
  return (
    <div className="hero-grid" aria-busy="true" aria-label="Loading weather telemetry">
      <div className="glass-panel hero-card">
        <div className="skeleton skeleton-title" />
        <div className="skeleton skeleton-temp" />
        <div className="skeleton skeleton-line" />
      </div>
      <div className="telemetry-grid">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="glass-panel telemetry-card">
            <div className="skeleton skeleton-line-sm" />
            <div className="skeleton skeleton-value" />
            <div className="skeleton skeleton-line-sm" />
          </div>
        ))}
      </div>
    </div>
  );
}
