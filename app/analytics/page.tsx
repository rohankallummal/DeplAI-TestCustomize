import AppShell from "@/app/components/AppShell";

const metrics = [
  { label: "Page Views", value: "128,402", trend: "+12.4%", up: true },
  { label: "Unique Visitors", value: "42,180", trend: "+6.1%", up: true },
  { label: "Avg. Session", value: "3m 42s", trend: "+4.0%", up: true },
  { label: "Bounce Rate", value: "38.2%", trend: "-2.3%", up: true },
];

const sources = [
  { label: "Direct", pct: 42 },
  { label: "Organic Search", pct: 31 },
  { label: "Referral", pct: 18 },
  { label: "Social", pct: 9 },
];

const topPages = [
  { path: "/dashboard", views: "24,910" },
  { path: "/pricing", views: "18,304" },
  { path: "/docs/getting-started", views: "12,772" },
  { path: "/blog/shipping-fast", views: "8,401" },
  { path: "/changelog", views: "5,120" },
];

export default function AnalyticsPage() {
  return (
    <AppShell title="Analytics">
      <div className="ap-grid">
        {metrics.map((m) => (
          <div key={m.label} className="ap-metric">
            <div className="ap-metric-label">{m.label}</div>
            <div className="ap-metric-value">{m.value}</div>
            <div className={`ap-metric-trend ${m.up ? "up" : "down"}`}>
              {m.up ? "↑" : "↓"} {m.trend} vs last week
            </div>
          </div>
        ))}
      </div>

      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Traffic by Source</div>
            <div className="st-section-desc">Where your visitors came from over the last 30 days.</div>
          </div>
          <button className="st-btn st-btn-sm">Last 30 days ▾</button>
        </div>
        {sources.map((s) => (
          <div key={s.label} className="st-usage">
            <div className="st-usage-header">
              <span className="st-usage-label">{s.label}</span>
              <span className="st-usage-value">{s.pct}%</span>
            </div>
            <div className="st-usage-track">
              <div className="st-usage-fill" style={{ width: `${s.pct}%` }} />
            </div>
          </div>
        ))}
      </div>

      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Top Pages</div>
            <div className="st-section-desc">Most visited pages this period.</div>
          </div>
        </div>
        {topPages.map((p) => (
          <div key={p.path} className="ap-row">
            <div className="ap-row-main">
              <div className="ap-row-title">{p.path}</div>
            </div>
            <span className="ap-row-value">{p.views}</span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
