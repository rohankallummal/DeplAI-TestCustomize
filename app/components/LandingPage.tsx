"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import "./LandingPage.css";

function useInView(threshold = 0.15): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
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

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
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
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToDashboard = () => router.push("/dashboard");

  return (
    <>
      <div className="landing-root">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-logo">flux<span>.</span></div>
          <div className="nav-links">
            <a>Product</a>
            <a>Pricing</a>
            <a>Docs</a>
            <a>Blog</a>
            <a className="nav-cta" onClick={goToDashboard}>Get Started</a>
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
            <button className="btn-primary" onClick={goToDashboard}>Start for Free</button>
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
            <button className="btn-primary" onClick={goToDashboard}>Get Started — It's Free</button>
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