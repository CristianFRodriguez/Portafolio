import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ExternalLink, Linkedin, ChevronLeft, ChevronRight } from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/";

const POST_IDS = [
  "7538087930012217344",
  "7537237379590324226",
  "7536503893275373569",
  "7529347924837744640",
  "7520604498612895744",
  "7510857971757690880",
  "7502448246875922432",
  "7497705107464249344",
  "7465110180297437185",
];

export const LinkedInFeed = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [loaded, setLoaded] = useState<boolean[]>(POST_IDS.map((_, i) => i === 0));

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const idx = emblaApi.selectedScrollSnap();
      setSelectedIndex(idx);
      setLoaded(prev => {
        if (prev[idx]) return prev;
        const next = [...prev];
        next[idx] = true;
        return next;
      });
    };
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="bg-slate-50 border-y border-slate-100 py-14 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="inline-block h-1 w-10 rounded-full"
                style={{ background: "linear-gradient(to right, #1d4ed8, #0891b2)" }}
              />
              <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">
                LinkedIn · Latest Posts
              </span>
            </div>
            <h2
              className="font-black text-slate-900 tracking-tight leading-tight"
              style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}
            >
              News & Updates
            </h2>
            <p className="text-[14px] text-slate-500 mt-1">
              Latest activity from my LinkedIn profile
            </p>
          </div>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] rounded-full px-4 py-2 transition-colors shrink-0 shadow-sm"
          >
            <Linkedin className="w-3.5 h-3.5" />
            Follow on LinkedIn
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        </div>
      </div>

      {/* Carousel */}
      <div className="relative">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex items-start">
            {POST_IDS.map((id, i) => (
              <div
                key={id}
                className="flex-shrink-0 flex justify-center px-3"
                style={{ width: "min(540px, 90vw)", margin: "0 auto" }}
              >
                <div
                  className="w-full rounded-2xl overflow-hidden shadow-md bg-white border border-slate-200"
                  style={{ minHeight: 560 }}
                >
                  {loaded[i] ? (
                    <iframe
                      src={`https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:${id}`}
                      width="100%"
                      height="560"
                      frameBorder="0"
                      allowFullScreen
                      title={`LinkedIn post ${i + 1}`}
                      className="block"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-[560px] bg-slate-100">
                      <div className="flex flex-col items-center gap-3 text-slate-400">
                        <Linkedin className="w-8 h-8" />
                        <span className="text-sm">Loading post…</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={scrollPrev}
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 bg-white border border-slate-200 shadow-lg rounded-full w-11 h-11 flex items-center justify-center hover:bg-slate-50 transition-colors"
          aria-label="Post anterior"
        >
          <ChevronLeft className="w-5 h-5 text-slate-700" />
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 bg-white border border-slate-200 shadow-lg rounded-full w-11 h-11 flex items-center justify-center hover:bg-slate-50 transition-colors"
          aria-label="Post siguiente"
        >
          <ChevronRight className="w-5 h-5 text-slate-700" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {POST_IDS.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === selectedIndex
                ? "w-6 h-2 bg-[#0A66C2]"
                : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
            }`}
            aria-label={`Post ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
