"use client";
import { useEffect, useRef, useState } from "react";
import { Film, Tv, Package, ExternalLink, ArrowRight, Play } from "lucide-react";
import Link from "next/link";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>{children}</div>
  );
}

type Category = "All" | "Production" | "Content" | "Products";

const projects = [
  {
    id: "brinnova",
    category: "Production" as const,
    client: "Brinnova Rehabilitation Center",
    type: "Brand Film",
    year: "2024",
    desc: "A cinematic brand film for one of Hyderabad's leading neuro-rehabilitation centers. Showcased patient transformation stories, world-class facilities, and the human side of healthcare through documentary-style storytelling.",
    tags: ["Healthcare", "Brand Film", "Documentary"],
    gradient: "linear-gradient(135deg, #0f3460 0%, #16213e 100%)",
    accentColor: "#4A9BFF",
    icon: Film,
    status: "Delivered",
  },
  {
    id: "vajra",
    category: "Production" as const,
    client: "Vajra Infra",
    type: "Corporate Video",
    year: "2024",
    desc: "Corporate identity video series for Hyderabad's growing infrastructure company. Captured construction milestones, team culture, and project scale through aerial and ground-level cinematography.",
    tags: ["Real Estate", "Corporate", "Aerial"],
    gradient: "linear-gradient(135deg, #1a0533 0%, #0d0d1e 100%)",
    accentColor: "#9B59B6",
    icon: Film,
    status: "Delivered",
  },
  {
    id: "filmos-facts",
    category: "Content" as const,
    client: "Filmos Facts",
    type: "YouTube Channel",
    year: "2023–Present",
    desc: "Flagship content channel covering mind-expanding facts in Telugu and Hindi. High-quality motion-graphics driven episodes that turn complex knowledge into 5-minute visual experiences. Growing monthly.",
    tags: ["Telugu", "Hindi", "YouTube", "Facts"],
    gradient: "linear-gradient(135deg, #1a2a00 0%, #0f1800 100%)",
    accentColor: "#F5A623",
    icon: Tv,
    status: "Live",
    link: "#",
  },
  {
    id: "filmos-science",
    category: "Content" as const,
    client: "Filmos Science",
    type: "YouTube Channel",
    year: "2023–Present",
    desc: "Science made simple and stunning. The channel breaks down physics, chemistry, biology, and technology into visually rich short episodes — designed for curious Telugu-speaking audiences.",
    tags: ["Telugu", "Hindi", "YouTube", "Science"],
    gradient: "linear-gradient(135deg, #003322 0%, #001a11 100%)",
    accentColor: "#10B981",
    icon: Tv,
    status: "Live",
    link: "#",
  },
  {
    id: "yourone",
    category: "Products" as const,
    client: "yourone.world",
    type: "Digital Platform",
    year: "2024",
    desc: "A personal identity and social linking platform — your one link that holds everything: portfolio, social profiles, contacts, and custom pages. Built on Next.js with real-time updates and analytics.",
    tags: ["SaaS", "Next.js", "Platform"],
    gradient: "linear-gradient(135deg, #001a40 0%, #000d26 100%)",
    accentColor: "#2470F0",
    icon: Package,
    status: "Live",
    link: "https://yourone.world",
  },
  {
    id: "bibliotherapy",
    category: "Products" as const,
    client: "Bibliotherapy Vault",
    type: "Digital Product",
    year: "2024",
    desc: "A curated digital library pairing emotional states with book recommendations. Designed for people who use reading as therapy — helping them find the right book for exactly how they feel right now.",
    tags: ["Wellness", "Books", "Digital"],
    gradient: "linear-gradient(135deg, #200010 0%, #100008 100%)",
    accentColor: "#EC4899",
    icon: Package,
    status: "Live",
  },
];

const categories: Category[] = ["All", "Production", "Content", "Products"];

export default function WorkClient() {
  const [activeFilter, setActiveFilter] = useState<Category>("All");

  const filtered = activeFilter === "All" ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section
        className="pt-36 pb-24 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(23,86,204,0.07), transparent), var(--bg)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: "#4A9BFF" }}>
              Portfolio
            </p>
            <h1 className="font-black uppercase leading-none mb-6" style={{ fontSize: "clamp(3rem, 7vw, 6rem)", letterSpacing: "-0.02em" }}>
              Work That
              <br /><span className="accent-text">Speaks.</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              Brand films, content channels, and digital products — built with intention, shipped with craft.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Showreel CTA */}
      <section className="pb-8 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div
              className="relative rounded-3xl overflow-hidden p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8"
              style={{
                background: "linear-gradient(135deg, rgba(23,86,204,0.15) 0%, rgba(10,32,96,0.3) 100%)",
                border: "1px solid rgba(23,86,204,0.2)",
              }}
            >
              <div className="absolute inset-0 pointer-events-none"
                style={{ background: "radial-gradient(ellipse 60% 80% at 10% 50%, rgba(23,86,204,0.1), transparent)" }} />

              <div className="relative z-10">
                <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Show Reel 2024</p>
                <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-3">
                  See Our Best Work<br />in 90 Seconds.
                </h2>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  A curated reel of our finest production moments.
                </p>
              </div>

              <a
                href="https://www.instagram.com/_filmos/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 flex-shrink-0 group flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-sm transition-all duration-300 hover:scale-105"
                style={{
                  background: "rgba(23,86,204,0.2)",
                  border: "1px solid rgba(74,155,255,0.4)",
                  color: "#4A9BFF",
                }}
              >
                <div className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #1756CC, #2470F0)" }}>
                  <Play size={16} className="ml-0.5" style={{ color: "#fff" }} />
                </div>
                Watch on Instagram
                <ExternalLink size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Filters */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className="px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200"
                  style={{
                    background: activeFilter === cat ? "#1756CC" : "var(--surface)",
                    color: activeFilter === cat ? "#fff" : "var(--muted)",
                    border: activeFilter === cat ? "1px solid #2470F0" : "1px solid var(--border)",
                    boxShadow: activeFilter === cat ? "0 0 20px rgba(23,86,204,0.3)" : "none",
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map(({ id, client, type, year, desc, tags, gradient, accentColor, icon: Icon, status, link }, i) => (
              <Reveal key={id} delay={i * 80}>
                <div
                  className="group rounded-3xl overflow-hidden border flex flex-col h-full card-hover"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                >
                  {/* Card visual */}
                  <div
                    className="relative h-44 flex items-center justify-center overflow-hidden"
                    style={{ background: gradient }}
                  >
                    {/* Glow */}
                    <div
                      className="absolute inset-0"
                      style={{ background: `radial-gradient(circle at 30% 50%, ${accentColor}22, transparent 60%)` }}
                    />
                    {/* Icon */}
                    <div
                      className="relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{ background: `${accentColor}22`, border: `1px solid ${accentColor}44` }}
                    >
                      <Icon size={28} style={{ color: accentColor }} />
                    </div>
                    {/* Status badge */}
                    <div className="absolute top-4 right-4">
                      <span
                        className="text-xs px-2.5 py-1 rounded-full font-semibold flex items-center gap-1.5"
                        style={{
                          background: status === "Live" ? "rgba(16,185,129,0.15)" : "rgba(255,255,255,0.08)",
                          color: status === "Live" ? "#10B981" : "rgba(255,255,255,0.6)",
                        }}
                      >
                        {status === "Live" && <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />}
                        {status}
                      </span>
                    </div>
                    {/* Year */}
                    <div className="absolute bottom-4 left-4">
                      <span className="text-xs font-mono" style={{ color: `${accentColor}99` }}>{year}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: accentColor }}>{type}</p>
                    <h3 className="font-black text-lg mb-3 leading-snug">{client}</h3>
                    <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: "var(--muted)" }}>{desc}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-5">
                      {tags.map((t) => (
                        <span key={t} className="text-xs px-2.5 py-1 rounded-full"
                          style={{ background: `${accentColor}12`, color: accentColor, border: `1px solid ${accentColor}20` }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm font-bold transition-all duration-200 group-hover:gap-3"
                        style={{ color: accentColor }}
                      >
                        View Project <ExternalLink size={13} />
                      </a>
                    ) : (
                      <div className="flex items-center gap-2 text-sm font-bold" style={{ color: `${accentColor}80` }}>
                        NDA Protected
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process CTA */}
      <section className="py-20 px-6" style={{ borderTop: "1px solid var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
              {[
                { num: "01", title: "Discovery Call", desc: "We learn your goals, audience, and the story worth telling." },
                { num: "02", title: "Production", desc: "Pre-production planning, shoot, edit — handled end to end." },
                { num: "03", title: "Delivery", desc: "Final assets delivered across all required formats and platforms." },
              ].map(({ num, title, desc }) => (
                <div key={num} className="p-6 rounded-2xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                  <div className="text-4xl font-black mb-3" style={{
                    background: "linear-gradient(135deg, #4A9BFF, #1756CC)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                  }}>{num}</div>
                  <h3 className="font-bold mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-black mb-4">
                Want to be our next <span className="accent-text">case study?</span>
              </h2>
              <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
                We take on select new clients each quarter. Let&apos;s talk about your project.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-9 py-4 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                style={{
                  background: "linear-gradient(135deg, #1756CC, #2470F0)",
                  color: "#fff",
                  boxShadow: "0 0 32px rgba(23,86,204,0.4)",
                }}
              >
                Start a Project <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
