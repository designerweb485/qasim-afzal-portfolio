import { useEffect, useRef, useState } from "react";

const FORMSPREE_ENDPOINT =
  import.meta.env.VITE_FORMSPREE_ENDPOINT || "https://formspree.io/f/xeagnvwk";

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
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

  const links = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-qasim-afzal/",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
        </svg>
      ),
      color: "hover:bg-blue-500/10 hover:border-blue-500/30 hover:text-blue-400",
    },
    {
      label: "GitHub",
      href: "https://github.com/designerweb485",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
        </svg>
      ),
      color: "hover:bg-slate-500/10 hover:border-slate-400/30 hover:text-slate-300",
    },
    {
      label: "Email",
      href: "mailto:afzalqasim30@gmail.com",
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      color: "hover:bg-violet-500/10 hover:border-violet-500/30 hover:text-violet-400",
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="relative py-24 overflow-hidden">
      {/* Top gradient divider */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="orb w-[600px] h-[600px] bg-violet-600/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Hero CTA */}
        <div className="text-center mb-16 fade-in">
          <div className="badge-pill bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-4 inline-flex">
            <span className="dot-pulse bg-violet-400" />
            Let's Build Together
          </div>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5">
            Let's Build Something{" "}
            <span className="gradient-text-violet">Exceptional</span>
          </h2>
          <p className="text-slate-400 text-xl max-w-2xl mx-auto mb-8">
            Open to senior full-stack roles and freelance builds — SaaS, web, APIs, and healthcare systems.
          </p>

          {/* Booking CTA */}
          <a
            href="https://calendly.com/afzalqasim30/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="shine-btn inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-cyan-600 text-white font-bold rounded-xl text-lg transition-all duration-200 hover:shadow-2xl hover:shadow-violet-500/25 hover:-translate-y-0.5"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            Schedule a Free Discovery Call
          </a>
        </div>

        {/* Two column: form + info */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3 fade-in">
            <div className="gradient-border rounded-2xl p-6 sm:p-8">
              <div className="font-mono text-xs text-slate-500 mb-5 uppercase tracking-wider">
                // Or send a message
              </div>

              {status === "sent" ? (
                <div className="text-center py-12">
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="font-display font-bold text-white text-xl mb-2">Message received!</h3>
                  <p className="text-slate-400 text-sm">I'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-slate-500 font-mono mb-1.5 block uppercase tracking-wider">Name</label>
                      <input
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
                      <label className="text-xs text-slate-500 font-mono mb-1.5 block uppercase tracking-wider">Email</label>
                      <input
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
                    <label className="text-xs text-slate-500 font-mono mb-1.5 block uppercase tracking-wider">Message</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Role, freelance project, timeline — whatever you want to discuss..."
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
                        Send Message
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
            {/* Availability */}
            <div className="rounded-xl bg-[#0f0f1a] border border-white/6 p-5">
              <div className="badge-pill bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-3 inline-flex">
                <span className="dot-pulse bg-emerald-400" />
                Currently Available
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Open to new projects starting <strong className="text-white">immediately</strong>. Typical response time: <strong className="text-white">within 24 hours</strong>.
              </p>
            </div>

            {/* Links */}
            <div className="rounded-xl bg-[#0f0f1a] border border-white/6 p-5">
              <div className="font-mono text-xs text-slate-500 mb-4 uppercase tracking-wider">// Connect</div>
              <div className="space-y-3">
                {links.map((l, i) => (
                  <a
                    key={i}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/6 text-slate-400 transition-all ${l.color}`}
                  >
                    {l.icon}
                    <span className="text-sm font-medium">{l.label}</span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto opacity-40">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick facts */}
            <div className="rounded-xl bg-[#0f0f1a] border border-white/6 p-5">
              <div className="font-mono text-xs text-slate-500 mb-4 uppercase tracking-wider">// Quick facts</div>
              <div className="space-y-2">
                {[
                  ["📍", "Based in Lahore", "Remote-first"],
                  ["⏰", "Response time", "< 24 hours"],
                  ["🕐", "Timezone", "PKT (UTC+5)"],
                  ["💬", "Languages", "English, Urdu"],
                ].map(([icon, label, val], i) => (
                  <div key={i} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-500">
                      <span>{icon}</span>
                      {label}
                    </span>
                    <span className="text-slate-300 font-medium">{val}</span>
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
