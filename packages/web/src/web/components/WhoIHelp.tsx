import { useEffect, useRef } from "react";

const audiences = [
  {
    tag: "STARTUPS",
    title: "Startups building SaaS MVP, dashboard or customer portal",
    accent: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  },
  {
    tag: "AGENCIES",
    title: "Agencies needing white-label overflow developer",
    accent: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  },
  {
    tag: "OPERATIONS",
    title: "Businesses running on Excel, registers, WhatsApp and manual entry",
    accent: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
  {
    tag: "AI WORKFLOWS",
    title: "Teams needing AI features inside real business systems",
    accent: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  },
];

export default function WhoIHelp() {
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
    <section id="who-i-help" ref={sectionRef} className="relative py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-10 fade-in">
          <div className="badge-pill bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4 inline-flex">
            <span className="dot-pulse bg-cyan-400" />
            Who I Help
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Built for teams that need{" "}
            <span className="gradient-text-cyan">working systems</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {audiences.map((item) => (
            <div
              key={item.tag}
              className="fade-in card-glow rounded-xl bg-[#0f0f1a] border border-white/6 p-5 flex flex-col justify-between"
            >
              <div>
                <span className={`badge-pill border text-[10px] mb-4 inline-flex ${item.accent}`}>
                  {item.tag}
                </span>
                <p className="font-display font-semibold text-white text-base leading-snug">
                  {item.title}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/5 text-xs font-mono text-slate-500">
                Production delivery →
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
