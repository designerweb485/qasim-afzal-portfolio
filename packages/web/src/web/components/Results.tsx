import { useEffect, useRef } from "react";
import GitHubActivity from "./GitHubActivity";

const stats = [
  {
    value: "Since 2020",
    label: "Building production software",
    sub: "SaaS, ERP dashboards & APIs",
    color: "text-orange-400",
  },
  {
    value: "4",
    label: "Featured products",
    sub: "Medsynthea · NoteCode · DocNow · Claim Checker",
    color: "text-violet-400",
  },
  {
    value: "3",
    label: "Core stacks",
    sub: "React · NestJS · Angular",
    color: "text-cyan-400",
  },
  {
    value: "3+",
    label: "More client ships",
    sub: "Tradin · ACSAS · CurvyEgg",
    color: "text-emerald-400",
  },
];

const capabilities = [
  "Custom ERP modules, ledgers & audit logs",
  "AI extraction with human approval workflows",
  "Multi-tenant SaaS dashboards & admin panels",
  "REST, GraphQL, webhooks & Stripe integrations",
  "JWT auth & role-based access control (RBAC)",
  "FHIR R4, EHR & X12 837P / 270-271 workflows",
  "Next.js, TypeScript, NestJS & PostgreSQL",
  "Production delivery across Medsynthea & DocNow",
];

export default function Results() {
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
    <section id="results" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="orb w-[500px] h-[500px] bg-violet-600/6 top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14 text-center fade-in">
          <div className="badge-pill bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 inline-flex">
            <span className="dot-pulse bg-emerald-400" />
            Proof Numbers
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Shipped in{" "}
            <span className="gradient-text-violet">production</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Real products, public GitHub activity and core stacks — no inflated metrics.
          </p>
        </div>

        {/* Static proof numbers (no animated zero bug) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {stats.map((s) => (
            <div
              key={s.label}
              className="fade-in card-glow rounded-xl bg-[#0f0f1a] border border-white/6 p-6 text-center"
            >
              <div className={`font-display font-bold text-2xl sm:text-3xl ${s.color} mb-1.5`}>
                {s.value}
              </div>
              <div className="font-medium text-white text-sm mb-1">{s.label}</div>
              <div className="text-slate-400 text-xs">{s.sub}</div>
            </div>
          ))}
        </div>

        <GitHubActivity />

        <div className="gradient-border rounded-2xl p-6 sm:p-8 fade-in">
          <div className="font-mono text-xs text-slate-500 mb-5 uppercase tracking-wider">
            // Technical capabilities delivered
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {capabilities.map((label) => (
              <div
                key={label}
                className="flex items-start gap-2.5 p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 hover:border-violet-500/20 transition-all cursor-default"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 flex-shrink-0" />
                <span className="text-sm text-slate-300">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
    </section>
  );
}
