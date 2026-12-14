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
    const speed = 0.5;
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
    <section className="bg-white border-y border-slate-100 py-10 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 sm:px-10 mb-6">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="inline-block h-1 w-10 rounded-full"
            style={{ background: "linear-gradient(to right, #1d4ed8, #0891b2)" }}
          />
          <span className="text-[11px] font-bold text-blue-700 uppercase tracking-widest">
            Training & Consulting
          </span>
        </div>
        <h2
          className="font-black text-slate-900 tracking-tight"
          style={{ fontSize: "clamp(1.3rem, 2.4vw, 1.8rem)" }}
        >
          Organizations I've trained in AI & Data Science
        </h2>
      </div>

      <div className="relative">
        <div
          className="flex gap-12 items-center will-change-transform"
          ref={trackRef}
          style={{ width: "max-content" }}
        >
          {DOUBLED.map((client, i) => (
            <div
              key={i}
              className="flex-shrink-0 h-14 flex items-center justify-center grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              style={{ minWidth: 140 }}
              title={client.name}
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
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white to-transparent" />
      </div>
    </section>
  );
};
