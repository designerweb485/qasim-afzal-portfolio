import { useEffect, useRef } from "react";

interface Testimonial {
  quote: string;
  author: string;
  source: string;
  platform: "LinkedIn" | "Fiverr" | "Upwork";
  stars?: number;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "Muhammad Qasim Afzal is one of the most dedicated professionals I’ve worked with and is willing to put that extra help whenever you need it. His expertise as a full-stack developer has been instrumental in our team's success, consistently delivering efficient solutions across various projects.",
    author: "Iqra Anwar",
    source: "LinkedIn Recommendation",
    platform: "LinkedIn",
  },
  {
    quote:
      "Worked very hard to get this done in a timely manner, we ran into some issues with hosting which wasn't the fault of fancycloud and we worked together, staying in constant contact to resolve them and work around them. 10/10 would recommend and will use again!",
    author: "marcbusby",
    source: "Fiverr Client, 5 stars",
    platform: "Fiverr",
    stars: 5,
  },
  {
    quote:
      "Very professional. Very hardworking and understanding. Delivered accordingly and I will continue to work with him.",
    author: "jammie_codes2",
    source: "Fiverr Client, 5 stars",
    platform: "Fiverr",
    stars: 5,
  },
  {
    quote: "Did a great job with the Frontend UI updates.",
    author: "Upwork Client",
    source: "Frontend UI Updates, 5 stars",
    platform: "Upwork",
    stars: 5,
  },
  {
    quote: "Good freelancer. Very attentive to directions. Would recommend!",
    author: "Upwork Client",
    source: "Paid Interview Task, 5 stars",
    platform: "Upwork",
    stars: 5,
  },
];

const platformStyles: Record<Testimonial["platform"], string> = {
  LinkedIn: "text-blue-400 bg-blue-400/10 border-blue-400/20",
  Fiverr: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20",
  Upwork: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
};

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
    <section id="testimonials" ref={sectionRef} className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-14 fade-in">
          <div className="badge-pill bg-pink-500/10 border border-pink-500/20 text-pink-400 mb-4 inline-flex">
            <span className="dot-pulse bg-pink-400" />
            Testimonials
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Verified client &{" "}
            <span className="gradient-text-violet">team feedback</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl">
            Real reviews from LinkedIn, Fiverr, and Upwork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`fade-in card-glow rounded-2xl bg-[#0f0f1a] border border-white/6 p-6 flex flex-col justify-between ${
                i === 0 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`badge-pill border text-[10px] ${platformStyles[t.platform]}`}>
                    {t.platform}
                  </span>
                  {t.stars && (
                    <span className="text-amber-400 text-xs font-mono" aria-label={`${t.stars} out of 5 stars`}>
                      {"★".repeat(t.stars)}
                    </span>
                  )}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  “{t.quote}”
                </p>
              </div>

              <div className="pt-4 border-t border-white/5">
                <div className="font-display font-bold text-white text-sm">{t.author}</div>
                <div className="text-slate-500 text-xs font-mono mt-0.5">{t.source}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
