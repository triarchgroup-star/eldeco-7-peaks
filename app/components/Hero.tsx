"use client";
import { BASE_PATH } from "@/app/data/projectConfig";
import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin,
  ArrowRight,
  ArrowDown,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useLenis } from "lenis/react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

const BANNER_SRC = `${BASE_PATH}/banners/banner1.png`;
const BANNER_ALT =
  "Eldeco 7 Peaks Residences — Panoramic Balcony View Overlooking Clubhouse & Greens, Sector Omicron I, Greater Noida";

function BannerSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-10 overflow-hidden bg-surface-muted"
    >
      <motion.div
        initial={{ x: "-100%" }}
        animate={{ x: "100%" }}
        transition={{
          repeat: Infinity,
          duration: 1.5,
          ease: "linear",
        }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/55 to-transparent"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 opacity-35">
        <div className="h-2.5 w-36 rounded-xs bg-hairline" />
        <div className="h-8 w-64 sm:w-96 rounded-xs bg-hairline" />
        <div className="h-2.5 w-48 rounded-xs bg-hairline" />
      </div>
    </div>
  );
}

export default function Hero() {
  const router = useRouter();
  const lenis = useLenis();

  const [imageLoaded, setImageLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleScrollTo = (selector: string) => {
    if (lenis) {
      lenis.scrollTo(selector, { offset: -78, duration: 1.1 });
    } else {
      document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please enter your name and phone number.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please check the consent box to proceed.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(PROJECT_CONFIG.contact.leadApiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          phone: `${formData.countryCode} ${formData.phone.trim()}`,
          email: formData.email.trim(),
          consent: true,
          source: "Hero Section — Cost Sheet Request",
        }),
      });

      if (res.ok) {
        router.push(PROJECT_CONFIG.project.thankYouRoute);
      } else {
        setErrorMsg("Unable to submit right now. Please try again.");
        setIsSubmitting(false);
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <section id="hero" className="relative w-full bg-canvas">
      {/* =====================================================================
          1. DESKTOP VIEW (lg+): Single Banner + Centered Text + Horizontal Form
         ===================================================================== */}
      <div className="hidden lg:flex relative w-full min-h-[calc(100vh-76px)] flex-col justify-between overflow-hidden bg-surface-muted">
        {/* Skeleton Loader while banner fetches */}
        {!imageLoaded && <BannerSkeleton />}

        {/* Single Architectural Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={
            imageLoaded
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 1.04 }
          }
          transition={{
            opacity: { duration: 0.7, ease: MOTION_EASE },
            scale: { duration: 1.6, ease: MOTION_EASE },
          }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={BANNER_SRC}
            alt={BANNER_ALT}
            fill
            priority
            quality={95}
            sizes="100vw"
            onLoad={() => setImageLoaded(true)}
            className="object-cover object-center"
          />
          {/* Light, balanced scrim: keeps sunset & greenery clear while making white text crisp */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/65 pointer-events-none" />
        </motion.div>

        {/* Centered Editorial Copy */}
        <div className="relative z-20 flex-1 flex flex-col items-center justify-center text-center max-w-4xl mx-auto px-8 pt-12 pb-8">
          {/* Location Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/25 backdrop-blur-xs px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-white"
          >
            <MapPin className="w-3.5 h-3.5 text-[#86EFAC] shrink-0" />
            <span>{PROJECT_CONFIG.project.locationShort}</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: MOTION_EASE }}
            className="mt-5 font-serif text-6xl xl:text-[74px] font-semibold tracking-tight leading-[1.04] text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.35)]"
          >
            {PROJECT_CONFIG.project.name}
          </motion.h1>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: MOTION_EASE }}
            className="mt-3 text-base xl:text-lg text-white/92 font-normal tracking-wide max-w-2xl"
          >
            {PROJECT_CONFIG.hero.subline}
          </motion.p>

          {/* Sleek Inline Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: MOTION_EASE }}
            className="mt-6 inline-flex items-center divide-x divide-white/25 rounded-md border border-white/25 bg-black/30 backdrop-blur-xs overflow-hidden"
          >
            {PROJECT_CONFIG.hero.quickMetrics.map((metric) => (
              <div
                key={metric.label}
                className="px-5 py-2.5 text-center transition-colors duration-250 hover:bg-white/10"
              >
                <span className="block text-[9px] uppercase tracking-[0.18em] text-white/75">
                  {metric.label}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-white tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Centered Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: MOTION_EASE }}
            className="mt-7 flex items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => handleScrollTo("#floorplans")}
              className="group h-11 px-6 rounded-md bg-brand hover:bg-brand-dark text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center gap-2 transition-colors duration-250 shadow-md cursor-pointer"
            >
              <span>Explore Floor Plans</span>
              <ArrowDown className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-y-0.5" />
            </button>

            <a
              href={PROJECT_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group h-11 px-6 rounded-md border border-white/70 bg-white/10 hover:bg-white hover:text-ink text-white text-xs font-semibold uppercase tracking-[0.18em] backdrop-blur-xs inline-flex items-center gap-2 transition-colors duration-250"
            >
              <span>Download Brochure</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Bottom Horizontal Contact Form (Anchored inside Hero before it ends) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.45, ease: MOTION_EASE }}
          className="relative z-20 w-full max-w-6xl mx-auto px-6 xl:px-8 pb-6"
        >
          <div className="bg-surface/96 backdrop-blur-md border border-hairline border-t-[3px] border-t-brand rounded-md px-5 py-4 shadow-[0_20px_50px_rgba(0,0,0,0.28)]">
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="grid grid-cols-12 gap-3 items-center">
                {/* Label */}
                <div className="col-span-2 pr-2 border-r border-hairline">
                  <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-brand">
                    Direct Sales Desk
                  </span>
                  <span className="block font-serif text-lg font-semibold text-ink leading-tight">
                    Get Cost Sheet
                  </span>
                </div>

                {/* Name */}
                <div className="col-span-2">
                  <label htmlFor="desktop-name" className="sr-only">
                    Full Name
                  </label>
                  <input
                    id="desktop-name"
                    suppressHydrationWarning
                    type="text"
                    required
                    placeholder="Full Name *"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full h-10 bg-canvas border border-hairline rounded-md px-3 text-sm text-ink placeholder:text-slate/60 focus:outline-none focus:bg-surface focus:border-brand transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="col-span-3 flex">
                  <select
                    aria-label="Country Code"
                    suppressHydrationWarning
                    value={formData.countryCode}
                    onChange={(e) =>
                      setFormData({ ...formData, countryCode: e.target.value })
                    }
                    className="h-10 px-2 rounded-l-md border border-r-0 border-hairline bg-surface-muted text-xs font-semibold text-ink focus:outline-none cursor-pointer"
                  >
                    <option value="+91">+91</option>
                    <option value="+971">+971</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>
                  <label htmlFor="desktop-phone" className="sr-only">
                    Phone Number
                  </label>
                  <input
                    id="desktop-phone"
                    suppressHydrationWarning
                    type="tel"
                    required
                    placeholder="Phone Number *"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full h-10 bg-canvas border border-hairline rounded-r-md px-3 text-sm text-ink tabular-nums placeholder:text-slate/60 focus:outline-none focus:bg-surface focus:border-brand transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="col-span-3">
                  <label htmlFor="desktop-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="desktop-email"
                    suppressHydrationWarning
                    type="email"
                    placeholder="Email Address (Optional)"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full h-10 bg-canvas border border-hairline rounded-md px-3 text-sm text-ink placeholder:text-slate/60 focus:outline-none focus:bg-surface focus:border-brand transition-colors"
                  />
                </div>

                {/* Submit */}
                <div className="col-span-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full h-10 rounded-md bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-1.5 transition-colors duration-250 cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Consent + RERA micro-row */}
              <div className="flex items-center justify-between gap-4 pt-0.5">
                <label
                  htmlFor="desktop-consent"
                  className="inline-flex items-center gap-2 cursor-pointer select-none"
                >
                  <input
                    id="desktop-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="h-3.5 w-3.5 rounded-[3px] border-hairline accent-brand cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] text-slate">
                    I agree to share my details to receive the brochure, floor
                    plans, and price list for {PROJECT_CONFIG.project.name}.
                  </span>
                </label>

                <div className="flex items-center gap-1.5 text-[10px] text-slate shrink-0">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand" />
                  <span>RERA: {PROJECT_CONFIG.project.reraNumber}</span>
                </div>
              </div>

              {errorMsg && (
                <p className="text-xs text-red-700 font-medium">{errorMsg}</p>
              )}
            </form>
          </div>
        </motion.div>
      </div>

      {/* =====================================================================
          2. MOBILE & TABLET VIEW (< lg): Banner First -> Centered Text -> Form
         ===================================================================== */}
      <div className="block lg:hidden pb-10">
        {/* A. Unobstructed Full-Width Banner Reveal */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-surface-muted">
          {!imageLoaded && <BannerSkeleton />}

          <motion.div
            initial={{ opacity: 0, scale: 1.03 }}
            animate={
              imageLoaded
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 1.03 }
            }
            transition={{
              opacity: { duration: 0.65, ease: MOTION_EASE },
              scale: { duration: 1.4, ease: MOTION_EASE },
            }}
            className="absolute inset-0"
          >
            <Image
              src={BANNER_SRC}
              alt={BANNER_ALT}
              fill
              priority
              quality={90}
              sizes="100vw"
              onLoad={() => setImageLoaded(true)}
              className="object-cover object-center"
            />
          </motion.div>
        </div>

        {/* B. Centered Text & Quick Specs */}
        <div className="max-w-lg mx-auto px-4 sm:px-6 pt-7 space-y-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="space-y-3"
          >
            <div className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface border border-brand/30 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
              <MapPin className="w-3 h-3 shrink-0" />
              <span>{PROJECT_CONFIG.project.locationShort}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-ink leading-[1.08]">
              {PROJECT_CONFIG.project.name}
            </h1>

            <p className="text-xs sm:text-sm text-slate max-w-sm mx-auto leading-relaxed">
              {PROJECT_CONFIG.hero.subline}
            </p>
          </motion.div>

          {/* Symmetrical 2x2 Metrics Grid */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: MOTION_EASE }}
            className="grid grid-cols-2 border border-hairline bg-surface divide-x divide-y divide-hairline rounded-md overflow-hidden"
          >
            {PROJECT_CONFIG.hero.quickMetrics.map((metric) => (
              <div key={metric.label} className="p-3.5 text-center">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate">
                  {metric.label}
                </span>
                <span className="mt-0.5 block text-sm font-semibold text-ink tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </motion.div>

          {/* C. Centered Lead Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18, ease: MOTION_EASE }}
            className="bg-surface border border-hairline border-t-[3px] border-t-brand rounded-md p-5 sm:p-6 shadow-xs text-left"
          >
            <div className="text-center border-b border-hairline pb-3.5 mb-4">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                Direct Sales Desk
              </span>
              <h2 className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                Request Cost Sheet
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label
                  htmlFor="mobile-name"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="mobile-name"
                  suppressHydrationWarning
                  type="text"
                  required
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-canvas border border-hairline rounded-md px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-brand transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="mobile-phone"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                >
                  Phone Number *
                </label>
                <div className="flex">
                  <select
                    aria-label="Country Code"
                    suppressHydrationWarning
                    value={formData.countryCode}
                    onChange={(e) =>
                      setFormData({ ...formData, countryCode: e.target.value })
                    }
                    className="bg-surface-muted border border-r-0 border-hairline rounded-l-md px-2.5 py-2.5 text-xs font-semibold text-ink focus:outline-none cursor-pointer"
                  >
                    <option value="+91">+91</option>
                    <option value="+971">+971</option>
                    <option value="+1">+1</option>
                    <option value="+44">+44</option>
                  </select>
                  <input
                    id="mobile-phone"
                    suppressHydrationWarning
                    type="tel"
                    required
                    placeholder="98765 43210"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full bg-canvas border border-hairline rounded-r-md px-3.5 py-2.5 text-sm text-ink tabular-nums placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-brand transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mobile-email"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                >
                  Email Address
                </label>
                <input
                  id="mobile-email"
                  suppressHydrationWarning
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-canvas border border-hairline rounded-md px-3.5 py-2.5 text-sm text-ink placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-brand transition-colors"
                />
              </div>

              <label
                htmlFor="mobile-consent"
                className="flex items-start gap-2.5 pt-0.5 cursor-pointer select-none"
              >
                <input
                  id="mobile-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-brand cursor-pointer shrink-0"
                />
                <span className="text-[11px] leading-snug text-slate">
                  I agree to share my details to receive the brochure, floor
                  plans, and price list for {PROJECT_CONFIG.project.name}.
                </span>
              </label>

              {errorMsg && (
                <p className="text-xs text-red-700 font-medium">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full h-11 rounded-md bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors duration-250 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>Get Brochure & Pricing</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1.5 pt-1 text-[10px] text-slate">
                <ShieldCheck className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>UP RERA: {PROJECT_CONFIG.project.reraNumber}</span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}