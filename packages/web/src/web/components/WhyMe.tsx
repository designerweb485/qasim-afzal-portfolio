import { useEffect, useRef } from "react";

const values = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: "Clear Communication",
    desc: "No jargon, no ghost mode. You get regular updates, honest timelines, and a direct line throughout the project.",
    accent: "violet",
    code: "// async updates.send()",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    title: "Business-Focused Solutions",
    desc: "I think like a co-founder, not just a coder. Every technical decision maps to a business outcome.",
    accent: "emerald",
    code: "// ROI.optimize(build)",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: "Clean, Scalable Code",
    desc: "Code you won't be embarrassed by in 2 years. Documented, tested, and maintainable.",
    accent: "cyan",
    code: "// code.quality === 'A+'",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    title: "Reliable Delivery",
    desc: "Deadlines are commitments. I plan accurately and communicate early if anything shifts.",
    accent: "orange",
    code: "// ship.onTime = true",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
    title: "Long-Term Partnership",
    desc: "Not a hit-and-run freelancer. I'm interested in your growth and available for ongoing support.",
    accent: "pink",
    code: "// partnership.forever()",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: "Security-First Dev",
    desc: "Authentication, data validation, OWASP compliance, and secure deployments are non-negotiable defaults.",
    accent: "blue",
    code: "// security.isDefault()",
  },
];

const accentMap: Record<string, { text: string; bg: string; border: string }> = {
  violet: { text: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/20" },
  emerald: { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  cyan: { text: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/20" },
  orange: { text: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/20" },
  pink: { text: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-400/20" },
  blue: { text: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
};

export default function WhyMe() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 90);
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
    <section id="why" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/20 to-transparent" />
      <div className="orb w-[400px] h-[400px] bg-emerald-500/5 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <div className="fade-in">
            <div className="badge-pill bg-pink-500/10 border border-pink-500/20 text-pink-400 mb-4 inline-flex">
              <span className="dot-pulse bg-pink-400" />
              Why Work With Me
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              Not just another{" "}
              <span className="gradient-text-violet">developer</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl">
              The difference between good code and great product engineering.
            </p>
          </div>

          <div className="fade-in">
            <a
              href="#contact"
              className="shine-btn inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20 text-sm"
            >
              Let's work together
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Values grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {values.map((v, i) => {
            const a = accentMap[v.accent];
            return (
              <div
                key={i}
                className={`fade-in card-glow group rounded-2xl bg-[#0f0f1a] border border-white/6 p-6`}
              >
                {/* Icon */}
                <div className={`w-11 h-11 rounded-xl ${a.bg} border ${a.border} flex items-center justify-center ${a.text} mb-4`}>
                  {v.icon}
                </div>

                {/* Code label */}
                <div className={`font-mono text-xs ${a.text} mb-2 opacity-60`}>{v.code}</div>

                {/* Content */}
                <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-violet-200 transition-colors">
                  {v.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>

                {/* Checkmark */}
                <div className="mt-4 flex items-center gap-2">
                  <svg width="14" height="14" className={a.text} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                  <span className={`text-xs font-mono ${a.text}`}>Standard, not optional</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
