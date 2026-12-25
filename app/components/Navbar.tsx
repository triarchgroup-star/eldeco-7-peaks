"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { useLenis } from "lenis/react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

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

export default function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = pathname === "/" || pathname === "/7peaks";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll & pause Lenis when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
    };
  }, [mobileOpen, lenis]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!isHome) {
      setMobileOpen(false);
      return; // Let Next.js Link navigate back to /#section
    }
    e.preventDefault();
    setMobileOpen(false);
    if (lenis) {
      lenis.scrollTo(href, { offset: -78, duration: 1.1 });
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full bg-surface border-b transition-[border-color,box-shadow] duration-300 ${
          isScrolled
            ? "border-hairline shadow-[0_6px_24px_-12px_rgba(14,107,67,0.14)]"
            : "border-hairline/80 shadow-none"
        }`}
      >
        <div className="max-w-7xl mx-auto h-[68px] sm:h-[76px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* 1. LEFT: BRAND LOGO (Direct on crisp white — no sticker box) */}
          <Link
            href="/"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                lenis?.scrollTo(0, { duration: 1.0 }) ??
                  window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="flex flex-col items-start shrink-0 group focus:outline-none"
            aria-label={PROJECT_CONFIG.project.name}
          >
            <div className="relative h-6 sm:h-7 w-[116px] sm:w-[136px]">
              <Image
                src={PROJECT_CONFIG.project.logoPath}
                alt="Eldeco Logo"
                fill
                priority
                sizes="140px"
                className="object-contain object-left"
              />
            </div>
            <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-slate leading-none">
              {PROJECT_CONFIG.project.partnerLabel}
            </span>
          </Link>

          {/* 2. CENTER: NAVIGATION LINKS (Visually balanced via flex justify-between) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center justify-center gap-6 xl:gap-9"
          >
            {PROJECT_CONFIG.navLinks.map((item) => (
              <Link
                key={item.label}
                href={isHome ? item.href : `/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                className="group relative py-1.5 text-[12px] font-semibold uppercase tracking-[0.13em] text-ink/85 hover:text-brand transition-colors duration-200 whitespace-nowrap"
              >
                <span>{item.label}</span>
                <span className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-brand origin-center scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out" />
              </Link>
            ))}
          </nav>

          {/* 3. RIGHT: CALL & WHATSAPP ACTIONS (Desktop — Zero Black Buttons) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={PROJECT_CONFIG.contact.phoneHref}
              className="group inline-flex items-center gap-2 h-10 px-4 rounded-md border border-brand bg-surface text-brand hover:bg-brand hover:text-white text-[12px] font-semibold tracking-wide tabular-nums transition-colors duration-250 whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 shrink-0 transition-transform duration-250 group-hover:-rotate-12" />
              <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
            </a>

            <a
              href={PROJECT_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-[12px] font-semibold tracking-wide transition-colors duration-250 whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* 4. MOBILE CONTROLS (Compact icons + menu trigger) */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={PROJECT_CONFIG.contact.phoneHref}
              aria-label="Call Advisory Desk"
              className="w-9 h-9 rounded-md border border-brand/40 text-brand hover:bg-brand-tint flex items-center justify-center transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>

            <a
              href={PROJECT_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="w-9 h-9 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white flex items-center justify-center transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="w-9 h-9 rounded-md border border-hairline bg-canvas text-ink hover:border-brand hover:text-brand flex items-center justify-center transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-4.5 h-4.5" />
              ) : (
                <Menu className="w-4.5 h-4.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          MOBILE SLIDE-DOWN DRAWER
         ===================================================================== */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-ink/45 backdrop-blur-[2px] lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              className="fixed top-[68px] sm:top-[76px] inset-x-0 z-50 bg-surface border-b border-hairline shadow-xl lg:hidden"
            >
              <div className="h-[2px] w-full bg-brand" />

              <div className="px-5 py-6 space-y-5">
                <nav
                  aria-label="Mobile Navigation"
                  className="divide-y divide-hairline border-y border-hairline"
                >
                  {PROJECT_CONFIG.navLinks.map((item, idx) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: idx * 0.04,
                        ease: MOTION_EASE,
                      }}
                    >
                      <Link
                        href={isHome ? item.href : `/${item.href}`}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="flex items-center justify-between py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-ink hover:text-brand transition-colors"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="w-4 h-4 text-brand" />
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={PROJECT_CONFIG.contact.phoneHref}
                    className="h-11 rounded-md border border-brand bg-surface text-brand hover:bg-brand hover:text-white text-xs font-semibold uppercase tracking-[0.14em] tabular-nums flex items-center justify-center gap-2 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
                  </a>

                  <a
                    href={PROJECT_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-11 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-semibold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>

                <p className="text-center text-[10px] tracking-wide text-slate">
                  RERA: {PROJECT_CONFIG.project.reraNumber}
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}