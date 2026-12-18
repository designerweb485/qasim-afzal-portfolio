import { useEffect, useRef } from "react";

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    desc: "Understand workflow, problem, users and first scope.",
    tag: "STEP 01",
    tagColor: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  },
  {
    number: "02",
    title: "Small Paid First Phase",
    desc: "Scope, plan, screens, database and delivery steps clear.",
    tag: "STEP 02",
    tagColor: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
  },
  {
    number: "03",
    title: "Build MVP",
    desc: "Demo early, real workflow first, no big silent build.",
    tag: "STEP 03",
    tagColor: "text-violet-400 bg-violet-400/10 border-violet-400/20",
  },
  {
    number: "04",
    title: "Review and Fix",
    desc: "Client reviews, changes are handled in clear revisions.",
    tag: "STEP 04",
    tagColor: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  },
  {
    number: "05",
    title: "Deploy and Handover",
    desc: "Production deploy, documentation, training and support plan.",
    tag: "STEP 05",
    tagColor: "text-pink-400 bg-pink-400/10 border-pink-400/20",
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
    <section id="process" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="orb w-[400px] h-[400px] bg-violet-600/5 top-0 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4 inline-flex">
            <span className="dot-pulse bg-cyan-400" />
            Process
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            How we go from idea{" "}
            <span className="gradient-text-cyan">to production</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Early demos, small verified phases and clear handover — no big silent builds.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-5 left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map((s) => (
              <div key={s.number} className="fade-in group flex flex-col">
                <div className="flex lg:justify-center mb-4">
                  <div className="w-10 h-10 rounded-full bg-[#0f0f1a] border-2 border-violet-500/30 flex items-center justify-center font-mono text-sm text-violet-400 font-bold group-hover:border-violet-400 transition-colors">
                    {s.number}
                  </div>
                </div>

                <div className="card-glow rounded-xl bg-[#0f0f1a] border border-white/6 p-5 flex-1">
                  <div className="mb-3">
                    <span className={`badge-pill border text-[10px] ${s.tagColor}`}>{s.tag}</span>
                  </div>
                  <h3 className="font-display font-bold text-white text-base mb-2 group-hover:text-violet-200 transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center fade-in">
          <a
            href="https://calendly.com/afzalqasim30/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="shine-btn inline-flex items-center gap-2 px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20"
          >
            Start with a Discovery Call
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
