import { Mail, Linkedin, GraduationCap } from "lucide-react";

const ContactCard = ({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href: string;
}) => (
  <a
    href={href}
    target={href.startsWith("mailto") ? undefined : "_blank"}
    rel="noopener noreferrer"
    className="flex flex-col items-center gap-3 p-6 rounded-2xl transition-all duration-300 group hover:-translate-y-1"
    style={{
      background: "rgba(255,255,255,0.03)",
      border: "1px solid rgba(255,255,255,0.07)",
    }}
    onMouseEnter={(e) => {
      (e.currentTarget as HTMLAnchorElement).style.border = "1px solid rgba(99,102,241,0.4)";
      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(99,102,241,0.06)";
      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 8px 32px rgba(99,102,241,0.15)";
    }}
    onMouseLeave={(e) => {
      (e.currentTarget as HTMLAnchorElement).style.border = "1px solid rgba(255,255,255,0.07)";
      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(255,255,255,0.03)";
      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
    }}
    aria-label={label}
  >
    <div
      className="w-11 h-11 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200"
      style={{ background: "linear-gradient(135deg, #6366f1 0%, #0ea5e9 100%)" }}
    >
      <Icon className="w-5 h-5 text-white" />
    </div>
    <div className="text-center">
      <p
        className="text-[10px] font-bold uppercase tracking-widest mb-0.5"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        {label}
      </p>
      <p
        className="text-sm font-semibold transition-colors break-all group-hover:text-indigo-400"
        style={{ color: "rgba(255,255,255,0.75)" }}
      >
        {value}
      </p>
    </div>
  </a>
);

export const Contact = () => {
  return (
    <section
      style={{
        background: "#0a0a0f",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-16 sm:py-20">

        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span
              className="inline-block h-px w-8 rounded-full"
              style={{ background: "linear-gradient(to right, #6366f1, #0ea5e9)" }}
            />
            <span
              className="text-[10px] font-bold uppercase tracking-widest"
              style={{ color: "#818cf8" }}
            >
              Let's Connect
            </span>
            <span
              className="inline-block h-px w-8 rounded-full"
              style={{ background: "linear-gradient(to left, #6366f1, #0ea5e9)" }}
            />
          </div>
          <h2
            className="font-black tracking-tight leading-tight mb-4 text-white"
            style={{ fontSize: "clamp(1.8rem, 3vw, 2.6rem)" }}
          >
            Shape the future together
          </h2>
          <p
            className="text-[15px] leading-relaxed max-w-xl mx-auto"
            style={{ color: "rgba(255,255,255,0.45)" }}
          >
            If you're working on data-driven biomedical solutions, AI for healthcare,
            or computational modeling — I'd love to collaborate, discuss, or contribute.
            The best insights emerge from conversation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-12">
          <ContactCard
            icon={Mail}
            label="Email"
            value="cf.rodriguez@uniandes.edu.co"
            href="mailto:cf.rodriguez@uniandes.edu.co"
          />
          <ContactCard
            icon={Linkedin}
            label="LinkedIn"
            value="cristian-felipe-rodriguez"
            href="https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/"
          />
          <ContactCard
            icon={GraduationCap}
            label="Google Scholar"
            value="scholar.google.com"
            href="https://scholar.google.com/citations?user=ZtjgHeMAAAAJ&hl=en"
          />
        </div>

        <div
          className="pt-8 text-center"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p
            className="text-xs"
            style={{ color: "rgba(255,255,255,0.2)" }}
          >
            © 2025 Cristian F. Rodríguez · Instructor Professor in Biomedical Engineering ·
            Universidad de los Andes
          </p>
        </div>

      </div>
    </section>
  );
};
