import { useEffect, useRef } from "react";

const problems = [
  {
    icon: "⚡",
    title: "Slow Web Applications",
    desc: "Performance bottlenecks killing conversions? I diagnose and resolve render-blocking, query, and infra issues.",
    tag: "PERFORMANCE",
    tagColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  },
  {
    icon: "🚀",
    title: "SaaS MVP Development",
    desc: "Need to ship fast without sacrificing quality? I build production-ready MVPs in weeks, not months.",
    tag: "SAAS",
    tagColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  },
  {
    icon: "🤖",
    title: "AI Integration Challenges",
    desc: "Struggling to embed AI into your product? I integrate OpenAI, automation pipelines, and custom AI workflows.",
    tag: "AI",
    tagColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  },
  {
    icon: "🔗",
    title: "Complex API Integrations",
    desc: "Third-party APIs not playing nice? I build reliable, fault-tolerant integration layers.",
    tag: "BACKEND",
    tagColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
  {
    icon: "🏗️",
    title: "Legacy System Modernization",
    desc: "Old codebase holding you back? I modernize and migrate without breaking what's working.",
    tag: "MIGRATION",
    tagColor: "text-pink-400 bg-pink-400/10 border-pink-400/20",
  },
  {
    icon: "🗄️",
    title: "Database Optimization",
    desc: "Slow queries causing timeouts? I optimize schemas, indexes, and queries for millions of records.",
    tag: "DATABASE",
    tagColor: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  },
  {
    icon: "🔥",
    title: "Production Troubleshooting",
    desc: "Fires burning in prod? I diagnose and fix critical issues fast — with minimal downtime.",
    tag: "DEVOPS",
    tagColor: "text-red-400 bg-red-400/10 border-red-400/20",
  },
  {
    icon: "📊",
    title: "Performance Bottlenecks",
    desc: "App crumbling under load? I architect scalable solutions that grow with your user base.",
    tag: "SCALE",
    tagColor: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  },
];

export default function Problems() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="problems" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="orb w-[400px] h-[400px] bg-violet-600/6 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-4 inline-flex">
            <span className="dot-pulse bg-orange-400" />
            Problems I Solve
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Recognize your{" "}
            <span className="gradient-text-violet">challenges?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            If any of these sound familiar, you're in the right place. I turn these problems into solved checkboxes.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map((p, i) => (
            <div
              key={i}
              className="fade-in card-glow group relative rounded-xl bg-[#0f0f1a] border border-white/6 p-5 cursor-default"
              style={{ transitionDelay: `${i * 0.05}s` }}
            >
              {/* Icon + tag */}
              <div className="flex items-start justify-between mb-4">
                <div className="text-2xl">{p.icon}</div>
                <span className={`badge-pill border text-[10px] ${p.tagColor}`}>{p.tag}</span>
              </div>

              {/* Content */}
              <h3 className="font-display font-bold text-white text-base mb-2 group-hover:text-violet-300 transition-colors">
                {p.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>

              {/* Hover indicator */}
              <div className="mt-4 flex items-center gap-1 text-violet-400 text-xs font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
                I can help with this
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 fade-in text-center">
          <p className="text-slate-500 text-sm mb-4">Not seeing your specific problem?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors"
          >
            Let's discuss your situation
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
