"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, TrendingUp, Users, Target, LayoutDashboard, BarChart3, Zap, Heart, Building2, Cpu, MonitorPlay } from "lucide-react";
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
  { icon: Target, title: "Content Strategy", desc: "A 90-day content roadmap aligned with your business goals, audience insights, and competitive landscape." },
  { icon: Users, title: "Social Media Management", desc: "End-to-end management of your brand's Instagram, YouTube, LinkedIn, and Facebook presence." },
  { icon: LayoutDashboard, title: "Brand Identity", desc: "Visual identity systems, messaging frameworks, and brand guidelines that make you instantly recognisable." },
  { icon: MonitorPlay, title: "YouTube Channel Management", desc: "SEO-optimised titles, thumbnails, scripts, and upload schedules — built for growth." },
  { icon: TrendingUp, title: "Growth Consulting", desc: "Data-driven growth strategy combining organic and paid channels to hit your next milestone faster." },
  { icon: BarChart3, title: "Video Marketing", desc: "Short-form and long-form video content strategy, production coordination, and performance analysis." },
];

const industries = [
  { icon: Heart, label: "Healthcare", desc: "Clinics, hospitals, wellness brands, and rehabilitation centers." },
  { icon: Building2, label: "Real Estate", desc: "Luxury developments, residential projects, and commercial spaces." },
  { icon: Zap, label: "Wellness", desc: "Fitness studios, mental health brands, and lifestyle companies." },
  { icon: Cpu, label: "Tech Startups", desc: "SaaS products, mobile apps, and B2B technology companies." },
];

const process = [
  { step: "Discovery", desc: "We learn your brand, audience, competitors, and the real metric that moves your business." },
  { step: "Strategy", desc: "A content and channel strategy built for your specific growth stage — not a generic template." },
  { step: "Execution", desc: "Content creation, scheduling, community management, and campaign execution — done for you." },
  { step: "Growth", desc: "Monthly reporting, A/B testing, optimisation loops, and quarterly strategy refreshes." },
];

export default function MarketingClient() {
  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="pt-40 pb-28 px-8 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(23,86,204,0.06), transparent), var(--bg)" }}>
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#4A9BFF" }}>
              Digital Marketing
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6 leading-tight">
              Brands That Get<br />
              <span className="accent-text">Noticed.</span>
            </h1>
            <p className="text-lg max-w-xl mx-auto leading-relaxed mb-10" style={{ color: "var(--muted)" }}>
              Full-service digital marketing and brand strategy. We help Hyderabad businesses build online presence that converts — not just gets likes.
            </p>
            <Link href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm hover:brightness-110 hover:scale-105 transition-all"
              style={{ background: "#4A9BFF", color: "#000" }}>
              Book a Free Consultation <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Services</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">What We Offer</h2>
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

      {/* Industries */}
      <section className="py-24 px-8" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}>
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Industries</p>
              <h2 className="text-3xl font-black uppercase tracking-tight">Who We Serve</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {industries.map(({ icon: Icon, label, desc }, i) => (
              <Reveal key={label} delay={i * 80}>
                <div className="p-6 rounded-2xl text-center border" style={{ background: "var(--bg)", borderColor: "var(--border)" }}>
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF" }}>
                    <Icon size={20} />
                  </div>
                  <h3 className="font-bold mb-2">{label}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-32 px-8">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-20">
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "#4A9BFF" }}>Process</p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight">How We Engage</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
            <div className="absolute top-5 left-0 right-0 h-px hidden md:block"
              style={{ background: "linear-gradient(90deg, transparent, #4A9BFF, transparent)", opacity: 0.3 }} />
            {process.map(({ step, desc }, i) => (
              <Reveal key={step} delay={i * 80}>
                <div className="flex flex-col items-center text-center px-6 pb-8 md:pb-0 relative">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold mb-4 relative z-10"
                    style={{ background: "#4A9BFF", color: "#000" }}
                  >
                    {i + 1}
                  </div>
                  <h3 className="font-bold mb-2">{step}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-8">
        <div className="max-w-2xl mx-auto text-center">
          <Reveal>
            <div className="p-10 rounded-3xl"
              style={{ background: "var(--surface)", border: "1px solid rgba(23,86,204,0.15)" }}>
              <h2 className="text-3xl font-black mb-3">Ready to Grow?</h2>
              <p className="text-sm mb-8" style={{ color: "var(--muted)" }}>
                Book a free 30-minute consultation. No pitch. Just a real conversation about your brand and what&apos;s possible.
              </p>
              <Link href="/contact"
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-lg font-semibold text-sm hover:brightness-110 transition-all"
                style={{ background: "#4A9BFF", color: "#000" }}>
                Book Free Consultation <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
