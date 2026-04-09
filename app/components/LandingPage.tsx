"use client";

import { useState, useEffect, useRef } from "react";

const FONTS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,400;0,500;1,400&display=swap');
`;

const css = `
  ${FONTS}
  :root {
    --bg: #0a0a0c;
    --fg: #f0ece4;
    --accent: #c8ff2e;
    --muted: #6b6b78;
    --card-bg: #131318;
    --card-border: #1e1e26;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  body, html {
    background: var(--bg);
    color: var(--fg);
    font-family: 'DM Sans', sans-serif;
    scroll-behavior: smooth;
    overflow-x: hidden;
  }

  .landing-root {
    min-height: 100vh;
    background: var(--bg);
    position: relative;
  }

  /* NAV */
  .nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 24px 48px;
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(10, 10, 12, 0.85);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--card-border);
  }
  .nav-logo {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 22px;
    letter-spacing: -0.5px;
    color: var(--fg);
  }
  .nav-logo span { color: var(--accent); }
  .nav-links { display: flex; gap: 32px; align-items: center; }
  .nav-links a {
    color: var(--muted);
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: color 0.2s;
    cursor: pointer;
  }
  .nav-links a:hover { color: var(--fg); }
  .nav-cta {
    background: var(--accent) !important;
    color: var(--bg) !important;
    padding: 10px 24px !important;
    border-radius: 8px;
    font-weight: 600 !important;
    font-size: 14px !important;
    transition: transform 0.2s, box-shadow 0.2s !important;
  }
  .nav-cta:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 24px rgba(200, 255, 46, 0.25);
  }

  /* HERO */
  .hero {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 100px 48px 80px;
    position: relative;
  }
  .hero-glow {
    position: absolute;
    top: -120px;
    left: 50%;
    transform: translateX(-50%);
    width: 700px;
    height: 500px;
    background: radial-gradient(ellipse, rgba(200, 255, 46, 0.06) 0%, transparent 70%);
    pointer-events: none;
  }
  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 100px;
    padding: 8px 20px;
    font-size: 13px;
    color: var(--muted);
    margin-bottom: 32px;
    animation: fadeUp 0.6s ease both;
  }
  .hero-badge-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--accent);
    animation: pulse 2s ease infinite;
  }
  .hero h1 {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: clamp(42px, 6vw, 80px);
    line-height: 1.05;
    letter-spacing: -2px;
    max-width: 800px;
    animation: fadeUp 0.6s ease 0.1s both;
  }
  .hero h1 .accent { color: var(--accent); }
  .hero p {
    color: var(--muted);
    font-size: 18px;
    line-height: 1.7;
    max-width: 520px;
    margin-top: 24px;
    animation: fadeUp 0.6s ease 0.2s both;
  }
  .hero-actions {
    display: flex;
    gap: 16px;
    margin-top: 40px;
    animation: fadeUp 0.6s ease 0.3s both;
  }
  .btn-primary {
    background: var(--accent);
    color: var(--bg);
    padding: 14px 36px;
    border-radius: 10px;
    font-weight: 700;
    font-size: 15px;
    border: none;
    cursor: pointer;
    font-family: 'Syne', sans-serif;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 32px rgba(200, 255, 46, 0.3);
  }
  .btn-secondary {
    background: transparent;
    color: var(--fg);
    padding: 14px 36px;
    border-radius: 10px;
    font-weight: 600;
    font-size: 15px;
    border: 1px solid var(--card-border);
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    transition: border-color 0.2s, background 0.2s;
  }
  .btn-secondary:hover {
    border-color: var(--muted);
    background: var(--card-bg);
  }

  /* LOGOS */
  .logos {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 48px;
    padding: 60px 48px;
    opacity: 0.4;
    flex-wrap: wrap;
  }
  .logos span {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 16px;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: var(--muted);
  }

  /* FEATURES */
  .features {
    padding: 80px 48px;
    max-width: 1100px;
    margin: 0 auto;
  }
  .section-label {
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 3px;
    color: var(--accent);
    font-weight: 600;
    margin-bottom: 16px;
    text-align: center;
  }
  .section-title {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: clamp(28px, 4vw, 44px);
    text-align: center;
    letter-spacing: -1px;
    margin-bottom: 56px;
  }
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }
  .feature-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 16px;
    padding: 36px 28px;
    transition: border-color 0.3s, transform 0.3s;
    cursor: default;
  }
  .feature-card:hover {
    border-color: var(--accent);
    transform: translateY(-4px);
  }
  .feature-icon {
    width: 44px; height: 44px;
    border-radius: 12px;
    background: rgba(200, 255, 46, 0.08);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 20px;
    margin-bottom: 20px;
  }
  .feature-card h3 {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 18px;
    margin-bottom: 10px;
  }
  .feature-card p {
    color: var(--muted);
    font-size: 14px;
    line-height: 1.7;
  }

  /* STATS */
  .stats {
    display: flex;
    justify-content: center;
    gap: 80px;
    padding: 60px 48px;
    border-top: 1px solid var(--card-border);
    border-bottom: 1px solid var(--card-border);
    margin: 40px 0;
    flex-wrap: wrap;
  }
  .stat { text-align: center; }
  .stat-num {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 48px;
    letter-spacing: -2px;
    color: var(--accent);
  }
  .stat-label {
    color: var(--muted);
    font-size: 14px;
    margin-top: 4px;
  }

  /* TESTIMONIAL */
  .testimonial {
    max-width: 700px;
    margin: 0 auto;
    padding: 80px 48px;
    text-align: center;
  }
  .testimonial blockquote {
    font-family: 'DM Sans', sans-serif;
    font-style: italic;
    font-size: 22px;
    line-height: 1.7;
    color: var(--fg);
    margin-bottom: 24px;
  }
  .testimonial-author {
    color: var(--muted);
    font-size: 14px;
  }
  .testimonial-author strong {
    color: var(--fg);
    font-weight: 600;
  }

  /* CTA */
  .cta-section {
    text-align: center;
    padding: 80px 48px 100px;
    position: relative;
  }
  .cta-section .cta-glow {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 600px;
    height: 400px;
    background: radial-gradient(ellipse, rgba(200, 255, 46, 0.05) 0%, transparent 70%);
    pointer-events: none;
  }
  .cta-section h2 {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: clamp(28px, 4vw, 48px);
    letter-spacing: -1px;
    margin-bottom: 16px;
  }
  .cta-section p {
    color: var(--muted);
    font-size: 16px;
    margin-bottom: 36px;
  }

  /* FOOTER */
  .footer {
    border-top: 1px solid var(--card-border);
    padding: 40px 48px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 16px;
  }
  .footer-copy { color: var(--muted); font-size: 13px; }
  .footer-links { display: flex; gap: 24px; }
  .footer-links a {
    color: var(--muted);
    text-decoration: none;
    font-size: 13px;
    cursor: pointer;
  }
  .footer-links a:hover { color: var(--fg); }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  .fade-in {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .fade-in.visible {
    opacity: 1;
    transform: translateY(0);
  }

  @media (max-width: 768px) {
    .nav { padding: 16px 24px; }
    .nav-links a:not(.nav-cta) { display: none; }
    .hero { padding: 60px 24px 60px; }
    .features { padding: 60px 24px; }
    .features-grid { grid-template-columns: 1fr; }
    .stats { gap: 40px; padding: 40px 24px; }
    .testimonial { padding: 60px 24px; }
    .cta-section { padding: 60px 24px 80px; }
    .footer { padding: 32px 24px; flex-direction: column; text-align: center; }
    .hero-actions { flex-direction: column; width: 100%; max-width: 320px; }
    .btn-primary, .btn-secondary { width: 100%; text-align: center; }
  }
`;

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function FadeIn({ children, delay = 0, className = "" }) {
  const [ref, visible] = useInView();
  return (
    <div
      ref={ref}
      className={`fade-in ${visible ? "visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

const features = [
  { icon: "⚡", title: "Blazing Fast", desc: "Sub-second load times with edge-first architecture and intelligent caching at every layer." },
  { icon: "🔒", title: "Secure by Default", desc: "Enterprise-grade security baked in. SOC 2 compliant with end-to-end encryption." },
  { icon: "📊", title: "Real-time Analytics", desc: "Live dashboards that surface the metrics that matter, right when you need them." },
  { icon: "🔗", title: "Seamless Integrations", desc: "Connect with 200+ tools your team already uses. Setup takes minutes, not weeks." },
  { icon: "🤖", title: "AI-Powered Workflows", desc: "Automate repetitive work with intelligent agents that learn your team's patterns." },
  { icon: "🌍", title: "Global Scale", desc: "Deploy across 40+ regions. Your users get a fast experience no matter where they are." },
];

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <style>{css}</style>
      <div className="landing-root">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo">flux<span>.</span></div>
          <div className="nav-links">
            <a>Product</a>
            <a>Pricing</a>
            <a>Docs</a>
            <a>Blog</a>
            <a className="nav-cta">Get Started</a>
          </div>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-glow" />
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Now in public beta
          </div>
          <h1>
            Ship faster.<br />
            <span className="accent">Scale smarter.</span>
          </h1>
          <p>
            The modern platform for teams that build. From prototype to production in record time — with tools that grow alongside you.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Start for Free</button>
            <button className="btn-secondary">Watch Demo →</button>
          </div>
        </section>

        {/* LOGOS */}
        <div className="logos">
          {["VERCEL", "STRIPE", "LINEAR", "NOTION", "FIGMA"].map((l) => (
            <span key={l}>{l}</span>
          ))}
        </div>

        {/* FEATURES */}
        <section className="features">
          <FadeIn>
            <div className="section-label">Features</div>
            <h2 className="section-title">Everything you need, nothing you don't</h2>
          </FadeIn>
          <div className="features-grid">
            {features.map((f, i) => (
              <FadeIn key={f.title} delay={i * 80}>
                <div className="feature-card">
                  <div className="feature-icon">{f.icon}</div>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* STATS */}
        <FadeIn>
          <div className="stats">
            {[
              ["10K+", "Teams shipping"],
              ["99.99%", "Uptime SLA"],
              ["<50ms", "Avg latency"],
              ["4.9★", "G2 rating"],
            ].map(([num, label]) => (
              <div className="stat" key={label}>
                <div className="stat-num">{num}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* TESTIMONIAL */}
        <FadeIn>
          <div className="testimonial">
            <blockquote>
              "Flux cut our deploy time by 80%. We went from dreading releases to shipping multiple times a day — and actually enjoying it."
            </blockquote>
            <div className="testimonial-author">
              <strong>Sarah Chen</strong> · CTO at Waveform
            </div>
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn>
          <section className="cta-section">
            <div className="cta-glow" />
            <h2>Ready to build?</h2>
            <p>Join 10,000+ teams already shipping with Flux.</p>
            <button className="btn-primary">Get Started — It's Free</button>
          </section>
        </FadeIn>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-copy">© 2026 Flux. All rights reserved.</div>
          <div className="footer-links">
            <a>Privacy</a>
            <a>Terms</a>
            <a>Twitter</a>
            <a>GitHub</a>
          </div>
        </footer>
      </div>
    </>
  );
}