export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 flex items-center justify-center text-white font-display font-bold text-xs">
              Q
            </div>
            <span className="font-display font-semibold text-slate-400 text-sm">
              Muhammad Qasim Afzal
            </span>
          </div>

          {/* Center */}
          <div className="text-center text-xs text-slate-600 font-mono">
            <span>© {year} Muhammad Qasim Afzal — All rights reserved</span>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4">
            {[
              { label: "LinkedIn", href: "https://linkedin.com/in/muhammad-qasim-afzal" },
              { label: "GitHub", href: "https://github.com/muhammadqasimafzal" },
              { label: "Email", href: "mailto:muhammadqasimafzal.mqa@gmail.com" },
            ].map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Status bar (bento-inspired) */}
        <div className="mt-8 pt-6 border-t border-white/3 flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-700">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            All systems operational
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            React + TypeScript
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
            Deployed on Cloud
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
            PKT — Pakistan
          </span>
        </div>
      </div>
    </footer>
  );
}
