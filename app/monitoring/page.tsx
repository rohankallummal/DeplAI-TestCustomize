import AppShell from "@/app/components/AppShell";

const metrics = [
  { label: "Uptime (30d)", value: "99.98%", trend: "within SLA", up: true },
  { label: "P95 Latency", value: "214ms", trend: "-8ms", up: true },
  { label: "Error Rate", value: "0.04%", trend: "+0.01%", up: false },
  { label: "Requests / min", value: "8,420", trend: "+320", up: true },
];

const services = [
  { name: "API Gateway", meta: "us-east-1 · v2.4.1", state: "on", label: "Operational" },
  { name: "Web App", meta: "global edge · v2.4.1", state: "on", label: "Operational" },
  { name: "Postgres (primary)", meta: "us-east-1 · v16", state: "on", label: "Operational" },
  { name: "Background Workers", meta: "us-west-2 · v2.4.0", state: "warn", label: "Degraded" },
  { name: "CDN", meta: "global · cache 98.2%", state: "on", label: "Operational" },
];

const incidents = [
  { title: "Elevated worker queue latency", meta: "Investigating · started 14m ago", state: "warn" },
  { title: "Brief API 5xx spike in eu-west-1", meta: "Resolved · Jul 1, 2026", state: "on" },
  { title: "Scheduled maintenance — Postgres upgrade", meta: "Completed · Jun 28, 2026", state: "on" },
];

export default function MonitoringPage() {
  return (
    <AppShell title="Monitoring">
      <div className="ap-grid">
        {metrics.map((m) => (
          <div key={m.label} className="ap-metric">
            <div className="ap-metric-label">{m.label}</div>
            <div className="ap-metric-value">{m.value}</div>
            <div className={`ap-metric-trend ${m.up ? "up" : "down"}`}>{m.trend}</div>
          </div>
        ))}
      </div>

      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Service Status</div>
            <div className="st-section-desc">Live health of your core services.</div>
          </div>
          <button className="st-btn st-btn-sm">Refresh</button>
        </div>
        {services.map((s) => (
          <div key={s.name} className="ap-row">
            <div className="ap-row-main">
              <div className="ap-row-title">{s.name}</div>
              <div className="ap-row-meta">{s.meta}</div>
            </div>
            <span className={`ap-badge ${s.state}`}><span className="ap-dot" /> {s.label}</span>
          </div>
        ))}
      </div>

      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Recent Incidents</div>
            <div className="st-section-desc">Automatically tracked from alerts and status changes.</div>
          </div>
        </div>
        {incidents.map((inc) => (
          <div key={inc.title} className="ap-row">
            <div className={`st-key-dot ${inc.state === "on" ? "active" : ""}`} />
            <div className="ap-row-main">
              <div className="ap-row-title">{inc.title}</div>
              <div className="ap-row-meta">{inc.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
