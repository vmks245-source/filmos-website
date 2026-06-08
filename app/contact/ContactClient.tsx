"use client";
import { useEffect, useRef, useState } from "react";
import { Send, MapPin, Mail } from "lucide-react";
import { YoutubeSvg, InstagramSvg } from "@/components/SocialIcons";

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
  "Video Production",
  "Brand Film",
  "Acting Reel / Audition Tape",
  "Social Media Content",
  "Content Network",
  "Digital Marketing",
  "Brand Strategy",
  "YouTube Channel Management",
  "Digital Product Idea",
  "General Enquiry",
];

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div style={{ background: "var(--bg)" }}>
      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden"
        style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(23,86,204,0.06), transparent), var(--bg)" }}>
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: "#4A9BFF" }}>
              Get In Touch
            </p>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-6">
              Let&apos;s Build<br />
              <span className="accent-text">Something.</span>
            </h1>
            <p className="text-lg max-w-lg mx-auto" style={{ color: "var(--muted)" }}>
              Tell us about your project. We respond within 24 hours.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-12">
          {/* Info */}
          <Reveal className="md:col-span-2">
            <div className="space-y-8">
              <div>
                <h2 className="font-black text-xl mb-6">Contact Info</h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF" }}>
                      <Mail size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: "var(--muted)" }}>Email</div>
                      <a href="mailto:contact@filmos.in" className="text-sm hover:text-blue-400 transition-colors">
                        contact@filmos.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF" }}>
                      <MapPin size={16} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide mb-0.5" style={{ color: "var(--muted)" }}>Location</div>
                      <p className="text-sm">Hyderabad, Telangana<br />India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cinematic-divider" />

              <div>
                <h3 className="font-bold mb-4 text-sm uppercase tracking-widest" style={{ color: "var(--muted)" }}>Follow Us</h3>
                <div className="flex gap-3">
                  {[
                    { Ico: InstagramSvg, label: "Instagram", href: "https://www.instagram.com/_filmos/" },
                    { Ico: YoutubeSvg, label: "YouTube", href: "#" },
                    { Ico: ({ size }: { size: number }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>, label: "LinkedIn", href: "#" },
                  ].map(({ Ico, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 rounded-xl flex items-center justify-center border transition-all hover:border-blue-500/40 hover:text-blue-400"
                      style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--muted)" }}
                    >
                      <Ico size={16} />
                    </a>
                  ))}
                </div>
              </div>

              <div className="cinematic-divider" />

              {/* Calendly placeholder */}
              <div className="p-5 rounded-2xl" style={{ background: "var(--surface)", border: "1px solid var(--border)" }}>
                <h3 className="font-bold mb-2">Book a Call</h3>
                <p className="text-xs mb-4" style={{ color: "var(--muted)" }}>
                  Prefer to talk first? Schedule a free 30-minute discovery call.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold text-xs w-full justify-center transition-all hover:brightness-110"
                  style={{ background: "rgba(23,86,204,0.12)", color: "#4A9BFF", border: "1px solid rgba(23,86,204,0.2)" }}
                >
                  Schedule on Calendly
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={100} className="md:col-span-3">
            {submitted ? (
              <div
                className="h-full rounded-3xl flex flex-col items-center justify-center p-12 text-center"
                style={{ background: "var(--surface)", border: "1px solid rgba(23,86,204,0.15)" }}
              >
                <div className="text-5xl mb-6">🎬</div>
                <h2 className="text-2xl font-black mb-3">Message Sent!</h2>
                <p className="text-sm" style={{ color: "var(--muted)" }}>
                  Thanks for reaching out. We&apos;ll get back to you within 24 hours. Let&apos;s create something great together.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-3xl space-y-5"
                style={{ background: "var(--surface)", border: "1px solid var(--border)" }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide block mb-2" style={{ color: "var(--muted)" }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:border-amber-500/50 transition-colors"
                      style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide block mb-2" style={{ color: "var(--muted)" }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none focus:border-amber-500/50 transition-colors"
                      style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide block mb-2" style={{ color: "var(--muted)" }}>
                    I&apos;m interested in...
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none"
                    style={{ background: "var(--bg)", border: "1px solid var(--border)", color: form.service ? "var(--text)" : "var(--muted)" }}
                  >
                    <option value="">Select a service...</option>
                    {services.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide block mb-2" style={{ color: "var(--muted)" }}>
                    Message *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us about your project, timeline, budget, and any specific ideas you have..."
                    className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none"
                    style={{ background: "var(--bg)", border: "1px solid var(--border)", color: "var(--text)" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all hover:brightness-110 disabled:opacity-60"
                  style={{ background: "#4A9BFF", color: "#000" }}
                >
                  {loading ? "Sending..." : (<><Send size={15} /> Send Message</>)}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
