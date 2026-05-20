import Link from "next/link";
import siteConfig from "@/data/siteConfig";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Preama Bites", href: "/preama-bites" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-warm-brown text-warm-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-2xl font-bold mb-2">
              {siteConfig.siteName}
            </h3>
            <p className="font-dm-sans text-sm text-warm-cream/80">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-dm-sans text-xs font-semibold uppercase tracking-widest mb-4 text-soft-gold">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-2">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="font-dm-sans text-sm text-warm-cream/80 hover:text-soft-gold transition-colors duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Contact */}
          <div>
            <h4 className="font-dm-sans text-xs font-semibold uppercase tracking-widest mb-4 text-soft-gold">
              Connect
            </h4>
            <div className="flex gap-3 mb-4">
              <SocialLink label="Instagram" href={siteConfig.instagram}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
                </svg>
              </SocialLink>
              <SocialLink label="TikTok" href={siteConfig.tiktok}>
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z" />
                </svg>
              </SocialLink>
            </div>
            <p className="font-dm-sans text-sm text-warm-cream/80">
              {siteConfig.email}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-warm-cream/20 flex items-center justify-between">
          <p className="font-dm-sans text-xs text-warm-cream/60">
            © 2026 Preama. All rights reserved.
          </p>
          <Link
            href="/admin"
            className="font-dm-sans text-xs text-warm-cream/30 hover:text-warm-cream/60 transition-colors duration-200"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({
  label,
  href,
  children,
}: {
  label: string;
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="w-9 h-9 rounded-full border border-warm-cream/30 flex items-center justify-center text-warm-cream/70 hover:border-soft-gold hover:text-soft-gold transition-colors duration-200"
    >
      {children}
    </a>
  );
}
