import { useEffect, useRef } from "react";

const moreShips = [
  { name: "Tradin", url: "https://tradin.pk/", line: "Product & web delivery" },
  { name: "ACSAS", url: "https://acsas.co/", line: "Client platform work" },
  { name: "CurvyEgg", url: "https://curvyegg.com/", line: "Product & web delivery" },
  {
    name: "GitHub profile",
    url: "https://github.com/designerweb485",
    line: "Live README + contribution graphs",
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll(".fade-in").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 90);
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
    <section id="more" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-pink-500/10 border border-pink-500/20 text-pink-400 mb-4 inline-flex">
            <span className="dot-pulse bg-pink-400" />
            More ships
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Beyond the{" "}
            <span className="gradient-text-violet">featured four</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Additional products and the public GitHub profile — same source of truth as{" "}
            <a
              href="https://github.com/designerweb485"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300"
            >
              @designerweb485
            </a>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {moreShips.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="fade-in card-glow rounded-2xl bg-[#0f0f1a] border border-white/6 p-6 hover:border-violet-500/30 transition-colors group"
            >
              <div className="font-display font-bold text-white text-lg mb-1 group-hover:text-violet-200 transition-colors">
                {s.name}
              </div>
              <div className="text-slate-500 text-sm mb-4">{s.line}</div>
              <span className="inline-flex items-center gap-1.5 text-xs text-cyan-400">
                Visit
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M7 7h10v10" />
                </svg>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
