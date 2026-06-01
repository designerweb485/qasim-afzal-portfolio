import { useEffect, useRef } from "react";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: Array<{
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }> = [];

    const colors = ["rgba(124,58,237,", "rgba(6,182,212,", "rgba(167,139,250,"];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.opacity + ")";
        ctx.fill();
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const trustItems = [
    { label: "3+ Years Experience", color: "text-violet-400", dot: "bg-violet-400" },
    { label: "Full-Stack Dev", color: "text-cyan-400", dot: "bg-cyan-400" },
    { label: "AI Integration", color: "text-emerald-400", dot: "bg-emerald-400" },
    { label: "AWS & Cloud", color: "text-orange-400", dot: "bg-orange-400" },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden grid-pattern">
      {/* Canvas particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.6 }}
      />

      {/* Glow orbs */}
      <div className="orb w-[500px] h-[500px] bg-violet-600/10 top-[-100px] left-[-150px]" />
      <div className="orb w-[400px] h-[400px] bg-cyan-500/8 bottom-[0px] right-[-100px]" />
      <div className="orb w-[300px] h-[300px] bg-violet-500/8 top-[40%] left-[30%]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-32 pb-20">
        <div className="max-w-4xl">
          {/* Status badge */}
          <div className="flex items-center gap-3 mb-8">
            <div className="badge-pill bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <span className="dot-pulse bg-emerald-400" />
              Available for new projects
            </div>
            <div className="badge-pill bg-violet-500/10 border border-violet-500/20 text-violet-400">
              <span className="font-mono">Pakistan • Remote</span>
            </div>
          </div>

          {/* Hi welcome label */}
          <div className="flex items-center gap-2 mb-4">
            <span className="text-slate-500 text-sm font-mono tracking-wider uppercase">Hi, Welcome!</span>
          </div>

          {/* Name */}
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-300 mb-2">
            Muhammad Qasim Afzal
          </h2>

          {/* Main headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
            <span className="gradient-text-violet">Building Scalable</span>
            <br />
            <span className="text-white">SaaS Products,</span>
            <br />
            <span className="gradient-text-cyan">AI Solutions</span>
            <span className="text-white"> & </span>
            <span className="text-slate-300">Modern Web</span>
            <br />
            <span className="text-white">Applications</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
            Full-Stack Software Engineer helping startups and businesses turn ideas into{" "}
            <span className="text-slate-200">reliable, scalable products</span> — fast.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <a
              href="#contact"
              className="shine-btn btn-glow group flex items-center gap-2 px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:rotate-12 transition-transform">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.43a2 2 0 0 1 1.95-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              Book a Discovery Call
            </a>
            <a
              href="#projects"
              className="group flex items-center gap-2 px-7 py-3.5 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-violet-500/40 text-slate-200 font-semibold rounded-xl transition-all duration-200"
            >
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center gap-3">
            {trustItems.map((t, i) => (
              <div
                key={i}
                className="badge-pill bg-white/3 border border-white/8 text-slate-400 hover:border-white/15 transition-colors cursor-default"
              >
                <span className={`dot-pulse ${t.dot}`} style={{ animationDelay: `${i * 0.3}s` }} />
                <span className={t.color}>{t.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating bento mini-cards */}
        <div className="absolute right-4 xl:right-0 top-32 hidden xl:flex flex-col gap-4 w-64">
          <div className="gradient-border rounded-xl p-4 bg-[#0f0f1a]/80 backdrop-blur-sm float-anim" style={{ animationDelay: "0s" }}>
            <div className="font-mono text-xs text-slate-500 mb-1 uppercase tracking-wider">// Tech Stack</div>
            <div className="space-y-1">
              {["React / Next.js", "Node.js / Express", "Laravel / PHP", "OpenAI / AI APIs"].map((t) => (
                <div key={t} className="flex items-center gap-2 text-sm text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl p-4 bg-white/3 border border-white/7 backdrop-blur-sm float-anim" style={{ animationDelay: "1s" }}>
            <div className="font-mono text-xs text-cyan-500 mb-2 uppercase tracking-wider">● Live</div>
            <div className="text-2xl font-display font-bold text-white">5,000+</div>
            <div className="text-xs text-slate-500 mt-0.5">Users supported</div>
          </div>

          <div className="rounded-xl p-4 bg-white/3 border border-white/7 backdrop-blur-sm float-anim" style={{ animationDelay: "2s" }}>
            <div className="font-mono text-xs text-emerald-500 mb-2 uppercase tracking-wider">● Delivered</div>
            <div className="text-2xl font-display font-bold text-white">15+</div>
            <div className="text-xs text-slate-500 mt-0.5">Production projects</div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#080810] to-transparent" />
    </section>
  );
}
