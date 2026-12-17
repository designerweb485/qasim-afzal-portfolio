import { useEffect, useRef } from "react";

const problems = [
  {
    num: "01",
    title: "Manual entry from invoices, PDFs and WhatsApp orders",
    desc: "Stop copying data line-by-line from chats and documents. AI extracts structured fields while staff confirms before saving.",
    tag: "AI WORKFLOW",
    tagColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  },
  {
    num: "02",
    title: "Inventory, sales, ledgers and reports in Excel",
    desc: "Replace scattered sheets and paper registers with one role-based ERP dashboard covering stock, ledgers, dispatch and cash.",
    tag: "ERP",
    tagColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
  {
    num: "03",
    title: "SaaS dashboard, admin panel and customer portal",
    desc: "Need a real product with auth, permissions, billing and clean data flows — built end to end and ready for users.",
    tag: "SAAS",
    tagColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  },
  {
    num: "04",
    title: "API integrations that break in production",
    desc: "Fix fragile webhooks, third-party syncs and payment flows with validation, structured logging and clean error handling.",
    tag: "APIS",
    tagColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  },
  {
    num: "05",
    title: "AI feature needed, but human approval required",
    desc: "Add AI without letting it directly modify money, stock or customer records. AI prepares, your team confirms, the system records.",
    tag: "HUMAN-IN-LOOP",
    tagColor: "text-pink-400 bg-pink-400/10 border-pink-400/20",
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
      <div className="orb w-[400px] h-[400px] bg-violet-600/6 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-orange-500/10 border border-orange-500/20 text-orange-400 mb-4 inline-flex">
            <span className="dot-pulse bg-orange-400" />
            Problems I Solve
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Manual work holding{" "}
            <span className="gradient-text-violet">operations back?</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Five recurring operational bottlenecks I turn into reliable SaaS, ERP and AI-assisted systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {problems.map((p) => (
            <div
              key={p.num}
              className="fade-in card-glow group relative rounded-xl bg-[#0f0f1a] border border-white/6 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-sm font-bold text-slate-500">{p.num}</span>
                <span className={`badge-pill border text-[10px] ${p.tagColor}`}>{p.tag}</span>
              </div>

              <h3 className="font-display font-bold text-white text-lg mb-2 group-hover:text-violet-300 transition-colors">
                {p.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 fade-in text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 text-sm font-medium transition-colors"
          >
            Discuss your workflow bottleneck
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
