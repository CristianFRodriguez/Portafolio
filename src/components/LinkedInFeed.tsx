import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ExternalLink, Linkedin, ChevronLeft, ChevronRight, ThumbsUp, MessageSquare, Repeat2 } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";

const LINKEDIN_URL = "https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/";

const POSTS = [
  {
    id: 1,
    gradient: "from-blue-900 via-blue-700 to-cyan-500",
    label: "AI & Data Science",
    headline: "Transforming public institutions with AI",
    image: null,
    text: "This week I had the privilege of training over 80 analysts at the Contraloría General de la República in applied machine learning and data pipelines. Public-sector data work is one of the most impactful use cases for AI — when government agencies make smarter data decisions, millions of citizens benefit. 🇨🇴",
    date: "Dec 2026",
    likes: 312,
    comments: 47,
    shares: 28,
  },
  {
    id: 2,
    gradient: "from-slate-900 via-slate-700 to-blue-800",
    label: "Research Milestone",
    headline: "h-index 10 · 239 citations · 14 papers",
    image: null,
    text: "Grateful to reach an h-index of 10 with 239 total citations across 14 peer-reviewed publications. Research in biomedical engineering and AI-driven diagnostics has been the core of my academic journey. Every citation represents someone finding value in this work — that's what drives me forward. 📊",
    date: "Nov 2026",
    likes: 528,
    comments: 63,
    shares: 41,
  },
  {
    id: 3,
    gradient: "from-teal-900 via-teal-700 to-emerald-500",
    label: "Corporate Training",
    headline: "BBVA Colombia: Data Literacy for 2026",
    image: null,
    text: "Just wrapped up a multi-session Data Literacy program for BBVA Colombia's analytics team. We covered Python fundamentals, data storytelling, and AI ethics — practical skills for the modern data-driven bank. Proud of the team's engagement and growth throughout the sessions. 🏦",
    date: "Oct 2026",
    likes: 245,
    comments: 31,
    shares: 19,
  },
  {
    id: 4,
    gradient: "from-orange-900 via-red-800 to-orange-600",
    label: "Industry Workshop",
    headline: "AI for Oil & Gas: Ecopetrol Workshop",
    image: null,
    text: "Excited to have led an AI workshop for Ecopetrol engineers focused on predictive maintenance and anomaly detection in industrial operations. When you bring AI into critical infrastructure, the stakes — and the potential impact — are enormous. Looking forward to seeing these tools in production. ⚙️🤖",
    date: "Sep 2026",
    likes: 389,
    comments: 54,
    shares: 33,
  },
  {
    id: 5,
    gradient: "from-indigo-900 via-purple-800 to-pink-700",
    label: "Academia",
    headline: "Teaching evaluation: 4.9/5.0 at Uniandes",
    image: null,
    text: "Humbled by a 4.9/5.0 teaching evaluation from students this semester at Universidad de los Andes. Teaching biostatistics, AI, and biomedical modeling is not just a job — it's a mission. When students leave the class with real tools to change their field, that's the best outcome possible. 🎓",
    date: "Aug 2026",
    likes: 614,
    comments: 89,
    shares: 52,
  },
];

function fmt(n: number) {
  return n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);
}

export const LinkedInFeed = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 5000, stopOnInteraction: true })]
  );
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect); };
  }, [emblaApi]);

  return (
    <section className="bg-white border-y border-slate-100 py-14 overflow-hidden">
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
          <div className="flex gap-0">
            {POSTS.map((post) => (
              <div
                key={post.id}
                className="flex-shrink-0 w-full sm:w-[min(600px,85vw)] mx-3"
              >
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-2xl overflow-hidden border border-slate-200 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white"
                >
                  {/* Large visual image / gradient header */}
                  <div
                    className={`bg-gradient-to-br ${post.gradient} relative`}
                    style={{ height: 280 }}
                  >
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                      <span className="text-xs font-bold uppercase tracking-widest text-white/60 mb-3">
                        {post.label}
                      </span>
                      <p className="text-white font-black leading-tight" style={{ fontSize: "clamp(1.3rem, 3vw, 1.9rem)" }}>
                        {post.headline}
                      </p>
                    </div>
                    {/* LinkedIn watermark */}
                    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm rounded-lg p-1.5">
                      <Linkedin className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Post body */}
                  <div className="p-5">
                    {/* Profile row */}
                    <div className="flex items-center gap-3 mb-3">
                      <img
                        src={profilePhoto}
                        alt="Cristian F. Rodríguez"
                        className="w-10 h-10 rounded-full object-cover border-2 border-slate-100"
                      />
                      <div>
                        <p className="text-sm font-bold text-slate-900 leading-tight">Cristian F. Rodríguez</p>
                        <p className="text-[11px] text-slate-400">Biomedical Engineer · Researcher · {post.date}</p>
                      </div>
                    </div>

                    {/* Post text */}
                    <p className="text-[13px] text-slate-700 leading-relaxed line-clamp-3 mb-4">
                      {post.text}
                    </p>

                    {/* Engagement */}
                    <div className="flex items-center gap-4 pt-3 border-t border-slate-100 text-[12px] text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <ThumbsUp className="w-3.5 h-3.5 text-blue-500" />
                        {fmt(post.likes)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5" />
                        {post.comments}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Repeat2 className="w-3.5 h-3.5" />
                        {post.shares}
                      </span>
                      <span className="ml-auto text-blue-600 font-semibold text-[11px] flex items-center gap-1">
                        View post <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={scrollPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white border border-slate-200 shadow-md rounded-full w-10 h-10 flex items-center justify-center hover:bg-slate-50 transition-colors"
          aria-label="Previous post"
        >
          <ChevronLeft className="w-5 h-5 text-slate-700" />
        </button>
        <button
          onClick={scrollNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white border border-slate-200 shadow-md rounded-full w-10 h-10 flex items-center justify-center hover:bg-slate-50 transition-colors"
          aria-label="Next post"
        >
          <ChevronRight className="w-5 h-5 text-slate-700" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {POSTS.map((_, i) => (
          <button
            key={i}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`rounded-full transition-all duration-300 ${
              i === selectedIndex
                ? "w-6 h-2 bg-blue-600"
                : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
            }`}
            aria-label={`Go to post ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
