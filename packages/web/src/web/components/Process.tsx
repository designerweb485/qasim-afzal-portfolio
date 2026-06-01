import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Discovery",
    desc: "We start with a 30-min call to understand your goals, constraints, and vision. No sales pitch — just honest scoping.",
    duration: "Day 1",
    tag: "FREE CALL",
    tagColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: "🔍",
    deliverable: "Project brief & scope",
  },
  {
    number: "02",
    title: "Planning",
    desc: "Technical architecture, feature breakdown, timeline, and cost estimate — all documented and agreed before any code.",
    duration: "Days 2–3",
    tag: "PLANNING",
    tagColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    icon: "📋",
    deliverable: "Technical spec & roadmap",
  },
  {
    number: "03",
    title: "Development",
    desc: "Iterative builds with weekly demos. You're never left in the dark. Code is clean, tested, and ready to review at any point.",
    duration: "Week 1–N",
    tag: "IN PROGRESS",
    tagColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    icon: "⚙️",
    deliverable: "Working software, weekly",
  },
  {
    number: "04",
    title: "Testing",
    desc: "End-to-end testing, edge case coverage, performance profiling, and security review before anything hits production.",
    duration: "Final week",
    tag: "QA",
    tagColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    icon: "🧪",
    deliverable: "Test reports & sign-off",
  },
  {
    number: "05",
    title: "Deployment",
    desc: "Zero-downtime deployment to AWS/Vercel/your infra with monitoring, rollback plan, and post-launch support included.",
    duration: "Launch day",
    tag: "LIVE",
    tagColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    icon: "🚀",
    deliverable: "Live product + handoff docs",
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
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
    <section id="process" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="orb w-[400px] h-[400px] bg-violet-600/5 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4 inline-flex">
            <span className="dot-pulse bg-cyan-400" />
            How I Work
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            The process,{" "}
            <span className="gradient-text-cyan">no surprises</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            A transparent, repeatable process that keeps you in control from day one to launch.
          </p>
        </div>

        {/* Process steps — horizontal timeline on desktop */}
        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map((s, i) => (
              <div
                key={i}
                className="fade-in group"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                {/* Number circle */}
                <div className="flex lg:justify-center mb-5">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-[#0f0f1a] border-2 border-violet-500/30 flex items-center justify-center font-mono text-sm text-violet-400 font-bold group-hover:border-violet-400 transition-colors">
                      {s.number}
                    </div>
                    <div className="absolute inset-0 rounded-full bg-violet-500/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                {/* Card */}
                <div className="card-glow rounded-xl bg-[#0f0f1a] border border-white/6 p-5 h-full">
                  {/* Tag + icon */}
                  <div className="flex items-center justify-between mb-3">
                    <span className={`badge-pill border text-[10px] ${s.tagColor}`}>{s.tag}</span>
                    <span className="text-xl">{s.icon}</span>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-bold text-white text-base mb-2 group-hover:text-violet-200 transition-colors">
                    {s.title}
                  </h3>

                  {/* Desc */}
                  <p className="text-slate-500 text-xs leading-relaxed mb-3">{s.desc}</p>

                  {/* Duration */}
                  <div className="flex items-center gap-2 pt-3 border-t border-white/5">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-600">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                    <span className="font-mono text-xs text-slate-600">{s.duration}</span>
                  </div>

                  {/* Deliverable */}
                  <div className="mt-2 flex items-center gap-2">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald-400">
                      <path d="M20 6L9 17l-5-5"/>
                    </svg>
                    <span className="text-xs text-slate-500">{s.deliverable}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center fade-in">
          <a
            href="#contact"
            className="shine-btn inline-flex items-center gap-2 px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20"
          >
            Start with a free discovery call
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
