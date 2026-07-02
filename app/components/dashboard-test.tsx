"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import "./dashboard-test.css";

// --- Data ---
const sparkData = [
  [4, 6, 3, 8, 5, 9, 7, 12, 8, 15, 11, 18],
  [20, 18, 22, 19, 25, 21, 28, 24, 30, 27, 32, 35],
  [99.9, 99.8, 99.9, 100, 99.9, 99.8, 99.9, 100, 100, 99.9, 100, 100],
  [340, 312, 350, 380, 365, 402, 395, 420, 438, 455, 470, 512],
];

function normalizeSparkline(data: number[]) {
  const max = Math.max(...data);
  return data.map((v) => (v / max) * 100);
}

const deploys = [
  { status: "building", title: "feat: add webhook retry logic", branch: "main", author: "Sarah C.", time: "Now", hash: "a3f8c1d" },
  { status: "success", title: "fix: resolve rate limiter edge case", branch: "main", author: "Alex M.", time: "12m ago", hash: "e7b2f90" },
  { status: "success", title: "chore: upgrade dependencies", branch: "staging", author: "Jordan K.", time: "34m ago", hash: "1c9d4e2" },
  { status: "failed", title: "feat: new onboarding flow", branch: "feature/onboard", author: "Priya R.", time: "1h ago", hash: "8f3a6b7" },
  { status: "success", title: "perf: optimize query planner", branch: "main", author: "Alex M.", time: "2h ago", hash: "5d1c8e3" },
  { status: "success", title: "docs: update API reference", branch: "main", author: "Jordan K.", time: "3h ago", hash: "2a7f9b4" },
  { status: "success", title: "fix: timezone handling in scheduler", branch: "main", author: "Sarah C.", time: "5h ago", hash: "9e4d2c1" },
];

const perfData = [
  { label: "Mon", primary: 82, secondary: 45 },
  { label: "Tue", primary: 94, secondary: 52 },
  { label: "Wed", primary: 67, secondary: 71 },
  { label: "Thu", primary: 88, secondary: 38 },
  { label: "Fri", primary: 96, secondary: 60 },
  { label: "Sat", primary: 43, secondary: 28 },
  { label: "Sun", primary: 52, secondary: 33 },
];

function generateHeatmap() {
  const cells: number[] = [];
  for (let i = 0; i < 182; i++) {
    const r = Math.random();
    if (r < 0.3) cells.push(0);
    else if (r < 0.55) cells.push(1);
    else if (r < 0.75) cells.push(2);
    else if (r < 0.9) cells.push(3);
    else cells.push(4);
  }
  return cells;
}

const feedItems = [
  { icon: "\u{1F680}", text: "<strong>Sarah C.</strong> deployed to production", time: "2m" },
  { icon: "\u{1F500}", text: "<strong>Alex M.</strong> merged PR #482", time: "8m" },
  { icon: "\u{1F41B}", text: "<strong>Priya R.</strong> opened issue #91", time: "15m" },
  { icon: "\u2705", text: "CI passed on <strong>main</strong>", time: "18m" },
  { icon: "\u{1F4AC}", text: "<strong>Jordan K.</strong> commented on PR #479", time: "22m" },
  { icon: "\u{1F4E6}", text: "Package <strong>@flux/sdk</strong> v2.4.0 published", time: "31m" },
];

const navItems = [
  { icon: "\u25C9", label: "Overview", active: true },
  { icon: "\u25C8", label: "Analytics", badge: null },
  { icon: "\u25B2", label: "Deploys", badge: "3" },
  { icon: "\u25C6", label: "Integrations", badge: null },
  { icon: "\u25CE", label: "Monitoring", badge: null },
  { icon: "\u25A1", label: "Databases", badge: null },
];

const navItems2 = [
  { icon: "\u2699", label: "Settings", badge: null },
  { icon: "?", label: "Help & Docs", badge: null },
];

const navRoutes: Record<string, string> = {
  Analytics: "/analytics",
  Deploys: "/deploy",
  Integrations: "/integration",
  Monitoring: "/monitoring",
  Databases: "/databases",
  Settings: "/settings",
  "Help & Docs": "/help",
};

export default function DashboardTest() {
  const router = useRouter();
  const [heatmap] = useState(() => generateHeatmap());
  const [activeNav, setActiveNav] = useState("Overview");
  const [barsAnimated, setBarsAnimated] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setBarsAnimated(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const getGreeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  const getCurrentTime = () => {
    return new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  };

  const [currentTime, setCurrentTime] = useState(getCurrentTime());

  useEffect(() => {
    const interval = setInterval(() => setCurrentTime(getCurrentTime()), 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="db-shell">
      {/* SIDEBAR */}
      <aside className="db-sidebar">
        <div className="db-sidebar-header">
          <div className="db-logo">
            flux<span>.</span>
            <span className="db-logo-badge">Beta</span>
          </div>
        </div>

        <nav className="db-sidebar-nav">
          <div className="db-nav-section">Platform</div>
          {navItems.map((item) => (
            <div
              key={item.label}
              className={`db-nav-item ${activeNav === item.label ? "active" : ""}`}
              onClick={() => {
                if (navRoutes[item.label]) { router.push(navRoutes[item.label]); return; }
                setActiveNav(item.label);
              }}
            >
              <span className="db-nav-icon">{item.icon}</span>
              {item.label}
              {item.badge && <span className="db-nav-badge">{item.badge}</span>}
            </div>
          ))}

          <div className="db-nav-section">Account</div>
          {navItems2.map((item) => (
            <div
              key={item.label}
              className={`db-nav-item ${activeNav === item.label ? "active" : ""}`}
              onClick={() => {
                if (navRoutes[item.label]) { router.push(navRoutes[item.label]); return; }
                setActiveNav(item.label);
              }}
            >
              <span className="db-nav-icon">{item.icon}</span>
              {item.label}
            </div>
          ))}
        </nav>

        <div className="db-sidebar-footer">
          <div className="db-user-card">
            <div className="db-user-avatar">SC</div>
            <div className="db-user-info">
              <div className="db-user-name">Sarah Chen</div>
              <div className="db-user-plan">
                <span className="db-user-plan-dot" />
                Pro Plan
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="db-main">
        {/* TOP BAR */}
        <header className="db-topbar">
          <div className="db-search">
            <span className="db-search-icon">{"\u2315"}</span>
            <input placeholder="Search deploys, logs, settings..." />
            <span className="db-search-shortcut">{"\u2318"}K</span>
          </div>
          <div className="db-topbar-actions">
            <button className="db-topbar-btn" title="Notifications">
              {"\u25C8"}
              <span className="notif-dot" />
            </button>
            <button className="db-topbar-btn" title="Command palette">{"\u2318"}</button>
            <button className="db-deploy-btn">{"\u25B2"} Deploy</button>
          </div>
        </header>

        {/* CONTENT */}
        <div className="db-content">
          {/* GREETING */}
          <div className="db-greeting">
            <h1>
              {getGreeting()}, Sarah <span className="wave">{"\u{1F44B}"}</span>
            </h1>
            <p>
              Here&apos;s what&apos;s happening across your projects today.
              <span className="time-chip">{currentTime}</span>
            </p>
          </div>

          {/* STATS */}
          <div className="db-stats-row">
            {[
              { label: "Deploys Today", value: "18", trend: "+23%", up: true, spark: sparkData[0] },
              { label: "Avg Build Time", value: "34s", trend: "-12%", up: true, spark: sparkData[1] },
              { label: "Uptime", value: "100%", trend: "0.01%", up: true, spark: sparkData[2] },
              { label: "Active Users", value: "512", trend: "+8%", up: true, spark: sparkData[3] },
            ].map((stat, i) => (
              <div key={stat.label} className={`db-stat-card db-stagger-${i + 1}`}>
                <div className="db-stat-header">
                  <span className="db-stat-label">{stat.label}</span>
                  <span className={`db-stat-trend ${stat.up ? "up" : "down"}`}>
                    {stat.up ? "\u2191" : "\u2193"} {stat.trend}
                  </span>
                </div>
                <div className="db-stat-value">{stat.value}</div>
                <div className="db-stat-sparkline">
                  {normalizeSparkline(stat.spark).map((h, j) => (
                    <div
                      key={j}
                      className="db-spark-bar"
                      style={{ height: `${Math.max(h, 8)}%` }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* BENTO GRID */}
          <div className="db-bento">
            {/* DEPLOYS */}
            <div className="db-card db-deploys db-stagger-5">
              <div className="db-card-header">
                <span className="db-card-title">Recent Deploys</span>
                <button className="db-card-action">View all {"\u2192"}</button>
              </div>
              {deploys.map((d, i) => (
                <div key={i} className="db-deploy-item">
                  <div className={`db-deploy-status ${d.status}`} />
                  <div className="db-deploy-content">
                    <div className="db-deploy-title">
                      {d.title}
                      <span className="db-deploy-branch">{d.branch}</span>
                    </div>
                    <div className="db-deploy-meta">
                      {d.author} · {d.hash}
                    </div>
                  </div>
                  <span className="db-deploy-time">{d.time}</span>
                </div>
              ))}
            </div>

            {/* PERFORMANCE */}
            <div className="db-card db-perf db-stagger-6" ref={chartRef}>
              <div className="db-card-header">
                <span className="db-card-title">Build Performance</span>
                <button className="db-card-action">This week {"\u25BE"}</button>
              </div>
              <div className="db-chart-container">
                {perfData.map((row) => (
                  <div key={row.label} className="db-chart-bar-row">
                    <span className="db-chart-label">{row.label}</span>
                    <div className="db-chart-bar-track">
                      <div
                        className="db-chart-bar-fill primary"
                        style={{ width: barsAnimated ? `${row.primary}%` : "0%" }}
                      >
                        {row.primary > 30 && (
                          <span className="db-chart-bar-value">{row.primary}%</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* HEATMAP */}
            <div className="db-card db-heatmap db-stagger-7">
              <div className="db-card-header">
                <span className="db-card-title">Commit Activity</span>
                <button className="db-card-action">26 weeks</button>
              </div>
              <div className="db-heatmap-grid">
                {heatmap.map((level, i) => (
                  <div
                    key={i}
                    className={`db-heatmap-cell ${level > 0 ? `l${level}` : ""}`}
                  />
                ))}
              </div>
              <div className="db-heatmap-legend">
                <span>Less</span>
                {[0, 1, 2, 3, 4].map((l) => (
                  <div
                    key={l}
                    className={`db-heatmap-legend-cell db-heatmap-cell ${l > 0 ? `l${l}` : ""}`}
                  />
                ))}
                <span>More</span>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div className="db-right-col">
              {/* QUICK ACTIONS */}
              <div className="db-card db-stagger-5">
                <div className="db-card-header">
                  <span className="db-card-title">Quick Actions</span>
                </div>
                {[
                  { icon: "\u25B2", iconClass: "green", title: "New Deploy", desc: "Deploy from branch" },
                  { icon: "\u25C8", iconClass: "blue", title: "View Logs", desc: "Real-time log stream" },
                  { icon: "\u25C6", iconClass: "orange", title: "Add Integration", desc: "Connect a service" },
                  { icon: "\u25A1", iconClass: "pink", title: "Invite Member", desc: "Add to your team" },
                ].map((action) => (
                  <div key={action.title} className="db-quick-action">
                    <div className={`db-quick-action-icon ${action.iconClass}`}>
                      {action.icon}
                    </div>
                    <div className="db-quick-action-text">
                      <div className="db-quick-action-title">{action.title}</div>
                      <div className="db-quick-action-desc">{action.desc}</div>
                    </div>
                    <span className="db-quick-action-arrow">{"\u2192"}</span>
                  </div>
                ))}
              </div>

              {/* ENVIRONMENTS */}
              <div className="db-card db-stagger-6">
                <div className="db-card-header">
                  <span className="db-card-title">Environments</span>
                  <button className="db-card-action">Manage {"\u2192"}</button>
                </div>
                {[
                  { name: "Production", status: "live", tag: "v2.4.1", uptime: "99.99%" },
                  { name: "Staging", status: "staging", tag: "v2.5.0-rc.2", uptime: "99.91%" },
                  { name: "Development", status: "dev", tag: "latest", uptime: "98.7%" },
                ].map((env) => (
                  <div key={env.name} className="db-env-row">
                    <div className={`db-env-indicator ${env.status}`} />
                    <span className="db-env-name">{env.name}</span>
                    <span className="db-env-tag">{env.tag}</span>
                    <span className="db-env-uptime">{env.uptime}</span>
                  </div>
                ))}
              </div>

              {/* LIVE FEED */}
              <div className="db-card db-stagger-7">
                <div className="db-card-header">
                  <span className="db-card-title">Live Feed</span>
                  <button className="db-card-action">All activity {"\u2192"}</button>
                </div>
                {feedItems.map((item, i) => (
                  <div key={i} className="db-feed-item">
                    <div className="db-feed-icon">{item.icon}</div>
                    <div
                      className="db-feed-text"
                      dangerouslySetInnerHTML={{ __html: item.text }}
                    />
                    <span className="db-feed-time">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
