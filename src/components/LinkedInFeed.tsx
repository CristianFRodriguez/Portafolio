import { ExternalLink, Linkedin, Rss } from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/";

const NEWS = [
  {
    date: "Dec 2026",
    tag: "Training",
    title: "AI & Data Science workshop at Contraloría General de la República",
    summary:
      "Delivered a hands-on intensive workshop on applied machine learning and data pipelines for public-sector analysts.",
  },
  {
    date: "Nov 2026",
    tag: "Research",
    title: "New publication: h-index reaches 10 with 239 total citations",
    summary:
      "Milestone in academic impact — 14 peer-reviewed papers, 10 h-index and i10-index, as measured on Google Scholar.",
  },
  {
    date: "Oct 2026",
    tag: "Teaching",
    title: "Corporate training program for BBVA Colombia on Data Literacy",
    summary:
      "Facilitated a multi-session program covering data storytelling, Python fundamentals, and AI ethics for the analytics team.",
  },
  {
    date: "Sep 2026",
    tag: "Training",
    title: "Ecopetrol: AI tools for engineering and operations",
    summary:
      "Workshop on predictive maintenance, anomaly detection, and practical use of LLMs in industrial settings.",
  },
];

const TAG_COLORS: Record<string, string> = {
  Training: "bg-blue-50 text-blue-700 border-blue-200",
  Research: "bg-teal-50 text-teal-700 border-teal-200",
  Teaching: "bg-slate-100 text-slate-600 border-slate-200",
};

export const LinkedInFeed = () => (
  <section className="bg-slate-50/60 border-y border-slate-100 py-14">
    <div className="max-w-5xl mx-auto px-6 sm:px-10">

      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span
              className="inline-block h-1 w-10 rounded-full"
              style={{ background: "linear-gradient(to right, #1d4ed8, #0891b2)" }}
            />
            <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">
              Latest Activity
            </span>
          </div>
          <h2
            className="font-black text-slate-900 tracking-tight leading-tight"
            style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}
          >
            News & Updates
          </h2>
          <p className="text-[14px] text-slate-500 mt-1">
            Recent training, research milestones, and academic highlights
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

      <div className="grid gap-4 sm:grid-cols-2">
        {NEWS.map((item, i) => (
          <a
            key={i}
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border ${TAG_COLORS[item.tag] ?? "bg-slate-100 text-slate-600 border-slate-200"}`}
              >
                {item.tag}
              </span>
              <span className="text-[11px] text-slate-400">{item.date}</span>
            </div>
            <p className="font-bold text-slate-900 text-sm leading-snug group-hover:text-blue-700 transition-colors">
              {item.title}
            </p>
            <p className="text-[13px] text-slate-500 leading-relaxed line-clamp-2">
              {item.summary}
            </p>
            <div className="flex items-center gap-1 mt-auto pt-1 text-[11px] text-blue-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
              <Rss className="w-3 h-3" /> View on LinkedIn
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);
