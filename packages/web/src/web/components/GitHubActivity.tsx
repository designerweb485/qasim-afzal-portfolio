import { useEffect, useRef, useState } from "react";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

const USER = "designerweb485";
const LEVEL_BG = [
  "bg-white/5",
  "bg-emerald-900",
  "bg-emerald-700",
  "bg-emerald-500",
  "bg-emerald-400",
] as const;

export default function GitHubActivity() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [error, setError] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`)
      .then((r) => {
        if (!r.ok) throw new Error("fetch failed");
        return r.json();
      })
      .then((data: { contributions: Day[]; total: Record<string, number> }) => {
        if (cancelled) return;
        setDays(data.contributions);
        const sum =
          data.total.lastYear ??
          Object.values(data.total).reduce((a, b) => a + b, 0);
        setTotal(sum);
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Mobile: scroll heatmap to the recent (right) end
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || !days) return;
    el.scrollLeft = el.scrollWidth;
  }, [days]);

  return (
    <div className="fade-in rounded-2xl bg-[#0f0f1a] border border-white/6 p-5 sm:p-8 mb-16">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <div className="font-mono text-xs text-slate-500 mb-2 uppercase tracking-wider">
            // GitHub activity
          </div>
          <h3 className="font-display font-bold text-white text-lg sm:text-xl">
            {total != null ? (
              <>
                <span className="text-emerald-400">{total.toLocaleString()}</span>{" "}
                contributions in the last year
              </>
            ) : error ? (
              "GitHub activity"
            ) : (
              "Loading contributions…"
            )}
          </h3>
        </div>
        <a
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors shrink-0"
        >
          @{USER} →
        </a>
      </div>

      {error && (
        <p className="text-slate-500 text-sm">
          Couldn’t load the live graph.{" "}
          <a
            href={`https://github.com/${USER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300"
          >
            View on GitHub
          </a>
        </p>
      )}

      {days && (
        <>
          {/* Mobile: fixed square cells + horizontal scroll. Desktop: stretch full width. */}
          <div
            ref={scrollerRef}
            className="overflow-x-auto overscroll-x-contain -mx-1 px-1 pb-1 [scrollbar-width:thin]"
          >
            <div
              className="grid w-max md:w-full gap-[3px] [grid-template-rows:repeat(7,11px)] [grid-auto-flow:column] [grid-auto-columns:11px] md:[grid-auto-columns:minmax(0,1fr)]"
              title="GitHub contributions"
            >
              {days.map((d) => (
                <div
                  key={d.date}
                  className={`rounded-[2px] ${LEVEL_BG[d.level]}`}
                  title={`${d.date}: ${d.count} contribution${d.count === 1 ? "" : "s"}`}
                />
              ))}
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 text-xs text-slate-500 font-mono">
            <span className="md:hidden">Swipe for full year →</span>
            <span className="hidden md:inline">contributions per day</span>
            <div className="flex items-center gap-1.5 ml-auto">
              <span>Less</span>
              {LEVEL_BG.map((bg, i) => (
                <span key={i} className={`w-2.5 h-2.5 rounded-[2px] ${bg}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
