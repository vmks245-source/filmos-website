"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, BookOpen, ExternalLink } from "lucide-react";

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

const pipeline = [
  { name: "Filmos Prompt Pack", desc: "A curated library of production-grade AI prompts for creators, marketers, and founders.", category: "Creator Tools" },
  { name: "Telugu Font Pack", desc: "Premium Telugu typography for digital designers and content creators.", category: "Design" },
  { name: "Content Calendar OS", desc: "A complete content planning system for multi-channel creators.", category: "Productivity" },
];

export default function ProductsClient() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div style={{ background: "var(--bg)" }}>

      {/* HERO */}
      <section
        className="pt-40 pb-28 px-8 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(23,86,204,0.08), transparent)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-6" style={{ color: "#4A9BFF" }}>
              Digital Products
            </p>
            <h1
              className="font-black uppercase leading-none mb-8"
              style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", letterSpacing: "-0.02em" }}
            >
              Small Products.
              <br />
              <span className="accent-text">Real Impact.</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              Focused digital products that solve one real problem beautifully. No bloat. No fluff.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FEATURED PRODUCT */}
      <section className="py-32 px-8">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-10 text-center" style={{ color: "#4A9BFF" }}>Live Now</p>
          </Reveal>
          <Reveal delay={80}>
            <div
              className="p-10 md:p-14 rounded-3xl border relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, rgba(16,185,129,0.05) 0%, transparent 60%), var(--surface)",
                borderColor: "rgba(16,185,129,0.2)",
              }}
            >
              <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
                style={{ background: "radial-gradient(circle at 80% 20%, rgba(16,185,129,0.07), transparent 60%)" }} />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8"
                    style={{ background: "rgba(16,185,129,0.15)", color: "#10B981" }}>
                    <BookOpen size={28} />
                  </div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6"
                    style={{ background: "rgba(16,185,129,0.12)", color: "#10B981" }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                  </div>
                  <h2 className="font-black mb-3" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", letterSpacing: "-0.02em" }}>
                    Bibliotherapy Vault
                  </h2>
                  <p className="text-base font-semibold mb-6" style={{ color: "#10B981" }}>Books That Understand You</p>
                  <p className="text-base leading-relaxed mb-8" style={{ color: "var(--muted)" }}>
                    A smart book passage matcher for readers who seek emotional resonance. Describe how you feel and the Vault surfaces passages most likely to heal, inspire, or move you.
                  </p>
                  <a href="https://bibliotherapy-vault.tiiny.site" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-sm transition-all hover:scale-105"
                    style={{ background: "#10B981", color: "#000" }}>
                    Get the Vault — $5 <ExternalLink size={15} />
                  </a>
                </div>
                <div className="space-y-4">
                  {[
                    { label: "Smart Passage Matching", desc: "AI-guided matching based on your emotional state" },
                    { label: "Curated Book Library", desc: "Handpicked titles across fiction and non-fiction" },
                    { label: "Emotional Resonance", desc: "Content designed to heal, inspire, or move you" },
                    { label: "Instant Access", desc: "Download and start reading immediately" },
                  ].map(({ label, desc }) => (
                    <div key={label} className="flex items-start gap-4 p-5 rounded-2xl"
                      style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                      <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: "#10B981" }} />
                      <div>
                        <div className="font-bold text-sm mb-1">{label}</div>
                        <div className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-24 px-8"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <h2 className="text-2xl md:text-3xl font-black mb-8">Product Philosophy</h2>
            <p className="text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              &ldquo;Every product starts with a real need, gets ruthlessly simplified, and ships fast. No investor decks. No feature bloat. Just the thing that works.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* PIPELINE */}
      <section className="py-32 px-8">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: "#4A9BFF" }}>Coming Soon</p>
              <h2 className="font-black uppercase" style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.02em" }}>
                In The Pipeline
              </h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            {pipeline.map(({ name, desc, category }, i) => (
              <Reveal key={name} delay={i * 80}>
                <div className="p-8 rounded-2xl border h-full"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                  <span className="text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full mb-5 inline-block"
                    style={{ background: "rgba(23,86,204,0.1)", color: "#4A9BFF" }}>
                    {category}
                  </span>
                  <h3 className="font-black text-lg mb-3">{name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="p-12 md:p-16 rounded-3xl text-center"
              style={{ background: "linear-gradient(135deg, rgba(23,86,204,0.08), rgba(99,102,241,0.05))", border: "1px solid rgba(23,86,204,0.15)" }}>
              <h3 className="text-2xl md:text-3xl font-black mb-4">Be First to Know</h3>
              <p className="text-base mb-8 max-w-sm mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
                Get notified when new Filmos products launch. We ship something new every quarter.
              </p>
              {submitted ? (
                <p className="font-bold text-lg" style={{ color: "#4A9BFF" }}>You&apos;re on the list. Thanks!</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                  <input type="email" placeholder="your@email.com" value={email}
                    onChange={(e) => setEmail(e.target.value)} required
                    className="flex-1 px-5 py-4 rounded-xl text-sm outline-none"
                    style={{ background: "var(--surface)", border: "1px solid var(--border)", color: "var(--text)" }} />
                  <button type="submit"
                    className="flex items-center gap-2 px-7 py-4 rounded-xl font-bold text-sm transition-all hover:brightness-110 whitespace-nowrap"
                    style={{ background: "#4A9BFF", color: "#000" }}>
                    Join Waitlist <ArrowRight size={15} />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
