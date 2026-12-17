export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: "Portfolio", href: "https://qasim-afzal-portfolio.vercel.app/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-qasim-afzal/" },
    { label: "GitHub", href: "https://github.com/designerweb485" },
    { label: "Upwork", href: "https://www.upwork.com/freelancers/~01bfe99fb11cc7e9e8?viewMode=1" },
    // Hidden for now — uncomment to show Contra again
    // { label: "Contra", href: "https://contra.com/m_qasim_afzal/work" },
  ];

  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-display font-bold text-xs">
              Q
            </div>
            <span className="font-display font-semibold text-slate-300 text-sm">
              Muhammad Qasim Afzal
            </span>
          </div>

          <div className="text-center text-xs text-slate-500 font-mono">
            <span>© {year} Muhammad Qasim Afzal — SaaS, ERP & AI Integrations</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-400 hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/3 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-600">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            AI prepares. Human confirms. System records.
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            PKT (UTC+5)
          </span>
        </div>
      </div>
    </footer>
  );
}
