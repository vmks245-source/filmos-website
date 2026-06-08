"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { Film, Tv, Package, Megaphone, Play, ArrowRight, ChevronDown, ExternalLink } from "lucide-react";
import { YoutubeSvg, InstagramSvg, FacebookSvg } from "@/components/SocialIcons";

const verticals = [
  {
    icon: Film,
    title: "Video Production",
    desc: "Brand films, acting reels, documentaries, short films, and social content. Clients: Brinnova Rehabilitation Center and Vajra Infra.",
    cta: "See Our Work",
    href: "/production",
    tag: "Active",
  },
  {
    icon: Tv,
    title: "Content Network",
    desc: "Multi-channel passive income network — Filmos Facts, Science, Space, Tech. Telugu → Hindi → English, distributed everywhere.",
    cta: "Explore Channels",
    href: "/network",
    tag: "Growing",
  },
  {
    icon: Package,
    title: "Digital Products",
    desc: "Small, focused digital products. yourone.world and Bibliotherapy Vault are live. More launching every quarter.",
    cta: "View Products",
    href: "/products",
    tag: "Live",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    desc: "Full-service brand strategy and content marketing for Hyderabad businesses and beyond.",
    cta: "Work With Us",
    href: "/marketing",
    tag: "Open",
  },
];

const platforms = [
  { label: "YouTube", Ico: YoutubeSvg, color: "#FF4444" },
  { label: "Instagram", Ico: InstagramSvg, color: "#E1306C" },
  { label: "Facebook", Ico: FacebookSvg, color: "#4A90D9" },
  { label: "YT Shorts", Ico: () => <Play size={20} />, color: "#FF4444" },
  { label: "Reels", Ico: InstagramSvg, color: "#9B59B6" },
];

const stats = [
  { val: "4+", label: "Business Verticals" },
  { val: "2+", label: "Production Clients" },
  { val: "5", label: "Content Channels" },
  { val: "2", label: "Live Products" },
];

function useScrollReveal(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "", y = 40 }: {
  children: React.ReactNode; delay?: number; className?: string; y?: number;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : `translateY(${y}px)`,
      transition: `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>{children}</div>
  );
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    setMounted(true);
    const onMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* ═══════════════════════ HERO ═══════════════════════ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Dynamic background that follows mouse */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `
              radial-gradient(ellipse 70% 60% at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(23,86,204,0.08) 0%, transparent 70%),
              radial-gradient(ellipse 100% 80% at 50% 50%, rgba(23,86,204,0.04) 0%, transparent 70%),
              var(--bg)
            `,
          }}
        />

        {/* Animated grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: `
              linear-gradient(rgba(23,86,204,0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(23,86,204,0.04) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 50%, black, transparent)",
          }}
        />

        {/* Floating particles */}
        {mounted && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${4 + i * 3}px`,
                  height: `${4 + i * 3}px`,
                  background: `rgba(23,86,204,${0.15 + i * 0.05})`,
                  left: `${15 + i * 14}%`,
                  top: `${20 + i * 10}%`,
                  animation: `float ${3 + i * 0.5}s ease-in-out infinite`,
                  animationDelay: `${i * 0.4}s`,
                  filter: "blur(1px)",
                }}
              />
            ))}
          </div>
        )}

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          {/* Brand badge */}
          <div
            className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
              transition: "opacity 0.8s ease 0.1s, transform 0.8s cubic-bezier(0.16,1,0.3,1) 0.1s",
              borderColor: "rgba(23,86,204,0.4)",
              background: "rgba(23,86,204,0.08)",
              color: "#4A9BFF",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#4A9BFF" }} />
            Hyderabad · Creative Media Company
          </div>

          {/* Logo image — large hero display */}
          <div
            className="flex justify-center mb-8"
            style={{
              opacity: mounted ? 1 : 0,
              transform: mounted ? "translateY(0) scale(1)" : "translateY(30px) scale(0.9)",
              transition: "opacity 1s ease 0.25s, transform 1s cubic-bezier(0.16,1,0.3,1) 0.25s",
            }}
          >
            <div className="relative" style={{ width: "clamp(280px, 50vw, 520px)", height: "clamp(80px, 14vw, 145px)" }}>
              <Image
                src="/filmos-logo-dark.png"
                alt="Filmos"
                fill
                className="object-contain lens-glow"
                priority
              />
            </div>
          </div>

          {/* Tagline with shimmer */}
          <p
            className="font-black uppercase tracking-widest mb-3"
            style={{
              fontSize: "clamp(0.85rem, 2.5vw, 1.4rem)",
              letterSpacing: "0.35em",
              opacity: mounted ? 1 : 0,
              transition: "opacity 0.8s ease 0.5s",
              color: "rgba(255,255,255,0.9)",
            }}
          >
            Create. Distribute. Grow.
          </p>

          <p
            className="text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            style={{
              color: "var(--muted)",
              opacity: mounted ? 1 : 0,
              transition: "opacity 0.8s ease 0.65s",
            }}
          >
            A Hyderabad-based creative media company building content, films, and digital products for the world.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            style={{
              opacity: mounted ? 1 : 0,
              transition: "opacity 0.8s ease 0.8s",
            }}
          >
            <Link
              href="/production"
              className="group flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #1756CC, #2470F0)",
                color: "#fff",
                boxShadow: "0 0 32px rgba(23,86,204,0.35)",
              }}
            >
              Our Work
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
            <Link
              href="/network"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 hover:border-blue-500/50 hover:text-white hover:bg-blue-500/5"
              style={{ borderColor: "rgba(23,86,204,0.3)", color: "var(--muted)" }}
            >
              Content Network
            </Link>
            <a
              href="https://www.instagram.com/_filmos/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 hover:border-pink-500/40 hover:text-pink-400"
              style={{ borderColor: "rgba(225,48,108,0.2)", color: "var(--muted)" }}
            >
              <InstagramSvg size={16} color="currentColor" /> @_filmos
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{
            opacity: mounted ? 0.4 : 0,
            transition: "opacity 1s ease 1.2s",
          }}
        >
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "var(--muted)" }}>Scroll</span>
          <ChevronDown size={14} style={{ color: "var(--muted)" }} className="animate-bounce" />
        </div>
      </section>

      {/* ═══════════════════════ STATS ═══════════════════════ */}
      <section style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto px-6 py-12">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {stats.map(({ val, label }) => (
                <div key={label} className="group">
                  <div
                    className="text-4xl font-black mb-1 transition-all duration-300 group-hover:scale-110"
                    style={{
                      background: "linear-gradient(135deg, #4A9BFF, #1756CC)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {val}
                  </div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════ VERTICALS ═══════════════════════ */}
      <section className="py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: "#4A9BFF" }}>
                What We Do
              </p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                Four Verticals.
                <br />
                <span className="accent-text">One Creative OS.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {verticals.map(({ icon: Icon, title, desc, cta, href, tag }, i) => (
              <Reveal key={title} delay={i * 100}>
                <Link
                  href={href}
                  className="group block p-7 rounded-2xl border card-hover relative overflow-hidden"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                >
                  {/* Hover glow top line */}
                  <div
                    className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(23,86,204,0.8), transparent)" }}
                  />
                  {/* Hover corner accent */}
                  <div
                    className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: "radial-gradient(circle at top right, rgba(23,86,204,0.08), transparent 70%)",
                    }}
                  />

                  <div className="flex items-start justify-between mb-5 relative z-10">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF" }}
                    >
                      <Icon size={22} />
                    </div>
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ background: "rgba(23,86,204,0.1)", color: "#4A9BFF" }}
                    >
                      {tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-black mb-3 relative z-10">{title}</h3>
                  <p className="text-sm leading-relaxed mb-6 relative z-10" style={{ color: "var(--muted)" }}>{desc}</p>

                  <div
                    className="flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all duration-200 relative z-10"
                    style={{ color: "#4A9BFF" }}
                  >
                    {cta}
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ INSTAGRAM STRIP ═══════════════════════ */}
      <section style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <Reveal>
            <div className="flex items-center justify-center gap-3 mb-4">
              <InstagramSvg size={22} color="#E1306C" />
              <p className="text-sm font-bold" style={{ color: "#E1306C" }}>@_filmos</p>
            </div>
            <p className="text-xs uppercase tracking-[0.3em] mb-8" style={{ color: "var(--muted)" }}>
              Follow Our Work on Instagram
            </p>
            <a
              href="https://www.instagram.com/_filmos/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #833AB4, #E1306C, #FD1D1D)",
                color: "#fff",
                boxShadow: "0 0 24px rgba(225,48,108,0.3)",
              }}
            >
              <InstagramSvg size={16} color="#fff" />
              View Our Portfolio
              <ExternalLink size={14} />
            </a>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════ PLATFORMS ═══════════════════════ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-10" style={{ color: "var(--muted)" }}>
              We Distribute Across
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {platforms.map(({ label, Ico, color }) => (
                <div key={label} className="flex flex-col items-center gap-2 group cursor-default">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-2"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      boxShadow: "0 4px 16px rgba(0,0,0,0.3)",
                    }}
                  >
                    <Ico size={22} color={color} />
                  </div>
                  <span className="text-xs font-semibold" style={{ color: "var(--muted)" }}>{label}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ═══════════════════════ CTA BANNER ═══════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div
              className="rounded-3xl p-14 text-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(23,86,204,0.12) 0%, rgba(36,112,240,0.06) 100%)",
                border: "1px solid rgba(23,86,204,0.25)",
              }}
            >
              {/* BG glow */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(23,86,204,0.15), transparent)" }}
              />

              {/* Animated rings */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      width: `${i * 200}px`,
                      height: `${i * 200}px`,
                      marginLeft: `-${i * 100}px`,
                      marginTop: `-${i * 100}px`,
                      border: "1px solid rgba(23,86,204,0.08)",
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                {/* Logo small in banner */}
                <div className="flex justify-center mb-6">
                  <div className="relative w-40 h-11">
                    <Image src="/filmos-logo-dark.png" alt="Filmos" fill className="object-contain" />
                  </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">
                  Ready to Create Something
                  <br />
                  <span className="accent-text">Extraordinary?</span>
                </h2>
                <p className="text-sm mb-8 max-w-sm mx-auto" style={{ color: "var(--muted)" }}>
                  Whether you need a brand film, content strategy, or a digital product — let&apos;s talk.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact"
                    className="px-9 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                    style={{
                      background: "linear-gradient(135deg, #1756CC, #2470F0)",
                      color: "#fff",
                      boxShadow: "0 0 32px rgba(23,86,204,0.4)",
                    }}
                  >
                    Start a Conversation
                  </Link>
                  <Link
                    href="/about"
                    className="px-9 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 hover:border-blue-400/40 hover:text-white"
                    style={{ borderColor: "rgba(23,86,204,0.3)", color: "var(--muted)" }}
                  >
                    Our Story
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
