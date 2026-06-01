import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Healthcare EHR Platform",
    category: "Healthcare • SaaS",
    status: "LIVE",
    statusColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    problem: "A healthcare provider needed a HIPAA-compliant EHR system to manage thousands of patient records across multiple clinics, replacing a fragmented paper + spreadsheet workflow.",
    solution: "Built a multi-tenant EHR platform with role-based access, real-time patient data sync, appointment scheduling, and audit logging for compliance.",
    tech: ["React", "Node.js", "MongoDB", "AWS", "JWT"],
    results: ["5,000+ patient records managed", "60% reduction in admin time", "HIPAA-compliant architecture", "99.9% uptime"],
    accent: "emerald",
    number: "01",
  },
  {
    title: "Inventory Management System",
    category: "Operations • Enterprise",
    status: "SHIPPED",
    statusColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    problem: "A growing retailer was losing revenue due to stock discrepancies and no real-time visibility across 12 warehouses.",
    solution: "Developed a centralized inventory platform with real-time stock tracking, automated reorder alerts, barcode scanning integration, and reporting dashboards.",
    tech: ["Laravel", "Vue.js", "MySQL", "Redis", "Docker"],
    results: ["1M+ records managed", "Real-time across 12 locations", "30% stockout reduction", "Automated reorder system"],
    accent: "violet",
    number: "02",
  },
  {
    title: "Task & Team Management Dashboard",
    category: "Productivity • B2B",
    status: "LIVE",
    statusColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    problem: "A distributed team of 50+ was losing track of deliverables, deadlines, and accountability across multiple projects.",
    solution: "Built a Notion/Linear-inspired task management SaaS with workspaces, kanban boards, time tracking, and Slack integrations.",
    tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Slack API"],
    results: ["50+ active team users", "Project visibility 10x", "Integrated with Slack & email", "Custom workflow automation"],
    accent: "cyan",
    number: "03",
  },
  {
    title: "AI Automation Solution",
    category: "AI • Automation",
    status: "IN DEV",
    statusColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    problem: "A content agency was spending 40+ hours/week on manual content processing, SEO tagging, and publishing workflows.",
    solution: "Built an AI-powered automation engine using OpenAI GPT-4 to auto-categorize, summarize, optimize for SEO, and publish content with human review checkpoints.",
    tech: ["Node.js", "OpenAI API", "React", "AWS Lambda", "MongoDB"],
    results: ["40+ hrs/week saved", "80% content processed by AI", "SEO scores improved 35%", "Human-in-the-loop design"],
    accent: "pink",
    number: "04",
  },
  {
    title: "Custom SaaS Platform",
    category: "SaaS • Multi-tenant",
    status: "SHIPPED",
    statusColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    problem: "A B2B startup needed a full SaaS platform from scratch — multi-tenant, subscription billing, onboarding, and a client-facing dashboard.",
    solution: "Architected and delivered a complete SaaS product with Stripe subscription billing, tenant isolation, admin dashboard, email onboarding flows, and AWS deployment.",
    tech: ["Next.js", "Laravel", "Stripe", "AWS", "MySQL"],
    results: ["Full SaaS in 8 weeks", "Stripe billing live day 1", "Multi-tenant isolation", "AWS auto-scaling"],
    accent: "blue",
    number: "05",
  },
];

const accentMap: Record<string, { text: string; bg: string; border: string }> = {
  emerald: { text: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  violet: { text: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/20" },
  cyan: { text: "text-cyan-400", bg: "bg-cyan-400/10", border: "border-cyan-400/20" },
  pink: { text: "text-pink-400", bg: "bg-pink-400/10", border: "border-pink-400/20" },
  blue: { text: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
};

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<number | null>(null);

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
    <section id="projects" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="orb w-[400px] h-[400px] bg-violet-600/6 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4 inline-flex">
            <span className="dot-pulse bg-cyan-400" />
            Featured Projects
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Real work,{" "}
            <span className="gradient-text-cyan">real results</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Case studies from production systems — not side projects.
          </p>
        </div>

        {/* Project list */}
        <div className="space-y-4">
          {projects.map((p, i) => {
            const a = accentMap[p.accent];
            const isOpen = expanded === i;
            return (
              <div
                key={i}
                className={`fade-in card-glow rounded-2xl bg-[#0f0f1a] border border-white/6 overflow-hidden transition-all duration-300`}
              >
                {/* Header row — always visible */}
                <button
                  className="w-full text-left p-6 flex items-center gap-4 group"
                  onClick={() => setExpanded(isOpen ? null : i)}
                >
                  {/* Number */}
                  <span className="font-mono text-sm text-slate-600 w-8 flex-shrink-0">{p.number}</span>

                  {/* Title + category */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className="font-display font-bold text-white text-lg group-hover:text-violet-200 transition-colors">
                        {p.title}
                      </h3>
                      <span className={`badge-pill border text-[10px] ${p.statusColor}`}>
                        <span className={`dot-pulse ${p.statusColor.includes("emerald") ? "bg-emerald-400" : p.statusColor.includes("orange") ? "bg-orange-400" : "bg-violet-400"}`} />
                        {p.status}
                      </span>
                    </div>
                    <div className="text-slate-500 text-sm">{p.category}</div>
                  </div>

                  {/* Tech stack preview */}
                  <div className="hidden md:flex items-center gap-2 flex-shrink-0">
                    {p.tech.slice(0, 3).map((t) => (
                      <span key={t} className="tech-tag text-[11px]">{t}</span>
                    ))}
                    {p.tech.length > 3 && (
                      <span className="text-xs text-slate-600">+{p.tech.length - 3}</span>
                    )}
                  </div>

                  {/* Chevron */}
                  <div className={`flex-shrink-0 w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </div>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="px-6 pb-6 border-t border-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
                      {/* Problem */}
                      <div>
                        <div className={`badge-pill border text-[10px] ${a.bg} ${a.border} ${a.text} mb-3 inline-flex`}>
                          Problem
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">{p.problem}</p>
                      </div>

                      {/* Solution */}
                      <div>
                        <div className="badge-pill border text-[10px] bg-cyan-500/10 border-cyan-500/20 text-cyan-400 mb-3 inline-flex">
                          Solution
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">{p.solution}</p>
                      </div>

                      {/* Results */}
                      <div>
                        <div className="badge-pill border text-[10px] bg-emerald-500/10 border-emerald-500/20 text-emerald-400 mb-3 inline-flex">
                          Results
                        </div>
                        <div className="space-y-2">
                          {p.results.map((r, j) => (
                            <div key={j} className="flex items-start gap-2 text-sm text-slate-300">
                              <svg width="14" height="14" className="text-emerald-400 flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                <path d="M20 6L9 17l-5-5"/>
                              </svg>
                              {r}
                            </div>
                          ))}
                        </div>

                        {/* Full tech stack */}
                        <div className="mt-4 flex flex-wrap gap-2">
                          {p.tech.map((t) => (
                            <span key={t} className="tech-tag">{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
