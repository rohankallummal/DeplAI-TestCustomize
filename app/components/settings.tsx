"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./settings.css";

const sidebarPlatformNav = [
  { icon: "\u25C9", label: "Overview", route: "/dashboard" },
  { icon: "\u25C8", label: "Analytics", route: "/dashboard" },
  { icon: "\u25B2", label: "Deploys", badge: "3", route: "/dashboard" },
  { icon: "\u25C6", label: "Integrations", route: "/dashboard" },
  { icon: "\u25CE", label: "Monitoring", route: "/dashboard" },
  { icon: "\u25A1", label: "Databases", route: "/dashboard" },
];

const sidebarAccountNav = [
  { icon: "\u2699", label: "Settings", route: "/settings" },
  { icon: "?", label: "Help & Docs", route: "/dashboard" },
];

const settingsTabs = ["Profile", "Account", "Notifications", "API Keys", "Security", "Danger Zone"];

const apiKeys = [
  { name: "Production API Key", value: "flx_prod_••••••••••••a8f3", created: "Mar 12, 2026", status: "active" },
  { name: "Staging API Key", value: "flx_stg_••••••••••••d2c1", created: "Jan 8, 2026", status: "active" },
  { name: "Legacy Key (deprecated)", value: "flx_v1_••••••••••••7b90", created: "Oct 2, 2025", status: "revoked" },
];

const sessions = [
  { icon: "\u{1F4BB}", name: "MacBook Pro 16\"", location: "San Francisco, CA", time: "Active now", current: true },
  { icon: "\u{1F5A5}", name: "Chrome on Windows", location: "New York, NY", time: "2 hours ago", current: false },
  { icon: "\u{1F4F1}", name: "Flux iOS App", location: "San Francisco, CA", time: "Yesterday", current: false },
];

export default function Settings() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Profile");

  const [toggles, setToggles] = useState({
    emailDeploy: true,
    emailFail: true,
    emailWeekly: false,
    slackDeploy: true,
    slackFail: true,
    pushMobile: false,
    twoFactor: true,
    sessionAlerts: true,
  });

  const toggle = (key: keyof typeof toggles) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSidebarNav = (route: string) => {
    router.push(route);
  };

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
          {sidebarPlatformNav.map((item) => (
            <div
              key={item.label}
              className="st-nav-item"
              onClick={() => handleSidebarNav(item.route)}
            >
              <span className="st-nav-icon">{item.icon}</span>
              {item.label}
              {"badge" in item && item.badge && <span className="st-nav-badge">{item.badge}</span>}
            </div>
          ))}

          <div className="st-nav-section">Account</div>
          {sidebarAccountNav.map((item) => (
            <div
              key={item.label}
              className={`st-nav-item ${item.label === "Settings" ? "active" : ""}`}
              onClick={() => handleSidebarNav(item.route)}
            >
              <span className="st-nav-icon">{item.icon}</span>
              {item.label}
            </div>
          ))}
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
        {/* TOP BAR */}
        <header className="st-topbar">
          <div className="st-topbar-title">
            <div className="st-breadcrumb">
              <a onClick={() => router.push("/dashboard")}>Dashboard</a>
              <span className="st-breadcrumb-sep">/</span>
              <span>Settings</span>
            </div>
          </div>
          <div className="st-topbar-actions">
            <button className="st-topbar-btn" title="Help">?</button>
          </div>
        </header>

        {/* CONTENT */}
        <div className="st-content">
          <div className="st-layout">
            {/* SETTINGS TABS */}
            <div className="st-tabs">
              {settingsTabs.map((tab) => (
                <div
                  key={tab}
                  className={`st-tab ${activeTab === tab ? "active" : ""}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </div>
              ))}
            </div>

            {/* SETTINGS PANEL */}
            <div className="st-panel" key={activeTab}>

              {/* ===== PROFILE ===== */}
              {activeTab === "Profile" && (
                <>
                  <div className="st-section">
                    <div className="st-avatar-section">
                      <div className="st-avatar-large">SC</div>
                      <div className="st-avatar-actions">
                        <div className="st-avatar-name">Sarah Chen</div>
                        <div className="st-avatar-email">sarah.chen@waveform.io</div>
                        <div className="st-avatar-btns">
                          <button className="st-btn st-btn-sm">Upload Photo</button>
                          <button className="st-btn st-btn-sm">Remove</button>
                        </div>
                      </div>
                    </div>
                    <div className="st-input-row">
                      <div className="st-field">
                        <label className="st-label">First Name</label>
                        <input className="st-input" defaultValue="Sarah" />
                      </div>
                      <div className="st-field">
                        <label className="st-label">Last Name</label>
                        <input className="st-input" defaultValue="Chen" />
                      </div>
                    </div>
                    <div className="st-field">
                      <label className="st-label">Email</label>
                      <input className="st-input" defaultValue="sarah.chen@waveform.io" />
                    </div>
                    <div className="st-field">
                      <label className="st-label">Role</label>
                      <select className="st-select" defaultValue="admin">
                        <option value="admin">Admin</option>
                        <option value="developer">Developer</option>
                        <option value="viewer">Viewer</option>
                      </select>
                    </div>
                    <div className="st-section-actions">
                      <button className="st-btn">Cancel</button>
                      <button className="st-btn st-btn-primary">Save Changes</button>
                    </div>
                  </div>

                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Appearance</div>
                        <div className="st-section-desc">Customize how Flux looks for you.</div>
                      </div>
                    </div>
                    <div className="st-field">
                      <label className="st-label">Theme</label>
                      <select className="st-select" defaultValue="dark">
                        <option value="dark">Dark</option>
                        <option value="light">Light</option>
                        <option value="system">System</option>
                      </select>
                    </div>
                    <div className="st-field">
                      <label className="st-label">Timezone</label>
                      <select className="st-select" defaultValue="pt">
                        <option value="pt">Pacific Time (PT)</option>
                        <option value="et">Eastern Time (ET)</option>
                        <option value="utc">UTC</option>
                        <option value="cet">Central European Time (CET)</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {/* ===== ACCOUNT ===== */}
              {activeTab === "Account" && (
                <>
                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Current Plan</div>
                        <div className="st-section-desc">Manage your subscription and billing.</div>
                      </div>
                    </div>
                    <div className="st-plan-card">
                      <div className="st-plan-info">
                        <div className="st-plan-name">
                          Pro Plan
                          <span className="st-plan-tag">Active</span>
                        </div>
                        <div className="st-plan-detail">$29/mo &middot; Billed monthly &middot; Renews Apr 28, 2026</div>
                      </div>
                      <button className="st-btn">Manage Billing</button>
                    </div>

                    <div className="st-usage">
                      <div className="st-usage-header">
                        <span className="st-usage-label">Build Minutes</span>
                        <span className="st-usage-value">2,847 / 5,000</span>
                      </div>
                      <div className="st-usage-track">
                        <div className="st-usage-fill" style={{ width: "57%" }} />
                      </div>
                    </div>
                    <div className="st-usage">
                      <div className="st-usage-header">
                        <span className="st-usage-label">Bandwidth</span>
                        <span className="st-usage-value">18.4 GB / 100 GB</span>
                      </div>
                      <div className="st-usage-track">
                        <div className="st-usage-fill" style={{ width: "18%" }} />
                      </div>
                    </div>
                    <div className="st-usage">
                      <div className="st-usage-header">
                        <span className="st-usage-label">Team Members</span>
                        <span className="st-usage-value">7 / 15</span>
                      </div>
                      <div className="st-usage-track">
                        <div className="st-usage-fill" style={{ width: "47%" }} />
                      </div>
                    </div>
                  </div>

                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Invoices</div>
                        <div className="st-section-desc">Download past invoices and receipts.</div>
                      </div>
                    </div>
                    {["March 2026", "February 2026", "January 2026"].map((month) => (
                      <div key={month} className="st-toggle-row">
                        <div className="st-toggle-text">
                          <div className="st-toggle-label">{month}</div>
                          <div className="st-toggle-desc">Pro Plan &middot; $29.00</div>
                        </div>
                        <button className="st-btn st-btn-sm">Download</button>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* ===== NOTIFICATIONS ===== */}
              {activeTab === "Notifications" && (
                <>
                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Email Notifications</div>
                        <div className="st-section-desc">Choose what emails you receive.</div>
                      </div>
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Deploy Notifications</div>
                        <div className="st-toggle-desc">Get notified when a deploy completes successfully.</div>
                      </div>
                      <button className={`st-toggle ${toggles.emailDeploy ? "on" : ""}`} onClick={() => toggle("emailDeploy")} />
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Failure Alerts</div>
                        <div className="st-toggle-desc">Receive an email when a build or deploy fails.</div>
                      </div>
                      <button className={`st-toggle ${toggles.emailFail ? "on" : ""}`} onClick={() => toggle("emailFail")} />
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Weekly Digest</div>
                        <div className="st-toggle-desc">A summary of your team&apos;s activity, sent every Monday.</div>
                      </div>
                      <button className={`st-toggle ${toggles.emailWeekly ? "on" : ""}`} onClick={() => toggle("emailWeekly")} />
                    </div>
                  </div>

                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Slack Integration</div>
                        <div className="st-section-desc">Send notifications to your Slack workspace.</div>
                      </div>
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Deploy Events</div>
                        <div className="st-toggle-desc">Post to #deploys when builds ship.</div>
                      </div>
                      <button className={`st-toggle ${toggles.slackDeploy ? "on" : ""}`} onClick={() => toggle("slackDeploy")} />
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Failure Alerts</div>
                        <div className="st-toggle-desc">Post to #alerts on build or deploy failures.</div>
                      </div>
                      <button className={`st-toggle ${toggles.slackFail ? "on" : ""}`} onClick={() => toggle("slackFail")} />
                    </div>
                  </div>

                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Push Notifications</div>
                        <div className="st-section-desc">Notifications on your mobile device.</div>
                      </div>
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Mobile Push</div>
                        <div className="st-toggle-desc">Receive push notifications on the Flux mobile app.</div>
                      </div>
                      <button className={`st-toggle ${toggles.pushMobile ? "on" : ""}`} onClick={() => toggle("pushMobile")} />
                    </div>
                  </div>
                </>
              )}

              {/* ===== API KEYS ===== */}
              {activeTab === "API Keys" && (
                <>
                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">API Keys</div>
                        <div className="st-section-desc">Manage keys for programmatic access to your projects.</div>
                      </div>
                      <button className="st-btn st-btn-primary st-btn-sm">+ New Key</button>
                    </div>
                    {apiKeys.map((key) => (
                      <div key={key.name} className="st-key-row">
                        <div className={`st-key-dot ${key.status}`} />
                        <div className="st-key-info">
                          <div className="st-key-name">{key.name}</div>
                          <div className="st-key-value">{key.value}</div>
                        </div>
                        <div className="st-key-meta">{key.created}</div>
                        {key.status === "active" ? (
                          <button className="st-btn st-btn-sm st-btn-danger">Revoke</button>
                        ) : (
                          <button className="st-btn st-btn-sm" disabled style={{ opacity: 0.4 }}>Revoked</button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Webhooks</div>
                        <div className="st-section-desc">Receive HTTP callbacks for deploy and build events.</div>
                      </div>
                      <button className="st-btn st-btn-sm">+ Add Webhook</button>
                    </div>
                    <div className="st-field">
                      <label className="st-label">Endpoint URL</label>
                      <input className="st-input mono" placeholder="https://your-app.com/webhooks/flux" />
                    </div>
                    <div className="st-field">
                      <label className="st-label">Secret</label>
                      <input className="st-input mono" placeholder="whsec_••••••••••••" />
                    </div>
                  </div>
                </>
              )}

              {/* ===== SECURITY ===== */}
              {activeTab === "Security" && (
                <>
                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Two-Factor Authentication</div>
                        <div className="st-section-desc">Add an extra layer of security to your account.</div>
                      </div>
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Enable 2FA</div>
                        <div className="st-toggle-desc">Use an authenticator app to generate one-time codes.</div>
                      </div>
                      <button className={`st-toggle ${toggles.twoFactor ? "on" : ""}`} onClick={() => toggle("twoFactor")} />
                    </div>
                    <div className="st-toggle-row">
                      <div className="st-toggle-text">
                        <div className="st-toggle-label">Login Alerts</div>
                        <div className="st-toggle-desc">Get notified when a new device signs in to your account.</div>
                      </div>
                      <button className={`st-toggle ${toggles.sessionAlerts ? "on" : ""}`} onClick={() => toggle("sessionAlerts")} />
                    </div>
                  </div>

                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Password</div>
                        <div className="st-section-desc">Update your password regularly to keep your account secure.</div>
                      </div>
                    </div>
                    <div className="st-field">
                      <label className="st-label">Current Password</label>
                      <input className="st-input" type="password" placeholder="Enter current password" />
                    </div>
                    <div className="st-input-row">
                      <div className="st-field">
                        <label className="st-label">New Password</label>
                        <input className="st-input" type="password" placeholder="Enter new password" />
                      </div>
                      <div className="st-field">
                        <label className="st-label">Confirm Password</label>
                        <input className="st-input" type="password" placeholder="Confirm new password" />
                      </div>
                    </div>
                    <div className="st-section-actions">
                      <button className="st-btn st-btn-primary">Update Password</button>
                    </div>
                  </div>

                  <div className="st-section">
                    <div className="st-section-header">
                      <div>
                        <div className="st-section-title">Active Sessions</div>
                        <div className="st-section-desc">Manage devices where you&apos;re currently signed in.</div>
                      </div>
                    </div>
                    {sessions.map((s) => (
                      <div key={s.name} className="st-session-row">
                        <div className="st-session-icon">{s.icon}</div>
                        <div className="st-session-info">
                          <div className="st-session-name">
                            {s.name}
                            {s.current && <span className="st-session-current">Current</span>}
                          </div>
                          <div className="st-session-meta">{s.location} &middot; {s.time}</div>
                        </div>
                        {!s.current && <button className="st-btn st-btn-sm st-btn-danger">Revoke</button>}
                      </div>
                    ))}
                  </div>
                </>
              )}

              {/* ===== DANGER ZONE ===== */}
              {activeTab === "Danger Zone" && (
                <div className="st-section st-danger-zone">
                  <div className="st-section-header">
                    <div>
                      <div className="st-section-title">Danger Zone</div>
                      <div className="st-section-desc">Irreversible actions. Proceed with extreme caution.</div>
                    </div>
                  </div>
                  <div className="st-danger-item">
                    <div className="st-danger-text">
                      <h4>Transfer Ownership</h4>
                      <p>Transfer this project to another team member.</p>
                    </div>
                    <button className="st-btn st-btn-danger st-btn-sm">Transfer</button>
                  </div>
                  <div className="st-danger-item">
                    <div className="st-danger-text">
                      <h4>Delete All Deploys</h4>
                      <p>Permanently remove all deploy history and artifacts.</p>
                    </div>
                    <button className="st-btn st-btn-danger st-btn-sm">Delete Deploys</button>
                  </div>
                  <div className="st-danger-item">
                    <div className="st-danger-text">
                      <h4>Delete Account</h4>
                      <p>Permanently delete your account, all projects, and data. This cannot be undone.</p>
                    </div>
                    <button className="st-btn st-btn-danger st-btn-sm">Delete Account</button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
