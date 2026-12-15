import { useEffect, useRef } from "react";
import logoBbva from "@/assets/logo-bbva.png";
import logoContraloria from "@/assets/logo-contraloria.png";
import logoDavivienda from "@/assets/logo-davivienda.png";
import logoEcopetrol from "@/assets/logo-ecopetrol.png";
import logoRamaJudicial from "@/assets/logo-rama-judicial.png";
import logoVic from "@/assets/logo-vic-uniandes.png";

const CLIENTS = [
  { name: "Ecopetrol", logo: logoEcopetrol },
  { name: "Davivienda", logo: logoDavivienda },
  { name: "BBVA", logo: logoBbva },
  { name: "Contraloría General de la República", logo: logoContraloria },
  { name: "Rama Judicial", logo: logoRamaJudicial },
  { name: "VIC Uniandes", logo: logoVic },
];

const DOUBLED = [...CLIENTS, ...CLIENTS];

export const ClientsCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame: number;
    let pos = 0;
    const speed = 0.45;
    const halfWidth = track.scrollWidth / 2;

    const tick = () => {
      pos += speed;
      if (pos >= halfWidth) pos = 0;
      track.style.transform = `translateX(-${pos}px)`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section
      className="overflow-hidden py-10"
      style={{
        background: "#0d0d16",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 sm:px-10 mb-7">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="inline-block h-px w-8"
            style={{ background: "linear-gradient(to right, #6366f1, #0ea5e9)" }}
          />
          <span
            className="text-[10px] font-bold uppercase tracking-widest"
            style={{ color: "#818cf8" }}
          >
            Training &amp; Consulting
          </span>
        </div>
        <h2
          className="font-black tracking-tight text-white"
          style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.8rem)" }}
        >
          Organizations I've trained in AI &amp; Data Science
        </h2>
      </div>

      <div className="relative">
        <div
          className="flex gap-14 items-center will-change-transform"
          ref={trackRef}
          style={{ width: "max-content" }}
        >
          {DOUBLED.map((client, i) => (
            <div
              key={i}
              className="flex-shrink-0 h-14 flex items-center justify-center transition-all duration-300"
              style={{
                minWidth: 140,
                filter: "brightness(0) invert(1)",
                opacity: 0.45,
              }}
              title={client.name}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.filter = "none";
                (e.currentTarget as HTMLDivElement).style.opacity = "1";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.filter = "brightness(0) invert(1)";
                (e.currentTarget as HTMLDivElement).style.opacity = "0.45";
              }}
            >
              <img
                src={client.logo}
                alt={client.name}
                className="h-10 max-w-[130px] object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-20"
          style={{ background: "linear-gradient(to right, #0d0d16, transparent)" }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-20"
          style={{ background: "linear-gradient(to left, #0d0d16, transparent)" }}
        />
      </div>
    </section>
  );
};
