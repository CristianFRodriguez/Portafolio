import { useState, useEffect, useCallback, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ExternalLink, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { publicationsData, publicationCount, type Publication } from "@/data/publicaciones";

// Sort publications by year (newest first)
const publications = [...publicationsData].sort((a, b) => b.year - a.year);

export const Publications = () => {
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % publications.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + publications.length) % publications.length);
  }, []);

  useEffect(() => {
    if (paused || publications.length <= 1) return;
    intervalRef.current = setInterval(next, 5000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [next, paused]);

  const pub = publications[current] ?? publications[0];

  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6" style={{ background: "#0a0a0f" }}>
      <div className="container mx-auto max-w-5xl">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span
              className="inline-block h-1 w-10 rounded-full"
              style={{ background: "linear-gradient(to right, #6366f1, #0ea5e9)" }}
            />
            <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#818cf8" }}>Research</span>
            <span
              className="inline-block h-px w-8 rounded-full"
              style={{ background: "linear-gradient(to left, #6366f1, #0ea5e9)" }}
            />
          </div>
          <h2
            style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}
            className="font-black tracking-tight leading-tight mb-3 text-white"
          >
            <BookOpen className="inline-block w-8 h-8 mr-2 align-middle" style={{ color: "#6366f1" }} aria-hidden="true" />
            Peer-Reviewed Publications
          </h2>
          <p className="text-[15px] max-w-2xl mx-auto" style={{ color: "rgba(255,255,255,0.45)" }}>
            {publicationCount} scientific contributions across AI-driven modeling, nanomaterials, and
            computational biomedical engineering — from pattern discovery to clinical insight.
          </p>
        </div>


        {/* Hero Slider */}
        {pub && (
          <>
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl cursor-pointer select-none min-h-[320px] sm:min-h-[420px] lg:min-h-[480px]"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onClick={() => setSelectedPublication(pub)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && setSelectedPublication(pub)}
              aria-label={`View details for ${pub.title}`}
            >
              {/* Background image */}
              <div className="absolute inset-0">
                {pub.image ? (
                  <img
                    src={pub.image}
                    alt=""
                    className="w-full h-full object-cover transition-opacity duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                    <BookOpen className="w-24 h-24 text-white/20" />
                  </div>
                )}
                {/* Dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/10" />
              </div>

              {/* Year + type badges top-left */}
              <div className="absolute top-5 left-5 flex gap-2 z-10">
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold">
                  {pub.year}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs">
                  {pub.type}
                </span>
              </div>

              {/* Counter top-right */}
              <div className="absolute top-5 right-5 z-10 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-bold">
                {current + 1} / {publications.length}
              </div>

              {/* Content at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 lg:p-10 z-10">
                <p className="text-white/60 italic text-sm mb-2 line-clamp-1">{pub.journal}</p>
                <h3
                  className="text-white font-black leading-tight mb-4 max-w-3xl"
                  style={{ fontSize: "clamp(1.1rem, 2.2vw, 1.6rem)" }}
                >
                  {pub.title}
                </h3>
                <div className="flex flex-wrap gap-2 mb-5">
                  {pub.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Button
                  asChild
                  className="bg-white text-slate-900 hover:bg-white/90 font-bold shadow-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View paper: ${pub.title}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" aria-hidden="true" />
                    View Paper
                  </a>
                </Button>
              </div>

              {/* Left arrow */}
              <button
                className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                onClick={(e) => { e.stopPropagation(); prev(); }}
                aria-label="Previous publication"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Right arrow */}
              <button
                className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                onClick={(e) => { e.stopPropagation(); next(); }}
                aria-label="Next publication"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Dot indicators */}
            <div className="flex justify-center gap-1.5 mt-4" role="tablist" aria-label="Publication indicators">
              {publications.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to publication ${i + 1}`}
                  onClick={() => setCurrent(i)}
                  className="h-1.5 rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? "1.5rem" : "0.375rem",
                    background: i === current ? "#6366f1" : "rgba(255,255,255,0.2)",
                  }}
                />
              ))}
            </div>
          </>
        )}

        {/* Modal Dialog */}
        <Dialog open={!!selectedPublication} onOpenChange={() => setSelectedPublication(null)}>
          <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto" style={{ background: "#111118", border: "1px solid rgba(255,255,255,0.08)" }}>
            {selectedPublication && (
              <>
                <DialogHeader>
                  <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <span className="shrink-0 text-xs sm:text-sm px-2 py-1 rounded" style={{ background: "rgba(99,102,241,0.15)", color: "#818cf8" }}>
                      {selectedPublication.year}
                    </span>
                    <span className="text-xs sm:text-sm px-2 py-1 rounded" style={{ border: "1px solid rgba(99,102,241,0.3)", color: "#a5b4fc" }}>
                      {selectedPublication.type}
                    </span>
                  </div>
                  <DialogTitle className="text-xl sm:text-2xl leading-tight pr-8 text-white">
                    {selectedPublication.title}
                  </DialogTitle>
                  <DialogDescription className="italic text-sm sm:text-base mt-2" style={{ color: "rgba(255,255,255,0.45)" }}>
                    {selectedPublication.journal}
                  </DialogDescription>
                </DialogHeader>

                {selectedPublication.image && (
                  <img
                    src={selectedPublication.image}
                    alt={`${selectedPublication.title} - visual abstract`}
                    loading="lazy"
                    className="w-full h-48 sm:h-64 object-cover rounded-lg my-4"
                  />
                )}

                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-base sm:text-lg mb-2 text-white">Summary</h4>
                    <p className="text-sm sm:text-base leading-relaxed" style={{ color: "rgba(255,255,255,0.6)" }}>
                      {selectedPublication.summary}
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold text-sm mb-2 text-white">Research Areas</h4>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {selectedPublication.tags.map((tag, idx) => (
                        <span key={idx} className="text-xs px-2 py-1 rounded" style={{ background: "rgba(99,102,241,0.1)", color: "#a5b4fc", border: "1px solid rgba(99,102,241,0.2)" }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedPublication.link !== "#" && (
                    <Button asChild className="w-full sm:w-auto min-h-[44px]">
                      <a
                        href={selectedPublication.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2"
                        aria-label={`View full paper: ${selectedPublication.title}`}
                      >
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        View Full Paper
                      </a>
                    </Button>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};
