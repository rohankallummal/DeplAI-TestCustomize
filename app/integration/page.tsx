import AppShell from "@/app/components/AppShell";

const integrations = [
  { icon: "\u{1F419}", name: "GitHub", desc: "Sync repos and trigger deploys on push.", state: "connected" },
  { icon: "\u{1F4AC}", name: "Slack", desc: "Post deploy and alert notifications to channels.", state: "connected" },
  { icon: "▲", name: "Vercel", desc: "Preview deployments for every pull request.", state: "available" },
  { icon: "\u{1F415}", name: "Datadog", desc: "Stream metrics and traces to your dashboards.", state: "available" },
  { icon: "\u{1F4B3}", name: "Stripe", desc: "Sync billing events and usage records.", state: "connected" },
  { icon: "\u{1F6A8}", name: "Sentry", desc: "Capture errors and link them to releases.", state: "available" },
];

export default function IntegrationPage() {
  return (
    <AppShell title="Integrations">
      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Integrations</div>
            <div className="st-section-desc">Connect Flux to the tools your team already uses.</div>
          </div>
          <button className="st-btn st-btn-sm">Browse all →</button>
        </div>

        <div className="ap-cards">
          {integrations.map((i) => (
            <div key={i.name} className="ap-card">
              <div className="ap-card-icon">{i.icon}</div>
              <div className="ap-card-title">{i.name}</div>
              <div className="ap-card-desc">{i.desc}</div>
              {i.state === "connected" ? (
                <span className="ap-badge on"><span className="ap-dot" /> Connected</span>
              ) : (
                <span className="ap-badge off"><span className="ap-dot" /> Not connected</span>
              )}
              <button className={`st-btn st-btn-sm ${i.state === "connected" ? "" : "st-btn-primary"}`}>
                {i.state === "connected" ? "Manage" : "Connect"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
