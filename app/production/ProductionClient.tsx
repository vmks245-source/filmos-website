"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Clapperboard, Camera, Video, Star, FileVideo, Smartphone, Building2 } from "lucide-react";
import Link from "next/link";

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

const services = [
  { icon: Video, title: "Brand Films", desc: "Cinematic brand stories that connect with your audience and position your business with authority." },
  { icon: Camera, title: "Acting Reels", desc: "Professional audition tapes and character showcases — shot with real production quality." },
  { icon: Clapperboard, title: "Short Films", desc: "Narrative short films produced with full crew — from script to colour grade." },
  { icon: FileVideo, title: "Documentary Style", desc: "Long-form documentary content for brands, causes, and personal stories that deserve to be told." },
  { icon: Smartphone, title: "Social Media Content", desc: "Scroll-stopping Reels, Shorts, and clips optimised for each platform's algorithm." },
  { icon: Star, title: "Event Coverage", desc: "Corporate events, product launches, and milestone moments captured for long-lasting impact." },
];

const clients = [
  {
    name: "Brinnova Rehabilitation Center",
    category: "Healthcare",
    desc: "Full video production campaign including brand film, social media content, and patient testimonial videos — humanising rehabilitation care in Hyderabad.",
    icon: Building2,
  },
  {
    name: "Vajra Infra",
    category: "Luxury Real Estate",
    desc: "Cinematic property showcase films and digital content strategy for a premium real estate developer — communicating luxury through storytelling.",
    icon: Building2,
  },
];

const process = [
  { step: "01", title: "Discovery Call", desc: "We understand your brand, audience, goals, and what a successful video means for your business." },
  { step: "02", title: "Script & Storyboard", desc: "Our team develops the narrative, shot list, and visual direction before a single camera rolls." },
  { step: "03", title: "Production Day", desc: "Full crew on-site. Lighting, sound, camera, direction — the complete package." },
  { step: "04", title: "Post-Production", desc: "Edit, colour grade, sound design, motion graphics, and delivery in all required formats." },
];

export default function ProductionClient() {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(23,86,204,0.06), transparent), var(--bg)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#4A9BFF" }}>
              Video Production
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6 leading-tight">
              Stories That<br />
              <span className="accent-text">Move People.</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto leading-relaxed mb-10" style={{ color: "var(--muted)" }}>
              Professional video production from Hyderabad. We make brand films, acting reels, documentaries, and social content that actually works.
            </p>
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm hover:brightness-110 hover:scale-105 transition-all"
              style={{ background: "#4A9BFF", color: "#000" }}>
              Request a Quote <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Services</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">What We Produce</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 80}>
                <div className="p-6 rounded-2xl border card-hover" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                    style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF" }}>
                    <Icon size={18} />
                  </div>
                  <h3 className="font-bold mb-2">{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="py-24 px-6" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Client Work</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">Who We&apos;ve Worked With</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {clients.map(({ name, category, desc, icon: Icon }, i) => (
              <Reveal key={name} delay={i * 100}>
                <div className="p-8 rounded-2xl border card-hover" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF" }}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wide px-2 py-0.5 rounded mb-2 inline-block"
                        style={{ background: "rgba(23,86,204,0.08)", color: "#4A9BFF" }}>
                        {category}
                      </span>
                      <h3 className="font-bold text-lg">{name}</h3>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Process</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">How We Work</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map(({ step, title, desc }, i) => (
              <Reveal key={step} delay={i * 80}>
                <div className="p-6 rounded-2xl border relative" style={{ background: "var(--surface)", borderColor: "var(--border)" }}>
                  <div className="text-4xl font-black mb-4 leading-none" style={{ color: "rgba(23,86,204,0.15)" }}>
                    {step}
                  </div>
                  <h3 className="font-bold mb-2">{title}</h3>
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
            <div className="p-10 rounded-3xl" style={{ background: "var(--surface)", border: "1px solid rgba(23,86,204,0.15)" }}>
              <h2 className="text-3xl font-black mb-4">Let&apos;s Make Something Great</h2>
              <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
                Tell us about your project and we&apos;ll come back with a production plan that fits your goals and budget.
              </p>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm hover:brightness-110 transition-all"
                style={{ background: "#4A9BFF", color: "#000" }}>
                Request a Quote <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
