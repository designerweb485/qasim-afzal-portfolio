import { useEffect, useRef } from "react";

const services = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>
      </svg>
    ),
    title: "Full-Stack SaaS Development",
    desc: "End-to-end SaaS platforms built for scale — from auth and billing to dashboards and analytics.",
    outcomes: ["Multi-tenant architecture", "Stripe billing integration", "Role-based access control"],
    accent: "violet",
    tag: "SAAS",
    glow: "hover:shadow-violet-500/10",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
      </svg>
    ),
    title: "AI Integration & Automation",
    desc: "Embed ChatGPT, OpenAI, and custom AI pipelines into your product to automate workflows and unlock intelligence.",
    outcomes: ["ChatGPT API integration", "Automated pipelines", "Custom AI workflows"],
    accent: "cyan",
    tag: "AI",
    glow: "hover:shadow-cyan-500/10",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M18 20V10"/><path d="M12 20V4"/><path d="M6 20v-6"/>
      </svg>
    ),
    title: "API Development & Integrations",
    desc: "Rock-solid REST and GraphQL APIs. Third-party integrations that are reliable, documented, and maintainable.",
    outcomes: ["REST & GraphQL APIs", "Third-party connectors", "Webhook systems"],
    accent: "emerald",
    tag: "BACKEND",
    glow: "hover:shadow-emerald-500/10",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: "React, Next.js & Angular",
    desc: "High-performance frontend applications with modern DX, SSR/SSG, and pixel-perfect UIs that convert.",
    outcomes: ["Server-side rendering", "Core Web Vitals optimized", "Component libraries"],
    accent: "blue",
    tag: "FRONTEND",
    glow: "hover:shadow-blue-500/10",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M14.5 10c-.83 0-1.5-.67-1.5-1.5v-5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5z"/>
        <path d="M20.5 10H19V8.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z"/>
        <path d="M9.5 14c.83 0 1.5.67 1.5 1.5v5c0 .83-.67 1.5-1.5 1.5S8 21.33 8 20.5v-5c0-.83.67-1.5 1.5-1.5z"/>
        <path d="M3.5 14H5v1.5c0 .83-.67 1.5-1.5 1.5S2 16.33 2 15.5 2.67 14 3.5 14z"/>
        <path d="M14 14.5c0-.83.67-1.5 1.5-1.5h5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-5c-.83 0-1.5-.67-1.5-1.5z"/>
        <path d="M15.5 19H14v1.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5-.67-1.5-1.5-1.5z"/>
        <path d="M10 9.5C10 8.67 9.33 8 8.5 8h-5C2.67 8 2 8.67 2 9.5S2.67 11 3.5 11h5c.83 0 1.5-.67 1.5-1.5z"/>
        <path d="M8.5 5H10V3.5C10 2.67 9.33 2 8.5 2S7 2.67 7 3.5 7.67 5 8.5 5z"/>
      </svg>
    ),
    title: "Laravel & Vue.js Development",
    desc: "Robust backend systems and full-stack Laravel applications. Clean, tested, and ready for production traffic.",
    outcomes: ["Laravel APIs & backends", "Vue.js SPAs", "Database design"],
    accent: "pink",
    tag: "LARAVEL",
    glow: "hover:shadow-pink-500/10",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: "Performance Optimization",
    desc: "Slow app? I diagnose and fix. Lighthouse scores, query optimization, bundle sizes — all measurable improvements.",
    outcomes: ["40%+ speed improvements", "Database query tuning", "CDN & caching setup"],
    accent: "orange",
    tag: "PERFORMANCE",
    glow: "hover:shadow-orange-500/10",
  },
];

const accentMap: Record<string, { border: string; text: string; bg: string; dot: string }> = {
  violet: { border: "border-violet-500/30", text: "text-violet-400", bg: "bg-violet-500/10", dot: "bg-violet-400" },
  cyan: { border: "border-cyan-500/30", text: "text-cyan-400", bg: "bg-cyan-500/10", dot: "bg-cyan-400" },
  emerald: { border: "border-emerald-500/30", text: "text-emerald-400", bg: "bg-emerald-500/10", dot: "bg-emerald-400" },
  blue: { border: "border-blue-500/30", text: "text-blue-400", bg: "bg-blue-500/10", dot: "bg-blue-400" },
  pink: { border: "border-pink-500/30", text: "text-pink-400", bg: "bg-pink-500/10", dot: "bg-pink-400" },
  orange: { border: "border-orange-500/30", text: "text-orange-400", bg: "bg-orange-500/10", dot: "bg-orange-400" },
};

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-cyan-500/5 top-0 left-[-100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4 inline-flex">
            <span className="dot-pulse bg-violet-400" />
            Services
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            What I{" "}
            <span className="gradient-text-violet">build for you</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Premium engineering services, not generic freelancing. Every engagement is outcome-driven.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => {
            const a = accentMap[s.accent];
            return (
              <div
                key={i}
                className={`fade-in card-glow group relative rounded-2xl bg-[#0f0f1a] border border-white/6 p-6 flex flex-col ${s.glow} hover:shadow-2xl transition-all duration-300`}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-11 h-11 rounded-xl ${a.bg} border ${a.border} flex items-center justify-center ${a.text}`}>
                    {s.icon}
                  </div>
                  <span className={`badge-pill border text-[10px] ${a.bg} ${a.border} ${a.text}`}>
                    {s.tag}
                  </span>
                </div>

                {/* Title + desc */}
                <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-violet-200 transition-colors">
                  {s.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>

                {/* Outcomes */}
                <div className="space-y-2">
                  {s.outcomes.map((o, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-slate-400">
                      <span className={`w-1.5 h-1.5 rounded-full ${a.dot} flex-shrink-0`} />
                      {o}
                    </div>
                  ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-5 pt-5 border-t border-white/5">
                  <a
                    href="#contact"
                    className={`flex items-center gap-1.5 text-sm font-medium ${a.text} hover:opacity-80 transition-opacity`}
                  >
                    Get started
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
