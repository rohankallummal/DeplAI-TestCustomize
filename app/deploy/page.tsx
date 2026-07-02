import AppShell from "@/app/components/AppShell";

const recent = [
  { status: "active", title: "feat: add webhook retry logic", meta: "main · a3f8c1d · Sarah C.", time: "Building…" },
  { status: "active", title: "fix: resolve rate limiter edge case", meta: "main · e7b2f90 · Alex M.", time: "12m ago" },
  { status: "active", title: "chore: upgrade dependencies", meta: "staging · 1c9d4e2 · Jordan K.", time: "34m ago" },
  { status: "revoked", title: "feat: new onboarding flow", meta: "feature/onboard · 8f3a6b7 · Priya R.", time: "1h ago" },
  { status: "active", title: "perf: optimize query planner", meta: "main · 5d1c8e3 · Alex M.", time: "2h ago" },
];

export default function DeployPage() {
  return (
    <AppShell title="Deploys">
      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">New Deployment</div>
            <div className="st-section-desc">Ship a branch to one of your environments.</div>
          </div>
        </div>
        <div className="st-input-row">
          <div className="st-field">
            <label className="st-label">Branch</label>
            <select className="st-select" defaultValue="main">
              <option value="main">main</option>
              <option value="staging">staging</option>
              <option value="feature/onboard">feature/onboard</option>
            </select>
          </div>
          <div className="st-field">
            <label className="st-label">Environment</label>
            <select className="st-select" defaultValue="production">
              <option value="production">Production</option>
              <option value="staging">Staging</option>
              <option value="development">Development</option>
            </select>
          </div>
        </div>
        <label className="ap-checkbox">
          <input type="checkbox" defaultChecked />
          Run tests before deploying
        </label>
        <div className="st-section-actions">
          <button className="st-btn">Dry Run</button>
          <button className="st-btn st-btn-primary">▲ Deploy</button>
        </div>
      </div>

      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Recent Deploys</div>
            <div className="st-section-desc">The latest builds across all environments.</div>
          </div>
          <button className="st-btn st-btn-sm">View all →</button>
        </div>
        {recent.map((d) => (
          <div key={d.title} className="ap-row">
            <div className={`st-key-dot ${d.status}`} />
            <div className="ap-row-main">
              <div className="ap-row-title">{d.title}</div>
              <div className="ap-row-meta">{d.meta}</div>
            </div>
            <span className="ap-row-meta">{d.time}</span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
