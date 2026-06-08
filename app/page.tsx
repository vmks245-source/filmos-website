"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Film, Tv, Package, Megaphone, Play, ArrowRight, ChevronDown, ExternalLink } from "lucide-react";
import { YoutubeSvg, InstagramSvg, FacebookSvg } from "@/components/SocialIcons";

const CameraScene = dynamic(() => import("@/components/CameraScene"), { ssr: false });

const verticals = [
  {
    icon: Film,
    title: "Video Production",
    desc: "Brand films, acting reels, documentaries, short films, and social content. Clients include Brinnova Rehabilitation Center and Vajra Infra.",
    cta: "See Our Work",
    href: "/production",
    tag: "Active",
  },
  {
    icon: Tv,
    title: "Content Network",
    desc: "Multi-channel network — Filmos Facts, Science, Space, Tech. Telugu → Hindi → English, distributed everywhere.",
    cta: "Explore Channels",
    href: "/network",
    tag: "Growing",
  },
  {
    icon: Package,
    title: "Digital Products",
    desc: "Focused digital products. yourone.world and Bibliotherapy Vault are live. New ones ship every quarter.",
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
  { val: "4+", label: "Verticals" },
  { val: "2+", label: "Production Clients" },
  { val: "5", label: "Channels" },
  { val: "2", label: "Live Products" },
];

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
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Mouse-tracking glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 80% 70% at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(23,86,204,0.09) 0%, transparent 65%), var(--bg)`,
            transition: "background 0.6s ease",
          }}
        />

        {/* Grid */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(rgba(23,86,204,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(23,86,204,0.035) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage: "radial-gradient(ellipse 90% 70% at 50% 50%, black, transparent)",
          }}
        />

        {/* Particles */}
        {mounted && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="absolute rounded-full"
                style={{
                  width: `${3 + i * 2.5}px`, height: `${3 + i * 2.5}px`,
                  background: `rgba(23,86,204,${0.12 + i * 0.04})`,
                  left: `${10 + i * 16}%`, top: `${15 + i * 12}%`,
                  animation: `float ${3 + i * 0.6}s ease-in-out infinite`,
                  animationDelay: `${i * 0.5}s`,
                  filter: "blur(1px)",
                }}
              />
            ))}
          </div>
        )}

        {/* ── SPLIT LAYOUT ── */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-6 items-center">

            {/* LEFT: Text */}
            <div
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0)" : "translateY(30px)",
                transition: "opacity 0.9s ease 0.1s, transform 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s",
              }}
            >
              {/* Badge */}
              <div
                className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border"
                style={{ borderColor: "rgba(23,86,204,0.4)", background: "rgba(23,86,204,0.08)", color: "#4A9BFF" }}
              >
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#4A9BFF" }} />
                Hyderabad · Creative Media Company
              </div>

              {/* Headline */}
              <h1
                className="font-black uppercase leading-none mb-6"
                style={{ fontSize: "clamp(3.2rem, 7vw, 6.5rem)", letterSpacing: "-0.02em" }}
              >
                <span className="block" style={{ color: "#ffffff" }}>Create.</span>
                <span className="block" style={{
                  background: "linear-gradient(135deg, #4A9BFF 0%, #1756CC 55%, #0D3F9E 100%)",
                  WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                }}>
                  Distribute.
                </span>
                <span className="block" style={{ color: "rgba(255,255,255,0.85)" }}>Grow.</span>
              </h1>

              <p
                className="text-base md:text-lg max-w-lg mb-10 leading-relaxed"
                style={{ color: "var(--muted)" }}
              >
                A Hyderabad-based creative media company building content, films, and digital products for the world.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  href="/work"
                  className="group flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg"
                  style={{
                    background: "linear-gradient(135deg, #1756CC, #2470F0)",
                    color: "#fff",
                    boxShadow: "0 0 28px rgba(23,86,204,0.35)",
                  }}
                >
                  Our Work
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/network"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 hover:border-blue-500/50 hover:text-white hover:bg-blue-500/5"
                  style={{ borderColor: "rgba(23,86,204,0.3)", color: "var(--muted)" }}
                >
                  Content Network
                </Link>
                <a
                  href="https://www.instagram.com/_filmos/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm border transition-all duration-300 hover:border-pink-500/40 hover:text-pink-400"
                  style={{ borderColor: "rgba(225,48,108,0.2)", color: "var(--muted)" }}
                >
                  <InstagramSvg size={15} color="currentColor" /> @_filmos
                </a>
              </div>

              {/* Mini stats */}
              <div className="flex flex-wrap gap-8">
                {stats.map(({ val, label }) => (
                  <div key={label}>
                    <div
                      className="text-2xl font-black mb-0.5"
                      style={{
                        background: "linear-gradient(135deg, #4A9BFF, #1756CC)",
                        WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
                      }}
                    >
                      {val}
                    </div>
                    <div className="text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: 3D Camera */}
            <div
              className="flex items-center justify-center lg:justify-end"
              style={{
                opacity: mounted ? 1 : 0,
                transform: mounted ? "translateY(0) scale(1)" : "translateY(20px) scale(0.95)",
                transition: "opacity 1.1s ease 0.35s, transform 1.1s cubic-bezier(0.16,1,0.3,1) 0.35s",
              }}
            >
              {/* Glow behind camera */}
              <div className="relative w-full" style={{ maxWidth: 520 }}>
                <div
                  className="absolute inset-0 rounded-full pointer-events-none"
                  style={{
                    background: "radial-gradient(circle, rgba(23,86,204,0.18) 0%, transparent 70%)",
                    filter: "blur(40px)",
                  }}
                />
                <CameraScene />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: mounted ? 0.4 : 0, transition: "opacity 1s ease 1.4s" }}
        >
          <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "var(--muted)" }}>Scroll</span>
          <ChevronDown size={14} style={{ color: "var(--muted)" }} className="animate-bounce" />
        </div>
      </section>

      {/* ═══════════════════════ VERTICALS ═══════════════════════ */}
      <section className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            className="text-center mb-16"
            style={{
              opacity: 1,
              animation: "none",
            }}
          >
            <RevealSection>
              <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: "#4A9BFF" }}>
                What We Do
              </p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
                Four Verticals.
                <br />
                <span className="accent-text">One Creative OS.</span>
              </h2>
            </RevealSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {verticals.map(({ icon: Icon, title, desc, cta, href, tag }, i) => (
              <RevealSection key={title} delay={i * 100}>
                <Link
                  href={href}
                  className="group block p-7 rounded-2xl border card-hover relative overflow-hidden h-full"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                >
                  <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "linear-gradient(90deg, transparent, rgba(23,86,204,0.8), transparent)" }} />
                  <div className="absolute top-0 right-0 w-36 h-36 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{ background: "radial-gradient(circle at top right, rgba(23,86,204,0.08), transparent 70%)" }} />

                  <div className="flex items-start justify-between mb-5 relative z-10">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:rotate-3"
                      style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF" }}
                    >
                      <Icon size={22} />
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background: "rgba(23,86,204,0.1)", color: "#4A9BFF" }}>
                      {tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-black mb-3 relative z-10">{title}</h3>
                  <p className="text-sm leading-relaxed mb-6 relative z-10" style={{ color: "var(--muted)" }}>{desc}</p>

                  <div className="flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all duration-200 relative z-10" style={{ color: "#4A9BFF" }}>
                    {cta} <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════ INSTAGRAM STRIP ═══════════════════════ */}
      <section style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <RevealSection>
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
          </RevealSection>
        </div>
      </section>

      {/* ═══════════════════════ PLATFORMS ═══════════════════════ */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <RevealSection>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-10" style={{ color: "var(--muted)" }}>
              We Distribute Across
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {platforms.map(({ label, Ico, color }) => (
                <div key={label} className="flex flex-col items-center gap-2 group cursor-default">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-2"
                    style={{ background: "var(--surface)", border: "1px solid var(--border)", boxShadow: "0 4px 16px rgba(0,0,0,0.3)" }}
                  >
                    <Ico size={22} color={color} />
                  </div>
                  <span className="text-xs font-semibold" style={{ color: "var(--muted)" }}>{label}</span>
                </div>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* ═══════════════════════ CTA BANNER ═══════════════════════ */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <RevealSection>
            <div
              className="rounded-3xl p-12 md:p-16 text-center relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(23,86,204,0.12) 0%, rgba(36,112,240,0.06) 100%)",
                border: "1px solid rgba(23,86,204,0.25)",
              }}
            >
              <div className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{ background: "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(23,86,204,0.15), transparent)" }} />
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="absolute rounded-full" style={{
                    width: `${i * 220}px`, height: `${i * 220}px`,
                    marginLeft: `-${i * 110}px`, marginTop: `-${i * 110}px`,
                    border: "1px solid rgba(23,86,204,0.07)",
                  }} />
                ))}
              </div>

              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-5">
                  Ready to Create Something
                  <br />
                  <span className="accent-text">Extraordinary?</span>
                </h2>
                <p className="text-sm mb-10 max-w-sm mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
                  Whether you need a brand film, content strategy, or a digital product — let&apos;s talk.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/contact"
                    className="px-9 py-3.5 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-105"
                    style={{ background: "linear-gradient(135deg, #1756CC, #2470F0)", color: "#fff", boxShadow: "0 0 32px rgba(23,86,204,0.4)" }}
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
          </RevealSection>
        </div>
      </section>
    </div>
  );
}

function RevealSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(32px)",
      transition: `opacity 0.75s ease ${delay}ms, transform 0.75s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}
