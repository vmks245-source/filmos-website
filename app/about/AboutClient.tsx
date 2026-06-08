"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clapperboard, Code, Mic, TrendingUp } from "lucide-react";
import Link from "next/link";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>
      {children}
    </div>
  );
}

const milestones = [
  { year: "2023", title: "Filmos Founded", desc: "Mani launches Filmos with a vision to build a full-spectrum creative media company from Hyderabad." },
  { year: "2024", title: "First Clients", desc: "Brinnova Rehabilitation Center and Vajra Infra (luxury real estate) become Filmos's first production clients." },
  { year: "2024", title: "yourone.world Launches", desc: "First digital product goes live — a personality quiz with animated digital worlds, built on Next.js and deployed on Vercel." },
  { year: "2025", title: "Content Network Starts", desc: "Filmos Facts, Science, Space, Tech sub-channels launch. Telugu content begins auto-dub expansion to Hindi and English." },
  { year: "2025", title: "Bibliotherapy Vault", desc: "Second digital product launches — a $5 smart book passage matcher for readers seeking emotional resonance." },
  { year: "2026", title: "Crowdfunding Campaign", desc: "Filmos launches on Seed&Spark to fund a demo film targeting USA and Canada audiences." },
  { year: "2030", title: "The Vision", desc: "South India's most recognised independent content network — 10+ channels, full digital product suite, global production clients.", future: true },
];

const traits = [
  { icon: Clapperboard, label: "Telugu Actor", desc: "On-screen performer with real experience in front of the camera — Filmos's first creative asset." },
  { icon: Code, label: "Senior System Analyst", desc: "8+ years in US healthcare IT at Carelon/Elevance Health. CSPO certified, PEGA Senior System Architect." },
  { icon: Mic, label: "Content Creator", desc: "Building a multi-channel content network modelled after Vsauce and Kurzgesagt — but rooted in Telugu culture." },
  { icon: TrendingUp, label: "Entrepreneur", desc: "Launched yourone.world, Bibliotherapy Vault, and Filmos — three distinct ventures running simultaneously." },
];

export default function AboutClient() {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section
        className="pt-32 pb-20 px-6 relative overflow-hidden"
        style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(23,86,204,0.06), transparent), var(--bg)`,
        }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#4A9BFF" }}>
              The Story
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6 leading-tight">
              Built by Someone Who<br />
              <span className="accent-text">Does It All.</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              Filmos was born from the intersection of a Telugu actor&apos;s creative hunger, an IT professional&apos;s systems thinking, and an entrepreneur&apos;s bias for building.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Founder */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div
                className="aspect-[4/5] rounded-2xl flex items-center justify-center relative overflow-hidden"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background: "radial-gradient(ellipse at 50% 30%, rgba(23,86,204,0.12), transparent 70%)",
                  }}
                />
                <div className="relative z-10 text-center px-8">
                  <div
                    className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-black"
                    style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF", border: "2px solid rgba(23,86,204,0.2)" }}
                  >
                    M
                  </div>
                  <h2 className="text-2xl font-black mb-1">Manikanta</h2>
                  <p className="text-sm mb-6" style={{ color: "#4A9BFF" }}>Founder · Filmos</p>
                  <div className="space-y-2 text-sm" style={{ color: "var(--muted)" }}>
                    <p>Telugu Actor</p>
                    <p>Senior System Analyst</p>
                    <p>CSPO · PEGA SSA</p>
                    <p>Hyderabad, India</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div>
                <h2 className="text-3xl font-black mb-6 leading-tight">
                  Why Filmos Exists
                </h2>
                <div className="space-y-4 text-sm leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
                  <p>
                    Mani spent 8+ years solving complex healthcare IT problems by day and pursuing acting by night. At some point, those two worlds started colliding in the most productive way — a systems thinker who could tell stories, and a storyteller who understood systems.
                  </p>
                  <p>
                    Filmos was the answer. Not just a production company. Not just a YouTube channel. Not just a digital agency. A creative media ecosystem — where every vertical feeds the others, where content becomes a business model, and where Hyderabad talent reaches the world.
                  </p>
                  <p>
                    The name says everything: Films + OS. A creative operating system.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-8">
                  {traits.map(({ icon: Icon, label, desc }) => (
                    <div
                      key={label}
                      className="p-4 rounded-xl"
                      style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon size={14} style={{ color: "#4A9BFF" }} />
                        <span className="text-xs font-semibold" style={{ color: "#4A9BFF" }}>{label}</span>
                      </div>
                      <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-6" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal>
            <div className="p-8 rounded-2xl h-full" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
              <div
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#4A9BFF" }}
              >
                Our Mission
              </div>
              <p className="text-lg leading-relaxed font-medium">
                To build a creative media ecosystem from Hyderabad that reaches Telugu, Hindi, and English-speaking audiences globally — through authentic storytelling, consistent content, and scalable digital products.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="p-8 rounded-2xl h-full" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
              <div
                className="text-xs font-semibold uppercase tracking-widest mb-4"
                style={{ color: "#4A9BFF" }}
              >
                Our Vision
              </div>
              <p className="text-lg leading-relaxed font-medium">
                To become South India&apos;s most recognised independent content network and production brand by 2030 — operating 10+ active sub-channels, a full digital product suite, and a studio serving global clients.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>
                Journey
              </p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                Milestones
              </h2>
            </div>
          </Reveal>

          <div className="relative pl-8">
            <div
              className="absolute left-3 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(to bottom, #4A9BFF, transparent)" }}
            />

            {milestones.map(({ year, title, desc, future }, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="relative mb-10">
                  <div
                    className="absolute -left-8 top-1.5 w-3 h-3 rounded-full"
                    style={{
                      background: future ? "var(--surface-2)" : "#4A9BFF",
                      border: future ? "2px solid rgba(23,86,204,0.4)" : "none",
                    }}
                  />
                  <div className="flex items-center gap-3 mb-1.5">
                    <span
                      className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded"
                      style={{
                        background: future ? "rgba(23,86,204,0.06)" : "rgba(23,86,204,0.12)",
                        color: "#4A9BFF",
                      }}
                    >
                      {year}
                    </span>
                    {future && (
                      <span className="text-xs px-2 py-0.5 rounded" style={{ background: "rgba(255,255,255,0.05)", color: "var(--muted)" }}>
                        Vision
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-lg mb-1" style={{ opacity: future ? 0.6 : 1 }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl font-black mb-4">Be Part of the Story</h2>
            <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
              We&apos;re always open to collaborations, clients, and conversations.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm hover:brightness-110 hover:scale-105 transition-all"
              style={{ background: "#4A9BFF", color: "#000" }}
            >
              Get In Touch <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
