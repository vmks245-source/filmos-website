"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Globe, BookOpen, ExternalLink } from "lucide-react";

function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string; }) {
  const { ref, visible } = useScrollReveal();
  return (
    <div ref={ref} className={className} style={{
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}ms, transform 0.7s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
    }}>{children}</div>
  );
}

const products = [
  {
    icon: Globe,
    name: "yourone.world",
    tagline: "Discover Your World",
    desc: "A personality quiz experience unlike any other. Answer a series of carefully crafted questions and get transported to your own animated digital world — a visual personality snapshot that feels like a micro-universe built for you.",
    price: "$1.80 – $2.90",
    platform: "Next.js · Vercel · Gumroad",
    color: "#6366F1",
    features: ["Animated digital worlds", "Personality archetypes", "Shareable results", "Mobile optimised"],
    cta: "Visit yourone.world",
    href: "https://yourone.world",
    status: "live",
  },
  {
    icon: BookOpen,
    name: "Bibliotherapy Vault",
    tagline: "Books That Understand You",
    desc: "A smart book passage matcher for readers who seek emotional resonance. Describe how you feel, what you need, or the mood you're in — and the Vault surfaces the book passages most likely to heal, inspire, or move you.",
    price: "$5",
    platform: "Digital Product · Tiiny.site",
    color: "#10B981",
    features: ["Smart passage matching", "Curated book library", "Emotional resonance", "Instant access"],
    cta: "Get the Vault",
    href: "https://bibliotherapy-vault.tiiny.site",
    status: "live",
  },
];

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
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(23,86,204,0.06), transparent), var(--bg)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#4A9BFF" }}>
              Digital Products
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6 leading-tight">
              Small Products.<br />
              <span className="accent-text">Real Impact.</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              We build small, focused digital products that solve one real problem beautifully. No bloat. No fluff. Just the thing you actually need.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Live Products */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Live Now</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">Current Products</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map(({ icon: Icon, name, tagline, desc, price, platform, color, features, cta, href }, i) => (
              <Reveal key={name} delay={i * 100}>
                <div
                  className="p-8 rounded-3xl border flex flex-col"
                  style={{ background: "var(--surface)", borderColor: "var(--border)", minHeight: 480 }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{ background: `${color}18`, color }}>
                      <Icon size={26} />
                    </div>
                    <div className="text-right">
                      <div className="text-xs px-2.5 py-1 rounded-full font-medium mb-2 inline-block"
                        style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>
                        ✓ Live
                      </div>
                      <div className="text-2xl font-black" style={{ color }}>{price}</div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black mb-1">{name}</h3>
                  <p className="text-sm font-medium mb-4" style={{ color }}>{tagline}</p>
                  <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "var(--muted)" }}>{desc}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {features.map((f) => (
                      <span key={f} className="text-xs px-2.5 py-1 rounded-full"
                        style={{ background: "var(--surface-2)", color: "var(--muted)", border: "1px solid var(--border)" }}>
                        {f}
                      </span>
                    ))}
                  </div>

                  <div className="text-xs mb-4" style={{ color: "rgba(156,163,175,0.5)" }}>{platform}</div>

                  <a href={href} target="_blank" rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all hover:brightness-110 hover:scale-[1.02]"
                    style={{ background: color, color: "#fff" }}>
                    {cta} <ExternalLink size={14} />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 px-6" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <div className="text-4xl mb-6">⚡</div>
            <h2 className="text-2xl md:text-3xl font-black mb-6">
              Our Product Philosophy
            </h2>
            <p className="text-lg leading-relaxed" style={{ color: "var(--muted)" }}>
              &ldquo;We build small, focused digital products that solve one real problem beautifully. Every product we ship starts with a real need, gets ruthlessly simplified, and ships fast. No investor decks. No feature bloat. Just the thing that works.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Coming Soon</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">In The Pipeline</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {pipeline.map(({ name, desc, category }, i) => (
              <Reveal key={name} delay={i * 80}>
                <div className="p-6 rounded-2xl border" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                  <span className="text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded mb-3 inline-block"
                    style={{ background: "rgba(23,86,204,0.08)", color: "#4A9BFF" }}>
                    {category}
                  </span>
                  <h3 className="font-bold mb-2">{name}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Waitlist */}
          <Reveal>
            <div
              className="p-10 rounded-3xl text-center"
              style={{ background: "linear-gradient(135deg, rgba(23,86,204,0.08), rgba(99,102,241,0.06))", border: "1px solid rgba(23,86,204,0.15)" }}
            >
              <h3 className="text-2xl font-black mb-3">Be First to Know</h3>
              <p className="text-sm mb-6 max-w-sm mx-auto" style={{ color: "var(--muted)" }}>
                Get notified when new Filmos products launch. We ship something new every quarter.
              </p>
              {submitted ? (
                <p className="font-semibold" style={{ color: "#4A9BFF" }}>You&apos;re on the list. Thanks!</p>
              ) : (
                <form
                  onSubmit={(e) => { e.preventDefault(); if (email) setSubmitted(true); }}
                  className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto"
                >
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="flex-1 px-4 py-3 rounded-lg text-sm outline-none"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                      color: "var(--text)",
                    }}
                  />
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold text-sm hover:brightness-110 transition-all whitespace-nowrap"
                    style={{ background: "#4A9BFF", color: "#000" }}
                  >
                    Join Waitlist <ArrowRight size={14} />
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
