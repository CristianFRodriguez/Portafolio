import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { GraduationCap, Linkedin, Mail, Menu, X } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import { scholar, scholarDate } from "@/data/scholar";
import { publicationCount } from "@/data/publicaciones";

const NAV_LINKS = [
  { label: "Career",   href: "#timeline",     id: "timeline"    },
  { label: "Research", href: "#publications", id: "publications" },
  { label: "Contact",  href: "#contact",      id: "contact"     },
] as const;

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 sm:px-10 lg:px-14 py-3.5 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="flex items-center gap-3">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center shadow-sm shrink-0"
          style={{ background: "linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)" }}
        >
          <span className="text-white font-black text-sm tracking-tight">CR</span>
        </div>
        <div className="hidden sm:block leading-tight">
          <p className="text-sm font-bold text-white">Cristian F. Rodríguez</p>
          <p className="text-[10px] text-white/40 uppercase tracking-wider">Biomedical Engineer · Researcher</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-7">
        {NAV_LINKS.map(({ label, href, id }) => (
          <a
            key={label}
            href={href}
            className={`text-sm font-medium transition-colors relative ${
              activeId === id
                ? "text-indigo-400"
                : "text-white/60 hover:text-white"
            }`}
          >
            {label}
            {activeId === id && (
              <span
                className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                style={{ background: "linear-gradient(to right, #6366f1, #0ea5e9)" }}
              />
            )}
          </a>
        ))}
        <Button
          size="sm"
          className="text-xs px-5 rounded-full h-8 ml-2 font-semibold border-0"
          style={{ background: "linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)" }}
          onClick={() => {
            const link = document.createElement("a");
            link.href = "/CV_Cristian_Rodriguez_2025.docx";
            link.download = "CV_Cristian_Rodriguez_2025.docx";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
        >
          Download CV
        </Button>
      </div>

      <button
        className="md:hidden p-2 text-white/60 hover:text-white transition-colors"
        aria-label="Open menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#0a0a0f]/95 backdrop-blur-xl border-b border-white/[0.06] md:hidden">
          <div className="flex flex-col px-6 py-5 gap-5">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium text-white/70 hover:text-white transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
            <button
              className="text-left text-sm font-semibold text-white rounded-full px-5 py-2 w-fit"
              style={{ background: "linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)" }}
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/CV_Cristian_Rodriguez_2025.docx";
                link.download = "CV_Cristian_Rodriguez_2025.docx";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                setMenuOpen(false);
              }}
            >
              Download CV
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const SocialIcon = ({
  icon: Icon,
  href,
  label,
}: {
  icon: React.ElementType;
  href: string;
  label: string;
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
    style={{
      background: "rgba(255,255,255,0.06)",
      border: "1px solid rgba(255,255,255,0.1)",
      color: "rgba(255,255,255,0.6)",
    }}
    onMouseEnter={(e) => {
      (e.currentTarget as HTMLAnchorElement).style.background = "linear-gradient(135deg,#6366f1,#0ea5e9)";
      (e.currentTarget as HTMLAnchorElement).style.border = "1px solid transparent";
      (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
    }}
    onMouseLeave={(e) => {
      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.06)";
      (e.currentTarget as HTMLAnchorElement).style.border = "1px solid rgba(255,255,255,0.1)";
      (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.6)";
    }}
  >
    <Icon className="w-4 h-4" />
  </a>
);

const TERMINAL_LINES = [
  { type: "cmd", text: "./loading_data.sh" },
  { type: "out", text: "Loading dataset... ██████████████████ 100%" },
  { type: "cmd", text: "python train_model.py" },
  { type: "out", text: "Training model... ██████████████████ 100%" },
  { type: "cmd", text: "python discover_patterns.py" },
  { type: "out", text: "Discovering patterns... done" },
  { type: "cmd", text: "decision_engine --run" },
  { type: "out", text: "Better decisions enabled" },
  { type: "cmd", text: "" },
] as const;

const TerminalWidget = () => {
  const [visible, setVisible] = useState(1);

  useEffect(() => {
    if (visible >= TERMINAL_LINES.length) return;
    const t = setTimeout(() => setVisible((v) => v + 1), 600);
    return () => clearTimeout(t);
  }, [visible]);

  return (
    <div
      className="rounded-xl overflow-hidden max-w-sm"
      style={{
        border: "1px solid rgba(99,102,241,0.25)",
        boxShadow: "0 4px 32px rgba(99,102,241,0.15), 0 0 0 1px rgba(255,255,255,0.03)",
      }}
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: "#1a1a2e" }}>
        <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
        <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
        <span className="ml-auto font-mono text-[10px] text-white/30 tracking-wide">
          research.py
        </span>
      </div>
      <div
        className="px-4 py-3 font-mono text-[11px] leading-relaxed space-y-[3px]"
        style={{ background: "#0d0d1a" }}
      >
        {TERMINAL_LINES.slice(0, visible).map((line, i) =>
          line.type === "cmd" ? (
            <div key={i} className="text-white/90">
              <span className="text-indigo-400 select-none">$ </span>
              {line.text}
            </div>
          ) : (
            <div key={i} className="text-sky-400 pl-2">
              {line.text}
            </div>
          )
        )}
        {visible < TERMINAL_LINES.length && (
          <span className="inline-block w-[7px] h-[13px] bg-indigo-400 animate-pulse align-middle opacity-80" />
        )}
      </div>
    </div>
  );
};

const StatBadge = ({ value, label }: { value: string; label: string }) => (
  <div
    className="flex flex-col items-center px-4 py-2.5 rounded-xl"
    style={{
      background: "rgba(255,255,255,0.05)",
      border: "1px solid rgba(255,255,255,0.08)",
    }}
  >
    <span
      className="font-black text-xl leading-none tracking-tight"
      style={{
        background: "linear-gradient(135deg, #818cf8 0%, #38bdf8 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {value}
    </span>
    <span className="text-[9px] font-bold uppercase tracking-widest mt-1" style={{ color: "rgba(255,255,255,0.35)" }}>
      {label}
    </span>
  </div>
);

export const Hero = () => {
  return (
    <>
      <Navbar />

      <section
        className="hero-section"
        style={{
          padding: 0,
          minHeight: "100dvh",
          display: "grid",
          background: "#0a0a0f",
        }}
        aria-label="Hero section"
      >
        {/* Ambient background gradients */}
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse at 65% 40%, rgba(99,102,241,0.12) 0%, transparent 55%), " +
              "radial-gradient(ellipse at 20% 70%, rgba(14,165,233,0.08) 0%, transparent 50%)",
          }}
        />

        <div
          className="w-full grid lg:grid-cols-2 items-stretch relative z-10"
          style={{ minHeight: "100dvh" }}
        >

          {/* ── Left: Photo ────────────────────────────────────────────── */}
          <div className="order-2 lg:order-1 relative overflow-hidden h-[55vw] sm:h-[45vw] lg:h-auto lg:min-h-screen">
            <img
              src={profilePhoto}
              alt="Cristian Felipe Rodríguez Ospino — Instructor Professor in Biomedical Engineering"
              loading="eager"
              className="absolute inset-0 w-full h-full object-cover object-[62%_10%]"
              style={{ filter: "brightness(0.85) contrast(1.05)" }}
            />
            {/* Right fade into dark */}
            <div
              className="absolute inset-y-0 right-0 w-40 hidden lg:block"
              style={{ background: "linear-gradient(to right, transparent, #0a0a0f)" }}
              aria-hidden="true"
            />
            {/* Top fade */}
            <div
              className="absolute top-0 left-0 right-0 h-32"
              style={{ background: "linear-gradient(to bottom, #0a0a0f 0%, transparent 100%)" }}
              aria-hidden="true"
            />
            {/* Bottom fade */}
            <div
              className="absolute bottom-0 left-0 right-0 h-[35%]"
              style={{ background: "linear-gradient(to bottom, transparent 0%, #0a0a0f 100%)" }}
              aria-hidden="true"
            />
            {/* Indigo glow overlay on photo */}
            <div
              className="absolute inset-0 opacity-10"
              style={{ background: "linear-gradient(135deg, #6366f1 0%, transparent 60%)" }}
              aria-hidden="true"
            />
          </div>

          {/* ── Right: Content ────────────────────────────────────────── */}
          <div
            className="order-1 lg:order-2 relative flex flex-col justify-center px-10 sm:px-14 lg:px-16 xl:px-24 pt-20 pb-8 lg:pt-14 lg:pb-8 overflow-hidden"
          >
            {/* Subtle dot grid */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            <div className="relative z-10 space-y-5">

              {/* Tag line */}
              <div className="flex items-center gap-2">
                <div
                  className="h-px w-8"
                  style={{ background: "linear-gradient(to right, #6366f1, #0ea5e9)" }}
                />
                <span
                  className="text-[10px] font-bold uppercase tracking-widest"
                  style={{ color: "#818cf8" }}
                >
                  Biomedical Engineer · AI Researcher
                </span>
              </div>

              {/* Headline */}
              <h1
                style={{ fontSize: "clamp(2.4rem, 4.2vw, 3.8rem)" }}
                className="font-black leading-[1.04] tracking-tight text-white"
              >
                Shaping a<br />
                Better Future<br />
                <span
                  style={{
                    background: "linear-gradient(135deg, #818cf8 0%, #38bdf8 60%, #22d3ee 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Through Data
                </span>
              </h1>

              {/* Belief statement */}
              <p
                className="text-[15px] leading-relaxed max-w-[480px]"
                style={{ color: "rgba(255,255,255,0.55)" }}
              >
                I believe data, artificial intelligence and computational modeling can help us
                discover patterns, generate insight and make better decisions that shape the future.
              </p>

              {/* Signature + social */}
              <div className="flex items-center gap-3 flex-wrap pt-1">
                <p
                  style={{
                    fontFamily: "'Dancing Script', cursive",
                    fontSize: "clamp(2rem, 3.4vw, 2.8rem)",
                    lineHeight: 1,
                    color: "rgba(255,255,255,0.85)",
                  }}
                  aria-label="Cristian F. Rodríguez"
                >
                  Cristian F. Rodríguez
                </p>
                <div className="flex items-center gap-2">
                  <SocialIcon icon={GraduationCap} href="https://scholar.google.com/citations?user=ZtjgHeMAAAAJ&hl=en" label="Google Scholar" />
                  <SocialIcon icon={Linkedin} href="https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/" label="LinkedIn" />
                  <SocialIcon icon={Mail} href="mailto:cf.rodriguez@uniandes.edu.co" label="Email" />
                </div>
              </div>

              {/* Stats row */}
              <div className="flex flex-wrap gap-2 pt-1">
                <StatBadge value={String(scholar.citas)} label="Citations" />
                <StatBadge value={`h:${scholar.h}`} label="h-index" />
                <StatBadge value={String(publicationCount)} label="Publications" />
                <StatBadge value="4.9/5" label="Teaching" />
              </div>

              {/* Credential strip */}
              <div
                className="pt-4 flex flex-wrap items-center gap-x-4 gap-y-1"
                style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
              >
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Biomedical Engineer
                </span>
                <span style={{ color: "rgba(255,255,255,0.15)" }} className="text-xs">·</span>
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Universidad de los Andes
                </span>
                <span style={{ color: "rgba(255,255,255,0.15)" }} className="text-xs">·</span>
                <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "rgba(255,255,255,0.3)" }}>
                  {scholar.citas} Citations · h-index {scholar.h} · Google Scholar, {scholarDate}
                </span>
              </div>

              {/* Terminal widget */}
              <TerminalWidget />

            </div>
          </div>

        </div>
      </section>
    </>
  );
};
