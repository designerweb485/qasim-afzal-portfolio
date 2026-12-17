import { useEffect, useRef } from "react";

const stackCategories = [
  {
    label: "Frontend",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    dot: "bg-cyan-400",
    items: ["React", "Next.js", "Angular", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "Backend",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
    dot: "bg-violet-400",
    items: ["Node.js", "NestJS", "Laravel", "REST APIs", "GraphQL"],
  },
  {
    label: "Database",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    dot: "bg-emerald-400",
    items: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma", "Drizzle ORM"],
  },
  {
    label: "Cloud and DevOps",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
    dot: "bg-orange-400",
    items: ["AWS", "Docker", "CI/CD", "Nginx", "Linux", "Vercel"],
  },
  {
    label: "AI and Integrations",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
    dot: "bg-pink-400",
    items: ["OpenAI API", "FHIR R4", "Stripe", "Webhooks", "OAuth", "X12 EDI"],
  },
];

const allTech = stackCategories.flatMap((c) => c.items);

export default function TechStack() {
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
    <section id="stack" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="orb w-[400px] h-[400px] bg-cyan-500/5 bottom-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4 inline-flex">
            <span className="dot-pulse bg-blue-400" />
            Tech Stack
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Production stack for{" "}
            <span className="gradient-text-cyan">SaaS, ERP & AI</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Proven tools across frontend, backend, databases, cloud deployment and integrations.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-16">
          {stackCategories.map((cat) => (
            <div key={cat.label} className="fade-in card-glow rounded-xl bg-[#0f0f1a] border border-white/6 p-5">
              <div className={`badge-pill border text-[10px] ${cat.bg} ${cat.border} ${cat.color} mb-4 inline-flex`}>
                <span className={`dot-pulse ${cat.dot}`} />
                {cat.label}
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-lg bg-white/4 border border-white/8 text-sm text-slate-200 font-medium"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div className="relative overflow-hidden py-4">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#080810] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#080810] to-transparent z-10" />
        <div className="marquee-track flex items-center gap-6 whitespace-nowrap w-max">
          {[...allTech, ...allTech].map((tech, i) => (
            <span
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/3 border border-white/7 text-slate-400 text-sm font-mono"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
