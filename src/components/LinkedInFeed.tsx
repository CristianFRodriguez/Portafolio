import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ExternalLink, Linkedin, ChevronLeft, ChevronRight, ThumbsUp, MessageSquare, Repeat2 } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import liBiostatistics from "@/assets/li-post-biostatistics.jpg";

const LINKEDIN_URL = "https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/";

interface Post {
  id: string;
  url: string;
  image: string | null;
  gradient: string;
  text: string;
  date: string;
  likes: number;
  comments: number;
  reposts: number;
}

const POSTS: Post[] = [
  {
    id: "7538087930012217344",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_uniandes-i-ugcPost-7538087930012217344-Xic5/",
    image: liBiostatistics,
    gradient: "",
    text: "Mis estudiantes de Bioestadística corrieron por el campus con un lápiz en la mano. Y yo terminé con un nudo en la garganta…",
    date: "11h",
    likes: 312,
    comments: 47,
    reposts: 18,
  },
  {
    id: "7537237379590324226",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_davivienda-uniandes-inteligenciaartificial-ugcPost-7537237379590324226--Mpj/",
    image: null,
    gradient: "from-red-700 to-orange-500",
    text: "Davivienda · Uniandes · Inteligencia Artificial — compartiendo conocimiento con el sector financiero colombiano.",
    date: "2d",
    likes: 245,
    comments: 31,
    reposts: 12,
  },
  {
    id: "7536503893275373569",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_ibioandino-ingenieraedabiomaezdica-inteligenciaartificial-ugcPost-7536503893275373569-NSxI/",
    image: null,
    gradient: "from-teal-700 to-cyan-500",
    text: "IBIoAndino · Ingeniería Biomédica · Inteligencia Artificial — ciencia e innovación al servicio de la salud.",
    date: "3d",
    likes: 198,
    comments: 24,
    reposts: 9,
  },
  {
    id: "7529347924837744640",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_inteligenciaartificial-innovaciaejn-uniandes-ugcPost-7529347924837744640-iBEL/",
    image: null,
    gradient: "from-blue-800 to-indigo-600",
    text: "Inteligencia Artificial · Innovación · Uniandes — el futuro de la educación en IA está en construcción.",
    date: "1sem",
    likes: 389,
    comments: 54,
    reposts: 27,
  },
  {
    id: "7520604498612895744",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_bmes2026-bioaeztica-ingenieraedabiomaezdica-ugcPost-7520604498612895744-vpEe/",
    image: null,
    gradient: "from-purple-800 to-pink-600",
    text: "BMES 2026 · Bioética · Ingeniería Biomédica — representando a Colombia en el congreso más importante de la disciplina.",
    date: "2sem",
    likes: 421,
    comments: 68,
    reposts: 35,
  },
  {
    id: "7510857971757690880",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_inteligenciaartificial-educaciaejn-ecopetrol-ugcPost-7510857971757690880-uzMh/",
    image: null,
    gradient: "from-green-800 to-lime-500",
    text: "Inteligencia Artificial · Educación · Ecopetrol — capacitando a la industria energética colombiana en IA aplicada.",
    date: "3sem",
    likes: 503,
    comments: 72,
    reposts: 41,
  },
  {
    id: "7502448246875922432",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_los-colombianos-exportamos-flores-a-estados-ugcPost-7502448246875922432-tqhi/",
    image: null,
    gradient: "from-pink-700 to-rose-500",
    text: "Los colombianos exportamos flores a Estados Unidos, café al mundo entero… y ahora también exportamos talento en IA.",
    date: "1mes",
    likes: 876,
    comments: 134,
    reposts: 89,
  },
  {
    id: "7497705107464249344",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_la-semana-pasada-vi-por-primera-vez-nuestro-ugcPost-7497705107464249344-tj0G/",
    image: null,
    gradient: "from-slate-800 to-slate-600",
    text: "La semana pasada vi por primera vez nuestro libro publicado. Uno de esos momentos que no se olvidan.",
    date: "1mes",
    likes: 654,
    comments: 98,
    reposts: 56,
  },
  {
    id: "7465110180297437185",
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_les-ped%C3%AD-a-mis-estudiantes-que-trajeran-milo-ugcPost-7465110180297437185-UrWB/",
    image: null,
    gradient: "from-yellow-700 to-amber-500",
    text: "Les pedí a mis estudiantes que trajeran Milo… y lo que pasó después me recordó por qué amo enseñar.",
    date: "3mes",
    likes: 1240,
    comments: 203,
    reposts: 112,
  },
];

function fmt(n: number) {
  return n >= 1000 ? (n / 1000).toFixed(1) + "K" : String(n);
}

export const LinkedInFeed = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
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
    <section className="py-14 overflow-hidden" style={{ background: "#0d0d16" }}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="inline-block h-px w-8 rounded-full" style={{ background: "linear-gradient(to right,#6366f1,#0ea5e9)" }} />
              <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: "#818cf8" }}>LinkedIn · Latest Posts</span>
            </div>
            <h2 className="font-black tracking-tight leading-tight text-white" style={{ fontSize: "clamp(1.6rem,2.8vw,2.2rem)" }}>
              News & Updates
            </h2>
          </div>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] rounded-full px-4 py-2 transition-colors shrink-0 shadow-sm">
            <Linkedin className="w-3.5 h-3.5" />
            Follow on LinkedIn
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        </div>
      </div>

      <div className="relative">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {POSTS.map((post) => (
              <div key={post.id} className="flex-shrink-0 px-3" style={{ width: "min(480px, 88vw)" }}>
                <a href={post.url} target="_blank" rel="noopener noreferrer"
                  className="block rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}>

                  {/* BIG IMAGE — protagonist */}
                  <div className="relative overflow-hidden" style={{ height: 320 }}>
                    {post.image ? (
                      <img src={post.image} alt={post.text.slice(0, 60)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${post.gradient} flex items-center justify-center p-8`}>
                        <p className="text-white/90 font-bold text-center leading-snug" style={{ fontSize: "clamp(1rem,2.5vw,1.3rem)" }}>
                          {post.text}
                        </p>
                      </div>
                    )}
                    {/* Overlay LinkedIn badge */}
                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg p-1.5 shadow-sm">
                      <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                    </div>
                  </div>

                  {/* Post body */}
                  <div className="p-4">
                    {/* Profile */}
                    <div className="flex items-center gap-2.5 mb-3">
                      <img src={profilePhoto} alt="Cristian F. Rodríguez"
                        className="w-9 h-9 rounded-full object-cover flex-shrink-0" style={{ border: "1px solid rgba(255,255,255,0.15)" }} />
                      <div className="min-w-0">
                        <p className="text-sm font-bold leading-tight truncate text-white">Cristian F. Rodríguez</p>
                        <p className="text-[11px] truncate" style={{ color: "rgba(255,255,255,0.4)" }}>Statistics & AI Professor · {post.date}</p>
                      </div>
                    </div>

                    {/* Text */}
                    <p className="text-[13px] leading-relaxed line-clamp-2 mb-3" style={{ color: "rgba(255,255,255,0.65)" }}>
                      {post.text}
                    </p>

                    {/* Engagement */}
                    <div className="flex items-center gap-4 pt-3 text-[11px]" style={{ borderTop: "1px solid rgba(255,255,255,0.07)", color: "rgba(255,255,255,0.4)" }}>
                      <span className="flex items-center gap-1"><ThumbsUp className="w-3.5 h-3.5 text-[#0A66C2]" />{fmt(post.likes)}</span>
                      <span className="flex items-center gap-1"><MessageSquare className="w-3.5 h-3.5" />{post.comments}</span>
                      <span className="flex items-center gap-1"><Repeat2 className="w-3.5 h-3.5" />{post.reposts}</span>
                      <span className="ml-auto text-[#0A66C2] font-semibold flex items-center gap-1">
                        Ver post <ExternalLink className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        <button onClick={scrollPrev}
          className="absolute left-2 sm:left-4 top-[160px] z-10 rounded-full w-11 h-11 flex items-center justify-center transition-colors"
          style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}>
          <ChevronLeft className="w-5 h-5 text-white" />
        </button>
        <button onClick={scrollNext}
          className="absolute right-2 sm:right-4 top-[160px] z-10 rounded-full w-11 h-11 flex items-center justify-center transition-colors"
          style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)" }}>
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {POSTS.map((_, i) => (
          <button key={i} onClick={() => emblaApi?.scrollTo(i)}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === selectedIndex ? "1.5rem" : "0.5rem",
              height: "0.5rem",
              background: i === selectedIndex ? "#6366f1" : "rgba(255,255,255,0.2)",
            }}
            aria-label={`Post ${i + 1}`} />
        ))}
      </div>
    </section>
  );
};
