"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/work", label: "Work" },
  { href: "/production", label: "Production" },
  { href: "/network", label: "Network" },
  { href: "/products", label: "Products" },
  { href: "/marketing", label: "Marketing" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(8,12,20,0.95)" : "rgba(8,12,20,0.3)",
        backdropFilter: "blur(16px)",
        borderBottom: scrolled ? "1px solid rgba(30,45,71,0.8)" : "1px solid transparent",
        boxShadow: scrolled ? "0 4px 32px rgba(0,0,0,0.4)" : "none",
      }}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <div className="relative h-9 w-36 flex items-center">
            <Image
              src="/filmos-logo-dark.png"
              alt="Filmos"
              fill
              className="object-contain object-left transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(23,86,204,0.6)]"
              priority
            />
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 group"
                  style={{ color: active ? "#fff" : "var(--muted)" }}
                >
                  {active && (
                    <span
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "rgba(23,86,204,0.15)", border: "1px solid rgba(23,86,204,0.3)" }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <Link
          href="/contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-lg"
          style={{
            background: "linear-gradient(135deg, #1756CC, #2470F0)",
            color: "#fff",
            boxShadow: "0 0 20px rgba(23,86,204,0.3)",
          }}
        >
          Work With Us
        </Link>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          style={{ color: "var(--muted)", background: "rgba(23,86,204,0.1)" }}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? "500px" : "0" }}
      >
        <div
          className="px-6 pb-6 pt-2 flex flex-col gap-1"
          style={{ background: "rgba(8,12,20,0.99)", borderTop: "1px solid var(--border)" }}
        >
          {links.map(({ href, label }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className="py-3 px-3 text-sm font-medium rounded-lg"
                style={{
                  color: active ? "#fff" : "var(--muted)",
                  background: active ? "rgba(23,86,204,0.12)" : "transparent",
                }}
              >
                {label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="mt-3 text-center py-3 rounded-xl font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #1756CC, #2470F0)", color: "#fff" }}
          >
            Work With Us
          </Link>
        </div>
      </div>
    </header>
  );
}
