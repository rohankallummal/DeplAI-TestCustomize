import AppShell from "@/app/components/AppShell";

const topics = [
  { icon: "\u{1F680}", title: "Getting Started", desc: "Deploy your first project in under five minutes." },
  { icon: "\u{1F4D8}", title: "API Reference", desc: "Every endpoint, parameter, and example response." },
  { icon: "\u{1F5A5}", title: "CLI", desc: "Install the flux CLI and script your workflows." },
  { icon: "\u{1F9E9}", title: "Integrations", desc: "Connect GitHub, Slack, Datadog, and more." },
  { icon: "\u{1F510}", title: "Security", desc: "Auth, API keys, and best practices." },
  { icon: "\u{1F4AC}", title: "Contact Support", desc: "Reach the team — we reply within a few hours." },
];

const articles = [
  "How do I roll back a deployment?",
  "Configuring environment variables per environment",
  "Setting up preview deploys for pull requests",
  "Managing team members and roles",
  "Connecting a custom domain",
];

export default function HelpPage() {
  return (
    <AppShell title="Help & Docs">
      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">How can we help?</div>
            <div className="st-section-desc">Search the docs or browse a topic below.</div>
          </div>
        </div>
        <div className="st-field">
          <input className="st-input" placeholder="Search documentation…" />
        </div>
        <div className="ap-cards" style={{ marginTop: 8 }}>
          {topics.map((t) => (
            <div key={t.title} className="ap-card">
              <div className="ap-card-icon">{t.icon}</div>
              <div className="ap-card-title">{t.title}</div>
              <div className="ap-card-desc">{t.desc}</div>
              <button className="st-btn st-btn-sm">Open →</button>
            </div>
          ))}
        </div>
      </div>

      <div className="st-section">
        <div className="st-section-header">
          <div>
            <div className="st-section-title">Popular Articles</div>
            <div className="st-section-desc">The questions people ask most often.</div>
          </div>
        </div>
        {articles.map((a) => (
          <div key={a} className="ap-row">
            <div className="ap-row-main">
              <div className="ap-row-title">{a}</div>
            </div>
            <span className="ap-row-meta">→</span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
