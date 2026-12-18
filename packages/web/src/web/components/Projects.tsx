import { useEffect, useRef, useState } from "react";

interface CaseStudy {
  number: string;
  title: string;
  subtitle?: string;
  badge: string;
  badgeStyle: string;
  problem: string;
  solution: string;
  result: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  note?: string;
  ctaLabel: string;
  ctaHref: string;
  external?: boolean;
  liveDemoUrl?: string;
  githubUrl?: string;
  clientLinks?: Array<{ name: string; url: string }>;
}

const caseStudies: CaseStudy[] = [
  {
    number: "01",
    title: "ERP Dashboard for Business Operations",
    badge: "ERP SYSTEM",
    badgeStyle: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    problem:
      "Manual registers, Excel sheets and scattered records make daily operations hard to track.",
    solution:
      "Custom ERP dashboard for inventory, production, sales, purchases, products, customers, vendors, customer and vendor ledgers, dispatch notes, gate pass, cash and bank, expenses, employees, reports and audit logs.",
    result:
      "One clean system for daily business operations, with role based screens and clear reports.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "ERP", "Dashboard"],
    image: "/images/erp-dashboard.jpg",
    imageAlt: "ERP Dashboard screenshot showing sales, stock, ledgers, and revenue trends",
    ctaLabel: "Need similar ERP? Book a Discovery Call",
    ctaHref: "https://calendly.com/afzalqasim30/30min",
    external: true,
  },
  {
    number: "02",
    title: "AI WhatsApp Order Extraction",
    badge: "Live demo, sample data",
    badgeStyle: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
    problem:
      "Orders come on WhatsApp. Staff manually reads messages and enters customer, items, quantity and total.",
    solution:
      "AI extracts customer, items, quantity, price and total from WhatsApp order. Human confirms before saving. System records clean order data.",
    result:
      "Working live demo with sample data, human approval, saved orders and clear audit trail.",
    stack: ["Next.js", "TypeScript", "Gemini API", "Tailwind CSS", "Vercel"],
    image: "/images/ai-whatsapp-demo.jpg",
    imageAlt: "AI WhatsApp order extraction demo showing AI prepares, human confirms, system records",
    note: "Demo uses sample WhatsApp order text. In production, WhatsApp Business API webhook sends orders automatically.",
    liveDemoUrl: "https://ai-whatsapp-order-extraction.vercel.app/",
    githubUrl: "https://github.com/designerweb485/ai-whatsapp-order-extraction",
    ctaLabel: "Want AI in your workflow? Book a Discovery Call",
    ctaHref: "https://calendly.com/afzalqasim30/30min",
    external: true,
  },
  {
    number: "03",
    title: "Claim Checker",
    badge: "OPEN SOURCE MVP",
    badgeStyle: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    problem: "Claim data errors are hard to catch before submission.",
    solution:
      "Public synthetic X12 837P claim validation MVP with clear validation logic.",
    result:
      "Public proof of validation, TypeScript and production-minded code.",
    stack: ["TypeScript", "Next.js", "NestJS", "PostgreSQL", "Docker", "CI"],
    ctaLabel: "View GitHub",
    ctaHref: "https://github.com/designerweb485/claim-checker",
    external: true,
  },
  {
    number: "04",
    title: "SaaS and Client Web Apps",
    subtitle: "Tradin, ACSAS, CurvyEgg",
    badge: "CLIENT SHIPS",
    badgeStyle: "text-violet-400 bg-violet-400/10 border-violet-400/20",
    problem:
      "Clients needed production web apps, dashboards and business workflows.",
    solution:
      "Full-stack delivery with React, Next.js, Angular, Node.js, NestJS, Laravel and AWS.",
    result:
      "Production client ships with auth, dashboards, APIs and deployment.",
    stack: ["React", "Next.js", "Angular", "Node.js", "NestJS", "Laravel", "AWS"],
    clientLinks: [
      { name: "Tradin", url: "https://tradin.pk/" },
      { name: "ACSAS", url: "https://acsas.co/" },
      { name: "CurvyEgg", url: "https://curvyegg.com/" },
    ],
    ctaLabel: "Need a SaaS or web app? Book a Discovery Call",
    ctaHref: "https://calendly.com/afzalqasim30/30min",
    external: true,
  },
  {
    number: "05",
    title: "Healthcare Integration Proof",
    subtitle: "Medsynthea & DocNow",
    badge: "SENIOR PROOF",
    badgeStyle: "text-pink-400 bg-pink-400/10 border-pink-400/20",
    problem:
      "Healthcare systems need reliable integrations, validation and secure data flow.",
    solution:
      "FHIR R4, EHR integrations, eligibility workflows, payer integrations, JWT auth and RBAC in production systems.",
    result:
      "Senior integration proof from Medsynthea and DocNow production work.",
    stack: ["FHIR R4", "TypeScript", "NestJS", "PostgreSQL", "X12", "Stripe", "Webhooks"],
    note: "Proof of senior integration skill. Main client offer is SaaS, ERP and AI Integrations.",
    ctaLabel: "Need reliable integrations? Book a Discovery Call",
    ctaHref: "https://calendly.com/afzalqasim30/30min",
    external: true,
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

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

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  return (
    <section id="projects" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="orb w-[400px] h-[400px] bg-violet-600/6 bottom-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4 inline-flex">
            <span className="dot-pulse bg-cyan-400" />
            Case Studies
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Systems built for{" "}
            <span className="gradient-text-cyan">real workflows</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            From custom ERP operations and human-approved AI workflows to SaaS client apps and production API integrations.
          </p>
        </div>

        {/* Featured Visual Case Studies (1 & 2) */}
        <div className="space-y-8 mb-8">
          {caseStudies.slice(0, 2).map((cs) => (
            <article
              key={cs.number}
              className="fade-in card-glow rounded-2xl bg-[#0f0f1a] border border-white/8 overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
                {/* Image side */}
                {cs.image && (
                  <div className="lg:col-span-6 bg-[#080810] border-b lg:border-b-0 lg:border-r border-white/6 p-4 sm:p-5 flex flex-col justify-center">
                    <button
                      type="button"
                      onClick={() => setLightbox({ src: cs.image!, alt: cs.imageAlt || cs.title })}
                      className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-violet-500/40 transition-colors text-left cursor-zoom-in"
                      aria-label={`Enlarge ${cs.title} image`}
                    >
                      <img
                        src={cs.image}
                        alt={cs.imageAlt || cs.title}
                        loading="lazy"
                        className="w-full h-auto max-h-[360px] object-contain bg-[#080810]"
                      />
                      <span className="absolute bottom-2.5 right-2.5 px-2.5 py-1 rounded-md bg-black/75 border border-white/15 text-[11px] font-mono text-slate-200 opacity-90 group-hover:opacity-100">
                        Click to zoom
                      </span>
                    </button>
                    {cs.note && (
                      <p className="mt-3 text-xs font-mono text-slate-300/90">
                        Note: {cs.note}
                      </p>
                    )}
                  </div>
                )}

                {/* Content side */}
                <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="font-mono text-xs text-slate-500">{cs.number}</span>
                      <span className={`badge-pill border text-[10px] ${cs.badgeStyle}`}>
                        {cs.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-5">
                      {cs.title}
                    </h3>

                    <div className="space-y-4 mb-6">
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-rose-400 mb-1">
                          Problem
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{cs.problem}</p>
                      </div>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 mb-1">
                          Solution
                        </div>
                        <p className="text-slate-300 text-sm leading-relaxed">{cs.solution}</p>
                      </div>
                      <div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 mb-1">
                          Result
                        </div>
                        <p className="text-slate-200 text-sm leading-relaxed font-medium">{cs.result}</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 mb-6">
                      {cs.stack.map((t) => (
                        <span key={t} className="tech-tag">{t}</span>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                      {cs.liveDemoUrl && (
                        <a
                          href={cs.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shine-btn inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-violet-600 to-cyan-600 hover:from-violet-500 hover:to-cyan-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20"
                        >
                          Try Live Demo
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 17L17 7M7 7h10v10" />
                          </svg>
                        </a>
                      )}
                      {cs.githubUrl && (
                        <a
                          href={cs.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/12 hover:border-cyan-400/40 text-slate-200 text-sm font-semibold rounded-xl transition-all duration-200"
                        >
                          View GitHub
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 17L17 7M7 7h10v10" />
                          </svg>
                        </a>
                      )}
                      <a
                        href={cs.ctaHref}
                        target={cs.external ? "_blank" : undefined}
                        rel={cs.external ? "noopener noreferrer" : undefined}
                        className={
                          cs.liveDemoUrl
                            ? "inline-flex items-center justify-center gap-2 px-4 py-3 text-cyan-400 hover:text-cyan-300 text-sm font-semibold transition-colors"
                            : "shine-btn inline-flex items-center justify-center gap-2 px-5 py-3 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20"
                        }
                      >
                        {cs.ctaLabel}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Case Studies 3–5 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudies.slice(2).map((cs) => (
            <article
              key={cs.number}
              className="fade-in card-glow rounded-2xl bg-[#0f0f1a] border border-white/8 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-3">
                  <span className="font-mono text-xs text-slate-500">{cs.number}</span>
                  <span className={`badge-pill border text-[10px] ${cs.badgeStyle}`}>
                    {cs.badge}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white mb-1">
                  {cs.title}
                </h3>
                {cs.subtitle && (
                  <p className="text-xs font-mono text-cyan-400 mb-4">{cs.subtitle}</p>
                )}

                <div className="space-y-3 mt-4 mb-5">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-rose-400 mb-0.5">
                      Problem
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed">{cs.problem}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-cyan-400 mb-0.5">
                      Solution
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed">{cs.solution}</p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 mb-0.5">
                      Result
                    </div>
                    <p className="text-slate-200 text-sm leading-relaxed">{cs.result}</p>
                  </div>
                </div>

                {cs.clientLinks && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {cs.clientLinks.map((cl) => (
                      <a
                        key={cl.name}
                        href={cl.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/4 hover:bg-white/8 border border-white/10 text-xs text-cyan-300 transition-colors"
                      >
                        {cl.name}
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M7 17L17 7M7 7h10v10" />
                        </svg>
                      </a>
                    ))}
                  </div>
                )}

                {cs.note && (
                  <p className="text-xs text-slate-400 bg-white/3 border border-white/6 rounded-lg p-3 mb-4">
                    {cs.note}
                  </p>
                )}
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {cs.stack.map((t) => (
                    <span key={t} className="tech-tag text-[11px]">{t}</span>
                  ))}
                </div>

                <a
                  href={cs.ctaHref}
                  target={cs.external ? "_blank" : undefined}
                  rel={cs.external ? "noopener noreferrer" : undefined}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {cs.ctaLabel}
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {cs.external ? (
                      <path d="M7 17L17 7M7 7h10v10" />
                    ) : (
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    )}
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {lightbox && (
        <dialog
          open
          aria-label={lightbox.alt}
          className="fixed inset-0 z-50 m-0 w-full h-full max-w-none max-h-none bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 border-0"
        >
          <button
            type="button"
            aria-label="Close image preview"
            onClick={() => setLightbox(null)}
            className="absolute inset-0 w-full h-full cursor-default"
          />
          <div className="relative z-10 max-w-6xl w-full">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              className="absolute -top-10 right-0 text-sm font-mono text-slate-300 hover:text-white px-3 py-1 rounded-lg bg-white/10"
            >
              Close (Esc)
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="w-full h-auto max-h-[85vh] object-contain rounded-xl border border-white/15 bg-[#080810]"
            />
          </div>
        </dialog>
      )}
    </section>
  );
}
