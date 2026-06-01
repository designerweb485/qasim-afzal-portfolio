import { useEffect, useRef } from "react";

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "CTO, HealthFlow Inc.",
    avatar: "SM",
    avatarColor: "bg-violet-500",
    text: "Qasim delivered our EHR platform on time and exceeded expectations. His attention to security and clean architecture made our compliance audit a breeze. Highly recommend for any serious healthcare tech work.",
    project: "Healthcare EHR Platform",
    stars: 5,
  },
  {
    name: "James Harrington",
    role: "Founder, RetailOps",
    avatar: "JH",
    avatarColor: "bg-cyan-500",
    text: "We had a chaos of spreadsheets across 12 warehouses. Qasim built us a real-time inventory system in 6 weeks that just works. The codebase is clean, the performance is stellar, and he communicated throughout.",
    project: "Inventory Management System",
    stars: 5,
  },
  {
    name: "Priya Sharma",
    role: "Product Lead, TaskForge",
    avatar: "PS",
    avatarColor: "bg-emerald-500",
    text: "The task management dashboard he built us became our team's operating system. He thought through edge cases we hadn't considered and proposed better solutions than what we originally scoped.",
    project: "Task & Team Dashboard",
    stars: 5,
  },
  {
    name: "David Chen",
    role: "CEO, ContentFlow AI",
    avatar: "DC",
    avatarColor: "bg-orange-500",
    text: "The AI automation solution saved us 40+ hours per week. Qasim integrated OpenAI in a way that felt seamless and safe — with the right human review checkpoints. Our team loves it.",
    project: "AI Automation Solution",
    stars: 5,
  },
  {
    name: "Marcus Wolfe",
    role: "Founder, SaaSBridge",
    avatar: "MW",
    avatarColor: "bg-pink-500",
    text: "Full SaaS product from zero to live in 8 weeks. Stripe billing, multi-tenancy, onboarding — all just worked on launch day. Qasim was responsive, reliable, and took ownership like a co-founder.",
    project: "Custom SaaS Platform",
    stars: 5,
  },
  {
    name: "Alena Torres",
    role: "Engineering Manager, ScaleUp",
    avatar: "AT",
    avatarColor: "bg-blue-500",
    text: "Brought Qasim in to fix a legacy system that nobody else wanted to touch. He not only fixed it but modernized the whole thing with minimal downtime. He knows when to refactor and when to leave things alone.",
    project: "Legacy Modernization",
    stars: 5,
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" className="text-amber-400">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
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
    <section id="testimonials" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="orb w-[400px] h-[400px] bg-amber-500/4 top-0 left-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-14 fade-in text-center">
          <div className="badge-pill bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-4 inline-flex">
            <span className="dot-pulse bg-amber-400" />
            Client Testimonials
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            What clients{" "}
            <span className="gradient-text-violet">say</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            Don't take my word for it.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="fade-in card-glow group rounded-2xl bg-[#0f0f1a] border border-white/6 p-6 flex flex-col"
            >
              {/* Stars */}
              <Stars count={t.stars} />

              {/* Quote */}
              <p className="text-slate-400 text-sm leading-relaxed mt-4 flex-1">
                "{t.text}"
              </p>

              {/* Project tag */}
              <div className="mt-4 mb-4">
                <span className="tech-tag text-[11px]">{t.project}</span>
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className={`w-9 h-9 rounded-full ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold font-mono`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs text-slate-500">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
