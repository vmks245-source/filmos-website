import Link from "next/link";
import Image from "next/image";
import { InstagramSvg, YoutubeSvg } from "./SocialIcons";

const verticals = [
  { href: "/production", label: "Video Production" },
  { href: "/network", label: "Content Network" },
  { href: "/products", label: "Digital Products" },
  { href: "/marketing", label: "Digital Marketing" },
];

const company = [
  { href: "/work", label: "Our Work" },
  { href: "/contact", label: "Contact" },
  { href: "/production", label: "Our Work" },
];

export default function Footer() {
  return (
    <footer style={{ background: "#050810", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="relative h-12 w-56 mb-6">
              <Image src="/filmos-logo-dark.png" alt="Filmos" fill className="object-contain object-left" />
            </div>
            <p className="text-sm max-w-xs leading-relaxed mb-5" style={{ color: "var(--muted)" }}>
              A Hyderabad-based creative media company building content, films, and digital products for the world.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://www.instagram.com/_filmos/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center border transition-all hover:border-pink-500/50 hover:bg-pink-500/10 hover:scale-110"
                style={{ background: "var(--surface)", borderColor: "var(--border)", color: "var(--muted)" }}
                aria-label="Instagram"
              >
                <InstagramSvg size={15} color="#E1306C" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg flex items-center justify-center border transition-all hover:border-red-500/50 hover:bg-red-500/10 hover:scale-110"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                aria-label="YouTube"
              >
                <YoutubeSvg size={15} color="#FF4444" />
              </a>
            </div>
          </div>

          {/* Verticals */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "#4A9BFF" }}>
              Verticals
            </h3>
            <ul className="space-y-3">
              {verticals.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "var(--muted)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] mb-4" style={{ color: "#4A9BFF" }}>
              Company
            </h3>
            <ul className="space-y-3 mb-6">
              {company.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm transition-colors duration-200 hover:text-white"
                    style={{ color: "var(--muted)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="mailto:contact@filmos.in"
              className="text-sm transition-colors duration-200 hover:text-white"
              style={{ color: "var(--muted)" }}
            >
              contact@filmos.in
            </a>
          </div>
        </div>

        <div className="cinematic-divider mb-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs" style={{ color: "rgba(139,155,184,0.4)" }}>
            © {new Date().getFullYear()} Filmos. All rights reserved. · Hyderabad, India.
          </p>
          <a
            href="https://www.instagram.com/_filmos/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs flex items-center gap-1.5 transition-colors hover:text-white"
            style={{ color: "rgba(139,155,184,0.4)" }}
          >
            <InstagramSvg size={12} color="currentColor" />
            @_filmos
          </a>
        </div>
      </div>
    </footer>
  );
}
