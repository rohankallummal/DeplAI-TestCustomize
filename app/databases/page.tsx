import AppShell from "@/app/components/AppShell";

const databases = [
  { name: "flux-prod", engine: "PostgreSQL 16", region: "us-east-1", used: 34.2, total: 100, state: "on" },
  { name: "flux-staging", engine: "PostgreSQL 16", region: "us-east-1", used: 8.7, total: 50, state: "on" },
  { name: "sessions-cache", engine: "Redis 7", region: "us-west-2", used: 1.9, total: 8, state: "on" },
  { name: "analytics-warehouse", engine: "ClickHouse", region: "eu-west-1", used: 212, total: 500, state: "warn" },
];

export default function DatabasesPage() {
  return (
    <AppShell title="Databases">
      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Databases</div>
            <div className="st-section-desc">Managed database instances across your environments.</div>
          </div>
          <button className="st-btn st-btn-primary st-btn-sm">+ New Database</button>
        </div>

        {databases.map((db) => {
          const pct = Math.round((db.used / db.total) * 100);
          return (
            <div key={db.name} className="st-section" style={{ marginTop: 16, padding: 20 }}>
              <div className="st-section-header" style={{ marginBottom: 12 }}>
                <div>
                  <div className="st-section-title" style={{ fontSize: 15 }}>{db.name}</div>
                  <div className="st-section-desc">{db.engine} · {db.region}</div>
                </div>
                <span className={`ap-badge ${db.state}`}>
                  <span className="ap-dot" /> {db.state === "on" ? "Healthy" : "High usage"}
                </span>
              </div>
              <div className="st-usage" style={{ marginTop: 0 }}>
                <div className="st-usage-header">
                  <span className="st-usage-label">Storage</span>
                  <span className="st-usage-value">{db.used} GB / {db.total} GB</span>
                </div>
                <div className="st-usage-track">
                  <div className="st-usage-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
              <div className="st-section-actions">
                <button className="st-btn st-btn-sm">Connect</button>
                <button className="st-btn st-btn-sm">Backups</button>
              </div>
            </div>
          );
        })}
      </div>
    </AppShell>
  );
}
