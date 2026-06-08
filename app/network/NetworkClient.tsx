"use client";
import { useEffect, useRef, useState } from "react";
import { Play, Lightbulb, FlaskConical, Rocket, ShoppingBag, Cpu, Globe } from "lucide-react";
import { YoutubeSvg, InstagramSvg, FacebookSvg } from "@/components/SocialIcons";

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

      {/* ── HERO ── */}
      <section
        className="pt-40 pb-28 px-8 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(23,86,204,0.08), transparent)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-6" style={{ color: "#4A9BFF" }}>
              Content Network
            </p>
            <h1
              className="font-black uppercase leading-none mb-8"
              style={{ fontSize: "clamp(3.5rem, 8vw, 7rem)", letterSpacing: "-0.02em" }}
            >
              Content That Works
              <br />
              <span className="accent-text">While You Sleep.</span>
            </h1>
            <p
              className="text-lg max-w-2xl mx-auto leading-relaxed"
              style={{ color: "var(--muted)", fontSize: "clamp(1rem, 2vw, 1.2rem)" }}
            >
              A multi-channel content network modelled after Vsauce, Kurzgesagt, and BrightSide — built from Hyderabad for Telugu, Hindi, and English audiences. Distributed everywhere. Monetised always.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── STATS ── */}
      <section
        className="py-16 px-8"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { val: "5", label: "Channels" },
                { val: "3", label: "Languages" },
                { val: "5+", label: "Platforms" },
                { val: "2030", label: "Vision Year" },
              ].map(({ val, label }) => (
                <div key={label}>
                  <div className="font-black mb-2 accent-text" style={{ fontSize: "clamp(2rem, 5vw, 3.5rem)" }}>{val}</div>
                  <div className="text-xs uppercase tracking-[0.25em]" style={{ color: "var(--muted)" }}>{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CHANNELS GRID ── */}
      <section className="py-32 px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <h2
                className="font-black uppercase tracking-tight"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.02em" }}
              >
                The <span className="accent-text">Network</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {channels.map(({ icon: Icon, name, niche, desc, languages, status, color }, i) => (
              <Reveal key={name} delay={i * 80}>
                <div
                  className="p-8 rounded-3xl border card-hover relative overflow-hidden h-full"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                >
                  {status === "coming" && (
                    <div className="absolute top-5 right-5">
                      <span className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{ background: "rgba(255,255,255,0.05)", color: "var(--muted)" }}>
                        Coming Soon
                      </span>
                    </div>
                  )}
                  {status === "live" && (
                    <div className="absolute top-5 right-5">
                      <span className="text-xs px-3 py-1 rounded-full font-semibold flex items-center gap-1.5"
                        style={{ background: "rgba(16,185,129,0.12)", color: "#10B981" }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Live
                      </span>
                    </div>
                  )}

                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                    style={{ background: `${color}18`, color }}
                  >
                    <Icon size={24} />
                  </div>

                  <h3 className="font-black text-xl mb-2">{name}</h3>
                  <p className="text-sm font-semibold mb-4" style={{ color }}>{niche}</p>
                  <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--muted)" }}>{desc}</p>

                  <div className="flex flex-wrap gap-2">
                    {languages.map((lang) => (
                      <span key={lang} className="text-xs px-2.5 py-1 rounded-lg"
                        style={{ background: `${color}12`, color, border: `1px solid ${color}30` }}>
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

      {/* ── PLATFORMS ── */}
      <section
        className="py-24 px-8"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
      >
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.3em] mb-12" style={{ color: "#4A9BFF" }}>
              Where We Publish
            </p>
            <div className="flex flex-wrap items-center justify-center gap-10">
              {platforms.map(({ Ico, label, desc }) => (
                <div key={label} className="flex flex-col items-center gap-3 group">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-110"
                    style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
                  >
                    <Ico size={26} color="#4A9BFF" />
                  </div>
                  <span className="text-sm font-bold">{label}</span>
                  <span className="text-xs" style={{ color: "var(--muted)" }}>{desc}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── ROADMAP ── */}
      <section className="py-32 px-8">
        <div className="max-w-3xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <p className="text-xs font-bold uppercase tracking-[0.3em] mb-4" style={{ color: "#4A9BFF" }}>Expansion</p>
              <h2
                className="font-black uppercase tracking-tight"
                style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.02em" }}
              >
                Multilingual Roadmap
              </h2>
              <p className="text-base mt-5 max-w-lg mx-auto leading-relaxed" style={{ color: "var(--muted)" }}>
                Every piece of content starts in Telugu — the authentic voice — then expands through AI-powered auto-dub technology.
              </p>
            </div>
          </Reveal>

          <div className="space-y-5">
            {roadmap.map(({ phase, title, desc, done }, i) => (
              <Reveal key={phase} delay={i * 80}>
                <div
                  className="flex gap-6 p-8 rounded-2xl border"
                  style={{
                    background: done ? "rgba(23,86,204,0.05)" : "var(--surface)",
                    borderColor: done ? "rgba(23,86,204,0.25)" : "var(--border)",
                  }}
                >
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 font-bold"
                    style={{
                      background: done ? "rgba(23,86,204,0.18)" : "var(--surface-2)",
                      color: done ? "#4A9BFF" : "var(--muted)",
                    }}
                  >
                    {done ? "✓" : i + 1}
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: done ? "#4A9BFF" : "var(--muted)" }}>
                      {phase}
                    </div>
                    <h3 className="font-black text-lg mb-2">{title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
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
