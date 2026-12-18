import { useEffect, useRef } from "react";

const services = [
  {
    title: "AI Document Extraction Workflow",
    price: "Starting at $500",
    forText: "For invoices, PDFs and WhatsApp orders.",
    outcomes: [
      "AI extraction",
      "Human approval screen",
      "Clean data output",
      "Basic dashboard / report",
    ],
    delivery: "14 days for first workflow",
    accent: "orange",
    tag: "AI WORKFLOW",
    glow: "hover:shadow-orange-500/10",
  },
  {
    title: "ERP Dashboard for Business Operations",
    price: "Starting at $1,500",
    forText: "For inventory, sales, purchases, ledgers, dispatch and reports.",
    outcomes: [
      "Custom ERP modules",
      "Role based access",
      "Reports",
      "Clean daily workflow",
    ],
    delivery: "30 days for core modules",
    accent: "emerald",
    tag: "ERP",
    glow: "hover:shadow-emerald-500/10",
  },
  {
    title: "SaaS MVP and Dashboard",
    price: "Starting at $1,500",
    forText: "For startups and agencies.",
    outcomes: [
      "Auth, dashboard & admin panel",
      "Customer portal",
      "APIs",
      "Deployment support",
    ],
    delivery: "30 days for MVP scope",
    accent: "violet",
    tag: "SAAS",
    glow: "hover:shadow-violet-500/10",
  },
  {
    title: "API Integration",
    price: "Starting at $300",
    forText: "For third-party APIs, webhooks, payments and internal services.",
    outcomes: [
      "Reliable integration",
      "Validation",
      "Logs",
      "Error handling",
    ],
    delivery: "7 to 14 days depending on API",
    accent: "cyan",
    tag: "INTEGRATIONS",
    glow: "hover:shadow-cyan-500/10",
  },
];

const accentMap: Record<string, { border: string; text: string; bg: string; dot: string }> = {
  violet: { border: "border-violet-500/30", text: "text-violet-400", bg: "bg-violet-500/10", dot: "bg-violet-400" },
  cyan: { border: "border-cyan-500/30", text: "text-cyan-400", bg: "bg-cyan-500/10", dot: "bg-cyan-400" },
  emerald: { border: "border-emerald-500/30", text: "text-emerald-400", bg: "bg-emerald-500/10", dot: "bg-emerald-400" },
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
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4 inline-flex">
            <span className="dot-pulse bg-violet-400" />
            Services & Starting Prices
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Clear scope,{" "}
            <span className="gradient-text-violet">clear pricing</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Focused packages for AI extraction, custom ERP dashboards, SaaS MVPs and production API integrations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => {
            const a = accentMap[s.accent];
            return (
              <div
                key={i}
                className={`fade-in card-glow group relative rounded-2xl bg-[#0f0f1a] border border-white/6 p-6 flex flex-col ${s.glow} hover:shadow-2xl transition-all duration-300`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`badge-pill border text-[10px] ${a.bg} ${a.border} ${a.text}`}>
                    {s.tag}
                  </span>
                </div>

                <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-violet-200 transition-colors">
                  {s.title}
                </h3>

                <div className={`font-display font-bold text-xl ${a.text} mb-3`}>
                  {s.price}
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">{s.forText}</p>

                <div className="font-mono text-[10px] uppercase tracking-wider text-slate-500 mb-2">
                  You get
                </div>
                <div className="space-y-2 mb-6 flex-1">
                  {s.outcomes.map((o, j) => (
                    <div key={j} className="flex items-center gap-2 text-sm text-slate-300">
                      <span className={`w-1.5 h-1.5 rounded-full ${a.dot} flex-shrink-0`} />
                      {o}
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/5 space-y-3">
                  <div className="text-xs font-mono text-slate-400">
                    Delivery: <span className="text-slate-200">{s.delivery}</span>
                  </div>
                  <a
                    href="https://calendly.com/afzalqasim30/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-1.5 text-sm font-semibold ${a.text} hover:opacity-80 transition-opacity`}
                  >
                    Book a Discovery Call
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
