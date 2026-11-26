import { useEffect, useRef, useState } from "react";

const projects = [
  {
    title: "Medsynthea",
    category: "Healthcare RCM • Production",
    status: "PRODUCTION",
    statusColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    problem: "US healthcare revenue cycle needs reliable FHIR and payer integrations across Epic, Stedi, Optum, and X12 eligibility workflows.",
    solution: "Building healthcare RCM systems with NestJS, FHIR R4, and integrations for claims, eligibility (X12 270/271), and clinical data exchange.",
    tech: ["NestJS", "FHIR R4", "TypeScript", "Integrations", "X12"],
    results: ["Production RCM platform", "Epic / Stedi / Optum integrations", "FHIR R4 data flows", "X12 270/271 eligibility"],
    accent: "emerald",
    number: "01",
    url: "https://medsynthea.com/",
  },
  {
    title: "Notecode",
    category: "AI • Healthcare SaaS",
    status: "SHIPPED",
    statusColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    problem: "Clinicians spend too much time turning conversations into structured notes and codes for billing and documentation.",
    solution: "AI transcription to SOAP notes with medical coding and Stripe billing — shipped as a Medsynthea product.",
    tech: ["AI", "SOAP Notes", "Stripe", "TypeScript"],
    results: ["AI → SOAP notes pipeline", "Medical coding support", "Stripe subscriptions", "Live at notecode.medsynthea.com"],
    accent: "violet",
    number: "02",
    url: "https://notecode.medsynthea.com/login",
  },
  {
    title: "DocNow",
    category: "EHR • Post-acute",
    status: "SHIPPED",
    statusColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    problem: "Post-acute care teams needed a modern EHR with secure access control and a maintainable full-stack architecture.",
    solution: "Post-acute EHR built with Angular, Node, MongoDB, JWT auth, and role-based access control (2023–2026).",
    tech: ["Angular", "Node.js", "MongoDB", "JWT", "RBAC"],
    results: ["Production EHR", "MEAN stack delivery", "JWT + RBAC security", "Multi-year product ownership"],
    accent: "cyan",
    number: "03",
    url: "https://docnow.ai/",
  },
  {
    title: "Claim Checker",
    category: "EDI • Open Source MVP",
    status: "SHIPPED",
    statusColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
    problem: "Validating synthetic X12 837P claims needs deterministic rules and an org-scoped API before real payer certification.",
    solution: "Built a TypeScript MVP with Next.js, Prisma, and PostgreSQL for rule-based validation and findings export (not HIPAA/IG certified).",
    tech: ["Next.js", "Prisma", "PostgreSQL", "TypeScript", "EDI"],
    results: ["Synthetic 837P validation", "Org-scoped API", "Findings CSV export", "Open on GitHub"],
    accent: "orange",
    number: "04",
    url: "https://github.com/designerweb485/claim-checker",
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
            Featured production work (including healthcare) — plus client ships like Tradin, ACSAS, and CurvyEgg below.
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
                        {p.url && (
                          <a
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 mt-4 text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
                          >
                            View project
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M7 17L17 7M7 7h10v10"/>
                            </svg>
                          </a>
                        )}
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
