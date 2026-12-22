import { ExternalLink, Linkedin } from "lucide-react";
import profilePhoto from "@/assets/profile-photo.jpg";
import liBiostatistics from "@/assets/li-gran-premio.jpg";

const LINKEDIN_URL = "https://www.linkedin.com/in/cristian-felipe-rodriguez-ospino/";

// Only posts whose text and photo were checked against the original
const POSTS = [
  {
    url: "https://www.linkedin.com/posts/cristian-felipe-rodriguez-ospino_uniandes-i-ugcPost-7538087930012217344-Xic5/",
    image: liBiostatistics,
    text: "Mis estudiantes de Bioestadística corrieron por el campus con un lápiz en la mano. Y yo terminé con un nudo en la garganta…",
  },
];

export const LinkedInFeed = () => (
  <section className="py-14 px-6" style={{ background: "#0d0d16" }}>
    <div className="max-w-xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
        <h2 className="font-black tracking-tight leading-tight text-white" style={{ fontSize: "clamp(1.6rem,2.8vw,2.2rem)" }}>
          From LinkedIn
        </h2>
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start text-xs font-semibold text-white bg-[#0A66C2] hover:bg-[#004182] rounded-full px-4 py-2 transition-colors shrink-0">
          <Linkedin className="w-3.5 h-3.5" />
          Follow on LinkedIn
          <ExternalLink className="w-3 h-3 opacity-70" />
        </a>
      </div>

      {POSTS.map((post) => (
        <a key={post.url} href={post.url} target="_blank" rel="noopener noreferrer"
          className="block rounded-2xl overflow-hidden"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.09)" }}>
          <img src={post.image} alt="Estudiantes de Bioestadística en el campus de Uniandes"
            className="w-full h-auto" loading="lazy" />
          <div className="p-4">
            <div className="flex items-center gap-2.5 mb-3">
              <img src={profilePhoto} alt="" className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
              <p className="text-sm font-bold text-white">Cristian F. Rodríguez</p>
            </div>
            <p className="text-[13px] leading-relaxed" style={{ color: "rgba(255,255,255,0.65)" }}>{post.text}</p>
            <span className="mt-3 flex items-center gap-1 text-[11px] font-semibold text-[#38bdf8]">
              Ver post <ExternalLink className="w-3 h-3" />
            </span>
          </div>
        </a>
      ))}
    </div>
  </section>
);
