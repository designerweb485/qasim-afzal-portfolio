import { useEffect, useRef } from "react";

const stackCategories = [
  {
    label: "Frontend",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    dot: "bg-cyan-400",
    barColor: "#22d3ee",
    items: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Angular", level: 80 },
      { name: "TypeScript", level: 92 },
      { name: "Vue.js", level: 82 },
      { name: "Tailwind CSS", level: 95 },
    ],
  },
  {
    label: "Backend",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
    dot: "bg-violet-400",
    barColor: "#a78bfa",
    items: [
      { name: "Node.js", level: 93 },
      { name: "Express.js", level: 90 },
      { name: "Laravel", level: 88 },
      { name: "REST APIs", level: 95 },
      { name: "GraphQL", level: 78 },
      { name: "PHP", level: 85 },
    ],
  },
  {
    label: "Database",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    dot: "bg-emerald-400",
    barColor: "#34d399",
    items: [
      { name: "MongoDB", level: 88 },
      { name: "MySQL", level: 92 },
      { name: "PostgreSQL", level: 82 },
      { name: "Redis", level: 78 },
      { name: "Drizzle ORM", level: 80 },
      { name: "Prisma", level: 80 },
    ],
  },
  {
    label: "Cloud & DevOps",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
    border: "border-orange-400/20",
    dot: "bg-orange-400",
    barColor: "#fb923c",
    items: [
      { name: "AWS", level: 85 },
      { name: "Docker", level: 85 },
      { name: "CI/CD", level: 82 },
      { name: "Nginx", level: 78 },
      { name: "Linux", level: 80 },
      { name: "Vercel", level: 90 },
    ],
  },
  {
    label: "AI & Integrations",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
    dot: "bg-pink-400",
    barColor: "#f472b6",
    items: [
      { name: "OpenAI API", level: 88 },
      { name: "ChatGPT APIs", level: 88 },
      { name: "Stripe", level: 85 },
      { name: "Webhooks", level: 90 },
      { name: "OAuth", level: 88 },
      { name: "Slack API", level: 80 },
    ],
  },
];

// Marquee of all tech names
const allTech = [
  "React", "Next.js", "Angular", "TypeScript", "Vue.js", "Node.js",
  "Laravel", "Express.js", "MongoDB", "MySQL", "PostgreSQL", "Redis",
  "AWS", "Docker", "OpenAI", "ChatGPT", "Stripe", "Tailwind CSS",
  "GraphQL", "REST APIs", "CI/CD", "Linux", "Vercel", "JWT", "Nginx",
];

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
            // Animate progress bars
            e.target.querySelectorAll<HTMLElement>(".progress-bar").forEach((el) => {
              const target = el.dataset.width;
              setTimeout(() => {
                el.style.width = target + "%";
              }, 400);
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
        {/* Header */}
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-blue-500/10 border border-blue-500/20 text-blue-400 mb-4 inline-flex">
            <span className="dot-pulse bg-blue-400" />
            Technology Stack
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Tools I master,{" "}
            <span className="gradient-text-cyan">not just know</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Production-proven across multiple domains and complexity levels.
          </p>
        </div>

        {/* Stack grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-16">
          {stackCategories.map((cat, i) => (
            <div key={i} className="fade-in card-glow rounded-xl bg-[#0f0f1a] border border-white/6 p-5">
              <div className={`badge-pill border text-[10px] ${cat.bg} ${cat.border} ${cat.color} mb-4 inline-flex`}>
                <span className={`dot-pulse ${cat.dot}`} />
                {cat.label}
              </div>
              <div className="space-y-3">
                {cat.items.map((item, j) => (
                  <div key={j}>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-slate-300 font-medium">{item.name}</span>
                      <span className={`text-xs font-mono ${cat.color}`}>{item.level}%</span>
                    </div>
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="progress-bar h-full rounded-full transition-all duration-1000 ease-out"
                        style={{ width: "0%", backgroundColor: cat.barColor }}
                        data-width={item.level}
                      />
                    </div>
                  </div>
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
