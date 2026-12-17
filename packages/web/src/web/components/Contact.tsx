import { useEffect, useRef, useState } from "react";

const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/xeagnvwk";

const profileLinks = [
  {
    label: "Portfolio",
    href: "https://qasim-afzal-portfolio.vercel.app/",
    color: "hover:bg-violet-500/10 hover:border-violet-500/30 hover:text-violet-300",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-qasim-afzal/",
    color: "hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400",
  },
  {
    label: "GitHub",
    href: "https://github.com/designerweb485",
    color: "hover:bg-slate-500/10 hover:border-slate-400/30 hover:text-slate-200",
  },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~01bfe99fb11cc7e9e8?viewMode=1",
    color: "hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:text-emerald-400",
  },
  // Hidden for now — uncomment to show Contra again
  // {
  //   label: "Contra",
  //   href: "https://contra.com/m_qasim_afzal/work",
  //   color: "hover:bg-cyan-500/10 hover:border-cyan-500/30 hover:text-cyan-400",
  // },
  {
    label: "Email",
    href: "mailto:afzalqasim30@gmail.com",
    color: "hover:bg-pink-500/10 hover:border-pink-500/30 hover:text-pink-400",
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          _subject: `Portfolio message from ${form.name}`,
        }),
      });
      if (!res.ok) throw new Error("Formspree error");
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />
      <div className="orb w-[600px] h-[600px] bg-violet-600/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 fade-in">
          <div className="badge-pill bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4 inline-flex">
            <span className="dot-pulse bg-emerald-400" />
            Currently Available
          </div>
          <p className="text-sm font-mono text-slate-400 mb-5">
            Open to new projects starting immediately. Typical response time: within 24 hours.
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
            Let&apos;s Build Something{" "}
            <span className="gradient-text-violet">Useful</span>
          </h2>
          <p className="text-slate-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            I help startups, agencies and growing businesses build SaaS, ERP dashboards and AI features with clear workflows and production-ready code.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://calendly.com/afzalqasim30/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="shine-btn inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-bold rounded-xl text-base sm:text-lg transition-all duration-200 hover:shadow-2xl hover:shadow-violet-500/25 hover:-translate-y-0.5"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              Schedule a Free Discovery Call
            </a>
            <a
              href="#project-form"
              onClick={() => setTimeout(() => nameInputRef.current?.focus(), 200)}
              className="inline-flex items-center gap-2 px-7 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-violet-500/40 text-slate-200 font-semibold rounded-xl text-base sm:text-lg transition-all duration-200"
            >
              Send Project Details
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>

        <div id="project-form" className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3 fade-in">
            <div className="gradient-border rounded-2xl p-6 sm:p-8">
              <div className="font-mono text-xs text-slate-500 mb-5 uppercase tracking-wider">
                // Send Project Details
              </div>

              {status === "sent" ? (
                <div className="text-center py-12">
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-white text-xl mb-2">Message received!</h3>
                  <p className="text-slate-400 text-sm">I&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contact-name" className="text-xs text-slate-500 font-mono mb-1.5 block uppercase tracking-wider">Name</label>
                      <input
                        id="contact-name"
                        aria-label="Name"
                        ref={nameInputRef}
                        type="text"
                        name="name"
                        required
                        placeholder="Your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/5 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="text-xs text-slate-500 font-mono mb-1.5 block uppercase tracking-wider">Email</label>
                      <input
                        id="contact-email"
                        aria-label="Email"
                        type="email"
                        name="email"
                        required
                        placeholder="you@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/5 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="text-xs text-slate-500 font-mono mb-1.5 block uppercase tracking-wider">Project Details</label>
                    <textarea
                      id="contact-message"
                      aria-label="Project Details"
                      name="message"
                      required
                      rows={5}
                      placeholder="SaaS, ERP dashboard, AI workflow or API integration — share your scope and timeline..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full px-4 py-3 bg-white/3 border border-white/8 rounded-xl text-white placeholder-slate-600 text-sm focus:outline-none focus:border-violet-500/50 focus:bg-white/5 transition-all resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-sm text-red-400">
                      Couldn’t send right now. Email me at{" "}
                      <a href="mailto:afzalqasim30@gmail.com" className="underline hover:text-red-300">
                        afzalqasim30@gmail.com
                      </a>
                      .
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="shine-btn w-full py-3.5 bg-violet-600 hover:bg-violet-500 disabled:opacity-60 text-white font-semibold rounded-xl transition-all duration-200 shadow-lg shadow-violet-500/20 flex items-center justify-center gap-2"
                  >
                    {status === "sending" ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Project Details
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                        </svg>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Info panel */}
          <div className="lg:col-span-2 space-y-5 fade-in">
            <div className="rounded-xl bg-[#0f0f1a] border border-white/6 p-5">
              <div className="font-mono text-xs text-slate-500 mb-4 uppercase tracking-wider">// Links & Profiles</div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                {profileLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={l.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className={`flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/6 text-slate-300 transition-all ${l.color}`}
                  >
                    <span className="text-sm font-medium">{l.label}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="opacity-60">
                      <path d="M7 17L17 7M7 7h10v10"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-[#0f0f1a] border border-white/6 p-5">
              <div className="font-mono text-xs text-slate-500 mb-4 uppercase tracking-wider">// Quick Facts</div>
              <div className="space-y-2.5">
                {[
                  ["Location", "Based in Lahore, Remote-first"],
                  ["Response time", "Under 24 hours"],
                  ["Timezone", "PKT, UTC+5"],
                  ["Languages", "English, Urdu"],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between gap-2 text-sm">
                    <span className="text-slate-500">{label}</span>
                    <span className="text-slate-200 font-medium text-right">{val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
