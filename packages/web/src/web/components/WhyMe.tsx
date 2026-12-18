import { useEffect, useRef } from "react";

const values = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
      </svg>
    ),
    title: "Clear communication",
    desc: "Regular updates, honest timelines and direct line. No jargon theater.",
    accent: "violet",
    code: "// updates.onTime()",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    title: "Production-minded code",
    desc: "Full-stack delivery that holds up after launch. SaaS, ERP, AI and healthcare systems.",
    accent: "cyan",
    code: "// ship.maintainable",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
      </svg>
    ),
    title: "Security by default",
    desc: "Auth, validation, role based access and careful handling of sensitive data.",
    accent: "emerald",
    code: "// security.default",
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>
      </svg>
    ),
    title: "Human approval for AI",
    desc: "AI prepares. Human confirms. System records. AI does not directly change money, stock or customer data.",
    accent: "orange",
    code: "// ai.humanInLoop()",
  },
];

const accentMap: Record<string, { text: string; bg: string; border: string }> = {
  violet: { text: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/20" },
  emerald: { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  cyan: { text: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/20" },
  orange: { text: "text-orange-400", bg: "bg-orange-400/10", border: "border-orange-400/20" },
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
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-6">
          <div className="fade-in">
            <div className="badge-pill bg-pink-500/10 border border-pink-500/20 text-pink-400 mb-4 inline-flex">
              <span className="dot-pulse bg-pink-400" />
              Why Work With Me
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
              How I{" "}
              <span className="gradient-text-violet">work</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl">
              Practical systems, clean safeguards and direct communication from day one.
            </p>
          </div>

          <div className="fade-in">
            <a
              href="https://calendly.com/afzalqasim30/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="shine-btn inline-flex items-center gap-2 px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20 text-sm"
            >
              Book a Discovery Call
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((v, i) => {
            const a = accentMap[v.accent];
            return (
              <div
                key={i}
                className="fade-in card-glow group rounded-2xl bg-[#0f0f1a] border border-white/6 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className={`w-11 h-11 rounded-xl ${a.bg} border ${a.border} flex items-center justify-center ${a.text} mb-4`}>
                    {v.icon}
                  </div>
                  <div className={`font-mono text-xs ${a.text} mb-2 opacity-70`}>{v.code}</div>
                  <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-violet-200 transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/5 flex items-center gap-2">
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
