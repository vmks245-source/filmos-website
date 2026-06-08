"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Lightbulb, FlaskConical, Rocket, ShoppingBag, Cpu, Globe } from "lucide-react";
import { YoutubeSvg, InstagramSvg, FacebookSvg } from "@/components/SocialIcons";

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

const channels = [
  {
    icon: Lightbulb,
    name: "Filmos Facts",
    niche: "Mind-expanding facts & knowledge",
    desc: "Fascinating, counterintuitive facts that make you question everything you thought you knew. Presented with high-quality visuals.",
    languages: ["Telugu", "Hindi", "English"],
    status: "live",
    color: "#F5A623",
  },
  {
    icon: FlaskConical,
    name: "Filmos Science",
    niche: "Science explained simply",
    desc: "Complex science made accessible and beautiful. From quantum physics to everyday chemistry — explained in a way that actually sticks.",
    languages: ["Telugu", "Hindi"],
    status: "live",
    color: "#10B981",
  },
  {
    icon: Rocket,
    name: "Filmos Space",
    niche: "Space, cosmos & astronomy",
    desc: "Everything beyond our atmosphere. Space news, cosmic discoveries, universe-scale storytelling with cinematic production quality.",
    languages: ["Telugu"],
    status: "coming",
    color: "#6366F1",
  },
  {
    icon: ShoppingBag,
    name: "Filmos Store",
    niche: "Commerce & product reviews",
    desc: "Trusted product reviews, buying guides, and commerce content — helping Telugu-speaking audiences make better purchase decisions.",
    languages: ["Telugu", "Hindi"],
    status: "coming",
    color: "#EC4899",
  },
  {
    icon: Cpu,
    name: "Filmos Tech",
    niche: "Technology news & explainers",
    desc: "Tech news, gadget reviews, AI developments, and software explainers — designed for curious, modern audiences across South India.",
    languages: ["Telugu", "English"],
    status: "coming",
    color: "#3B82F6",
  },
];

const platforms = [
  { Ico: YoutubeSvg, label: "YouTube", desc: "Long-form & Shorts" },
  { Ico: InstagramSvg, label: "Instagram", desc: "Reels & Stories" },
  { Ico: FacebookSvg, label: "Facebook", desc: "Videos & Reels" },
  { Ico: Play, label: "YT Shorts", desc: "Short-form vertical" },
  { Ico: Globe, label: "Auto-Dub", desc: "AI multilingual" },
];

const roadmap = [
  { phase: "Phase 1", title: "Telugu Foundation", desc: "All content produced first in Telugu — authentic language, authentic audience.", done: true },
  { phase: "Phase 2", title: "Hindi Expansion", desc: "AI-powered auto-dub to Hindi, expanding the total addressable audience 5x.", done: true },
  { phase: "Phase 3", title: "English Launch", desc: "English-language versions for global distribution, NRI audiences, and international monetisation.", done: false },
  { phase: "Phase 4", title: "10+ Channels", desc: "Scaling to 10+ active sub-channels with specialised niches and dedicated content calendars.", done: false },
];

export default function NetworkClient() {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(23,86,204,0.06), transparent), var(--bg)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#4A9BFF" }}>
              Content Network
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6 leading-tight">
              Content That Works
              <br /><span className="accent-text">While You Sleep.</span>
            </h1>
            <p className="text-lg max-w-2xl mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
              A multi-channel content network modelled after Vsauce, Kurzgesagt, and BrightSide — but built from Hyderabad for Telugu, Hindi, and English audiences. Distributed everywhere. Monetised always.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-6" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {[
                { val: "5", label: "Sub-channels" },
                { val: "3", label: "Languages" },
                { val: "5+", label: "Platforms" },
                { val: "2030", label: "Vision Year" },
              ].map(({ val, label }) => (
                <div key={label}>
                  <div className="text-3xl font-black mb-1 accent-text">{val}</div>
                  <div className="text-xs uppercase tracking-widest" style={{ color: "var(--muted)" }}>{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Channels */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Sub-Channels</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">The Network</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {channels.map(({ icon: Icon, name, niche, desc, languages, status, color }, i) => (
              <Reveal key={name} delay={i * 80}>
                <div
                  className="p-6 rounded-2xl border card-hover relative overflow-hidden"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                >
                  {status === "coming" && (
                    <div className="absolute top-4 right-4">
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium"
                        style={{ background: "rgba(255,255,255,0.06)", color: "var(--muted)" }}>
                        Coming Soon
                      </span>
                    </div>
                  )}
                  {status === "live" && (
                    <div className="absolute top-4 right-4">
                      <span className="text-xs px-2.5 py-1 rounded-full font-medium flex items-center gap-1"
                        style={{ background: "rgba(16,185,129,0.1)", color: "#10B981" }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live
                      </span>
                    </div>
                  )}

                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: `${color}18`, color }}
                  >
                    <Icon size={22} />
                  </div>

                  <h3 className="font-black text-lg mb-1">{name}</h3>
                  <p className="text-xs font-medium mb-3" style={{ color }}>{niche}</p>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--muted)" }}>{desc}</p>

                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <span key={lang} className="text-xs px-2 py-0.5 rounded"
                        style={{ background: "var(--surface-2)", color: "var(--muted)" }}>
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms */}
      <section className="py-20 px-6" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-8" style={{ color: "#4A9BFF" }}>
              Distribution Platforms
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8">
              {platforms.map(({ Ico, label, desc }) => (
                <div key={label} className="flex flex-col items-center gap-2 group">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                    style={{ background: "var(--surface-2)", border: "1px solid var(--border)" }}>
                    <Ico size={24} color="#4A9BFF" />
                  </div>
                  <span className="text-sm font-semibold">{label}</span>
                  <span className="text-xs" style={{ color: "var(--muted)" }}>{desc}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Expansion</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                Multilingual Roadmap
              </h2>
              <p className="text-sm mt-4 max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
                Every piece of content starts in Telugu — the authentic voice — then expands through AI-powered auto-dub technology.
              </p>
            </div>
          </Reveal>

          <div className="space-y-5">
            {roadmap.map(({ phase, title, desc, done }, i) => (
              <Reveal key={phase} delay={i * 80}>
                <div
                  className="flex gap-5 p-6 rounded-2xl border"
                  style={{
                    background: done ? "rgba(23,86,204,0.04)" : "var(--surface)",
                    borderColor: done ? "rgba(23,86,204,0.2)" : "var(--border)",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold"
                    style={{
                      background: done ? "rgba(23,86,204,0.15)" : "var(--surface-2)",
                      color: done ? "#4A9BFF" : "var(--muted)",
                    }}
                  >
                    {done ? "✓" : i + 1}
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: done ? "#4A9BFF" : "var(--muted)" }}>
                      {phase}
                    </div>
                    <h3 className="font-bold mb-1">{title}</h3>
                    <p className="text-sm" style={{ color: "var(--muted)" }}>{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
