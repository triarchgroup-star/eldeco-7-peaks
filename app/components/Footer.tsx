"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { Phone, Mail, MapPin, ArrowUp, ExternalLink } from "lucide-react";
import { PROJECT_CONFIG } from "@/app/data/projectConfig";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.59 5.96L0 24l6.3-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43Zm-8.45 18.33h-.01a9.87 9.87 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7.01c0 5.46-4.44 9.89-9.91 9.89Zm5.44-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

const LEGAL_LINKS = [
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export default function Footer() {
  const pathname = usePathname();
  const lenis = useLenis();
  const isHome = pathname === "/" || pathname === "/7peaks";

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!isHome) return;
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(href, { offset: -78, duration: 1.1 });
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-brand-dark text-white border-t-[3px] border-brand">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-20 lg:pb-10">
        {/* Main 4-Column Grid (Centered on Mobile | Left-Aligned on Desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/12 text-center lg:text-left">
          {/* Column 1: Logo & Short Description */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col items-center lg:items-start space-y-4">
            <div className="flex flex-col sm:flex-row lg:flex-col items-center lg:items-start gap-2.5">
              <Link
                href="/"
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault();
                    scrollToTop();
                  }
                }}
                className="inline-block bg-white rounded-md px-3.5 py-2 shadow-xs"
                aria-label={PROJECT_CONFIG.project.name}
              >
                <div className="relative h-6 w-[118px]">
                  <Image
                    src={PROJECT_CONFIG.project.logoPath}
                    alt="Eldeco Logo"
                    fill
                    sizes="120px"
                    className="object-contain object-center"
                  />
                </div>
              </Link>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#86EFAC]">
                {PROJECT_CONFIG.project.partnerLabel}
              </span>
            </div>

            <p className="text-xs sm:text-[13px] text-white/75 leading-relaxed max-w-sm">
              {PROJECT_CONFIG.project.name} at{" "}
              {PROJECT_CONFIG.project.locationShort}  an 8 acre luxury
              residential development featuring 7 standalone towers and spacious
              3 &amp; 4 BHK corner residences.
            </p>

            <div className="inline-flex items-center gap-2 text-xs text-white/75">
              <MapPin className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
              <span>{PROJECT_CONFIG.project.locationShort}</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-serif text-base font-semibold tracking-wide text-white">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              {PROJECT_CONFIG.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={isHome ? link.href : `/${link.href}`}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="hover:text-[#86EFAC] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Legal Links */}
          <div className="lg:col-span-2 space-y-3.5">
            <h4 className="font-serif text-base font-semibold tracking-wide text-white">
              Legal
            </h4>
            <ul className="space-y-2.5 text-xs text-white/75">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-[#86EFAC] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {/* <li>
                <a
                  href={PROJECT_CONFIG.project.reraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#86EFAC] transition-colors duration-200"
                >
                  <span>UP RERA Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li> */}
            </ul>
          </div>

          {/* Column 4: Advisory Desk */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col items-center lg:items-start space-y-4">
            <h4 className="font-serif text-base font-semibold tracking-wide text-white">
              Advisory Desk
            </h4>

            <div className="w-full max-w-sm space-y-2 text-xs text-white/80">
              <a
                href={PROJECT_CONFIG.contact.phoneHref}
                className="flex items-center justify-center lg:justify-start gap-2.5 hover:text-[#86EFAC] transition-colors tabular-nums"
              >
                <Phone className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
                <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${PROJECT_CONFIG.contact.email}`}
                className="flex items-center justify-center lg:justify-start gap-2.5 hover:text-[#86EFAC] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
                <span>{PROJECT_CONFIG.contact.email}</span>
              </a>
            </div>

            <div className="w-full max-w-sm grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={PROJECT_CONFIG.contact.phoneHref}
                className="h-10 px-3 rounded-md bg-white hover:bg-brand-tint text-brand-dark text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-colors duration-200 whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Desk</span>
              </a>

              <a
                href={PROJECT_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-3 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] font-semibold uppercase tracking-[0.14em] inline-flex items-center justify-center gap-1.5 transition-colors duration-200 whitespace-nowrap"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimer Strip */}
        <div className="py-6 border-b border-white/12 text-center lg:text-left">
          <p className="text-[11px] leading-relaxed text-white/60">
            <strong className="font-semibold text-white/80">Disclaimer:</strong>{" "}
            {PROJECT_CONFIG.legal.disclaimer}
          </p>
        </div>

        {/* Bottom Bar: Copyright | RERA No. | Back to Top */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-white/75 text-center md:text-left">
          <p>© 2026 {PROJECT_CONFIG.project.name}. All Rights Reserved.</p>

          <p className="font-semibold text-white tabular-nums tracking-wide">
            RERA No.:{" "}
            <span className="text-[#86EFAC]">
              {PROJECT_CONFIG.project.reraNumber}
            </span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/25 hover:border-[#86EFAC] hover:text-[#86EFAC] text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}