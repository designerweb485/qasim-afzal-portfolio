import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 5000, suffix: "+", label: "Users Supported", sub: "Across production systems", icon: "👥", color: "text-violet-400" },
  { value: 40, suffix: "%", label: "Performance Improvement", sub: "Average across projects", icon: "⚡", color: "text-orange-400" },
  { value: 1, suffix: "M+", label: "Records Managed", sub: "In live database systems", icon: "🗄️", color: "text-cyan-400" },
  { value: 15, suffix: "+", label: "Projects Shipped", sub: "In production", icon: "🚀", color: "text-emerald-400" },
  { value: 3, suffix: "+", label: "Years Experience", sub: "Full-stack engineering", icon: "📅", color: "text-pink-400" },
  { value: 99.9, suffix: "%", label: "Uptime Target", sub: "AWS cloud deployments", icon: "☁️", color: "text-blue-400" },
];

const achievements = [
  { icon: "🔐", label: "Secure JWT authentication systems" },
  { icon: "☁️", label: "AWS cloud deployments & DevOps" },
  { icon: "🔗", label: "API integrations and automation" },
  { icon: "🤖", label: "OpenAI & ChatGPT API integrations" },
  { icon: "💳", label: "Stripe payment systems" },
  { icon: "📊", label: "Real-time dashboards & analytics" },
  { icon: "🐳", label: "Docker containerization" },
  { icon: "🏥", label: "HIPAA-compliant architectures" },
];

function CountUp({ target, suffix, started }: { target: number; suffix: string; started: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target, started]);

  return (
    <span>
      {target === 1 ? count.toFixed(0) : count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Results() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setStarted(true);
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
      {/* Gradient divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="orb w-[500px] h-[500px] bg-violet-600/6 top-0 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-14 text-center fade-in">
          <div className="badge-pill bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 inline-flex">
            <span className="dot-pulse bg-emerald-400" />
            Results & Expertise
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Numbers that{" "}
            <span className="gradient-text-violet">speak louder</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Measurable outcomes from real production systems.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {stats.map((s, i) => (
            <div
              key={i}
              className="fade-in card-glow group rounded-xl bg-[#0f0f1a] border border-white/6 p-5 text-center"
            >
              <div className="text-2xl mb-2">{s.icon}</div>
              <div className={`font-display font-bold text-2xl sm:text-3xl ${s.color} mb-1`}>
                <CountUp target={s.value} suffix={s.suffix} started={started} />
              </div>
              <div className="font-medium text-white text-xs sm:text-sm mb-0.5">{s.label}</div>
              <div className="text-slate-600 text-xs">{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Achievements bento */}
        <div className="gradient-border rounded-2xl p-6 sm:p-8 fade-in">
          <div className="font-mono text-xs text-slate-500 mb-5 uppercase tracking-wider">
            // Technical capabilities delivered
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
            {achievements.map((a, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 hover:border-violet-500/20 transition-all cursor-default"
              >
                <span className="text-lg">{a.icon}</span>
                <span className="text-sm text-slate-300">{a.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
    </section>
  );
}
