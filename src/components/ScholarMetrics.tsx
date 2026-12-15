import { ExternalLink, TrendingUp } from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell,
} from "recharts";

interface ScholarMetricsProps {
  publications?: number;
  citations?: number;
  hIndex?: number;
  i10Index?: number;
  byYear?: { year: number; citations: number }[];
  scholarUrl?: string;
}

interface StatCardProps {
  label: string;
  value: number | string;
  sub?: string;
  accent?: boolean;
  index: number;
}

const StatCard = ({ label, value, sub, accent, index }: StatCardProps) => (
  <div
    className="flex flex-col items-center justify-center p-6 transition-all duration-200 group"
    style={{
      animationDelay: `${index * 80}ms`,
      borderRight: index < 3 ? "1px solid rgba(255,255,255,0.06)" : undefined,
    }}
    aria-label={`${label}: ${value}`}
  >
    <p
      className="text-[10px] font-bold uppercase tracking-widest mb-3 text-center"
      style={{ color: "rgba(255,255,255,0.3)" }}
    >
      {label}
    </p>
    <p
      className="font-black leading-none tracking-tight"
      style={{
        fontSize: "clamp(2.2rem, 4vw, 3rem)",
        background: accent
          ? "linear-gradient(135deg, #818cf8 0%, #38bdf8 100%)"
          : "linear-gradient(135deg, #f8fafc 0%, rgba(248,250,252,0.7) 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {value}
    </p>
    {sub && (
      <p
        className="text-[10px] mt-1.5 text-center font-medium"
        style={{ color: "rgba(255,255,255,0.25)" }}
      >
        {sub}
      </p>
    )}
  </div>
);

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-4 py-3 text-xs"
        style={{
          background: "#1a1a2e",
          border: "1px solid rgba(99,102,241,0.3)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        <p className="font-semibold text-white/80">{payload[0].payload.year}</p>
        <p style={{ color: "#818cf8" }}>{payload[0].value} citations</p>
      </div>
    );
  }
  return null;
};

const BAR_COLORS = ["#6366f1", "#818cf8", "#0ea5e9", "#38bdf8"];

export const ScholarMetrics = ({
  publications = 14,
  citations = 239,
  hIndex = 10,
  i10Index = 10,
  byYear = [
    { year: 2023, citations: 22 },
    { year: 2024, citations: 61 },
    { year: 2025, citations: 97 },
    { year: 2026, citations: 50 },
  ],
  scholarUrl = "https://scholar.google.com/citations?user=ZtjgHeMAAAAJ&hl=en",
}: ScholarMetricsProps) => {
  return (
    <section
      style={{
        background: "#0d0d16",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 py-14">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span
                className="inline-block h-px w-8 rounded-full"
                style={{ background: "linear-gradient(to right, #6366f1, #0ea5e9)" }}
              />
              <span
                className="text-[10px] font-bold uppercase tracking-widest"
                style={{ color: "#818cf8" }}
              >
                Research Impact
              </span>
            </div>
            <h2
              className="font-black tracking-tight leading-tight text-white"
              style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.2rem)" }}
            >
              Data speaks for itself
            </h2>
            <p
              className="text-[14px] mt-1"
              style={{ color: "rgba(255,255,255,0.4)" }}
            >
              Metrics sourced from Google Scholar · Updated 2026
            </p>
          </div>
          <a
            href={scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-4 py-1.5 transition-all shrink-0 hover:opacity-80"
            style={{
              color: "#818cf8",
              border: "1px solid rgba(99,102,241,0.3)",
              background: "rgba(99,102,241,0.08)",
            }}
          >
            View full profile
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Main card */}
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          {/* Top accent line */}
          <div
            className="h-px w-full"
            style={{ background: "linear-gradient(to right, #6366f1, #0ea5e9, transparent)" }}
          />

          {/* KPI Cards row */}
          <div className="grid grid-cols-2 sm:grid-cols-4">
            <StatCard label="Publications" value={publications} accent index={0} />
            <StatCard label="Citations" value={citations} sub="total" accent index={1} />
            <StatCard label="h-index" value={hIndex} sub="career" index={2} />
            <StatCard label="i10-index" value={i10Index} sub="career" index={3} />
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }} />

          {/* Chart */}
          <div className="p-6">
            <div className="flex items-center gap-2 mb-5">
              <TrendingUp className="w-3.5 h-3.5" style={{ color: "#818cf8" }} />
              <p
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: "rgba(255,255,255,0.4)" }}
              >
                Citations by Year
              </p>
            </div>
            <div className="h-[160px] sm:h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={byYear}
                  margin={{ top: 4, right: 8, left: -20, bottom: 0 }}
                >
                  <XAxis
                    dataKey="year"
                    stroke="rgba(255,255,255,0.2)"
                    style={{ fontSize: "12px", fill: "rgba(255,255,255,0.4)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="rgba(255,255,255,0.2)"
                    style={{ fontSize: "12px", fill: "rgba(255,255,255,0.4)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    content={<CustomTooltip />}
                    cursor={{ fill: "rgba(99,102,241,0.08)" }}
                  />
                  <Bar
                    dataKey="citations"
                    radius={[6, 6, 0, 0]}
                    animationDuration={700}
                    animationBegin={200}
                    maxBarSize={80}
                  >
                    {byYear.map((_, i) => (
                      <Cell key={i} fill={BAR_COLORS[i % BAR_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
