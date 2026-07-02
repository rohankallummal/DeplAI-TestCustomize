"use client";

import { useRouter, usePathname } from "next/navigation";
import "./settings.css";
import "./app-pages.css";

const platformNav = [
  { icon: "◉", label: "Overview", route: "/dashboard" },
  { icon: "◈", label: "Analytics", route: "/analytics" },
  { icon: "▲", label: "Deploys", route: "/deploy", badge: "3" },
  { icon: "◆", label: "Integrations", route: "/integration" },
  { icon: "◎", label: "Monitoring", route: "/monitoring" },
  { icon: "□", label: "Databases", route: "/databases" },
];

const accountNav = [
  { icon: "⚙", label: "Settings", route: "/settings" },
  { icon: "?", label: "Help & Docs", route: "/help" },
];

export default function AppShell({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const renderItem = (item: (typeof platformNav)[number]) => (
    <div
      key={item.label}
      className={`st-nav-item ${pathname === item.route ? "active" : ""}`}
      onClick={() => router.push(item.route)}
    >
      <span className="st-nav-icon">{item.icon}</span>
      {item.label}
      {"badge" in item && item.badge && <span className="st-nav-badge">{item.badge}</span>}
    </div>
  );

  return (
    <div className="st-shell">
      {/* SIDEBAR */}
      <aside className="st-sidebar">
        <div className="st-sidebar-header">
          <div className="st-logo" onClick={() => router.push("/dashboard")}>
            flux<span>.</span>
            <span className="st-logo-badge">Beta</span>
          </div>
        </div>

        <nav className="st-sidebar-nav">
          <div className="st-nav-section">Platform</div>
          {platformNav.map(renderItem)}

          <div className="st-nav-section">Account</div>
          {accountNav.map(renderItem)}
        </nav>

        <div className="st-sidebar-footer">
          <div className="st-user-card">
            <div className="st-user-avatar">SC</div>
            <div className="st-user-info">
              <div className="st-user-name">Sarah Chen</div>
              <div className="st-user-plan">
                <span className="st-user-plan-dot" />
                Pro Plan
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN */}
      <div className="st-main">
        <header className="st-topbar">
          <div className="st-topbar-title">
            <div className="st-breadcrumb">
              <a onClick={() => router.push("/dashboard")}>Dashboard</a>
              <span className="st-breadcrumb-sep">/</span>
              <span>{title}</span>
            </div>
          </div>
          <div className="st-topbar-actions">
            <button className="st-topbar-btn" title="Notifications">{"◈"}</button>
            <button className="st-topbar-btn" title="Help" onClick={() => router.push("/help")}>?</button>
          </div>
        </header>

        <div className="st-content">
          <div className="ap-page ap-stack">{children}</div>
        </div>
      </div>
    </div>
  );
}
