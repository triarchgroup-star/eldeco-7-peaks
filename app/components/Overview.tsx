"use client";
import { BASE_PATH } from "@/app/data/projectConfig";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Maximize2,
  X,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useLenis } from "lenis/react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

// Drop your overview interior/exterior image at public/gallery/g2.jpg
// (or temporarily swap to "/banners/banner1.png" to preview right away)
const OVERVIEW_IMAGE_SRC = `${BASE_PATH}/gallery/o1.jpeg`;
const OVERVIEW_IMAGE_ALT =
  "Eldeco 7 Peaks Residences — Living Room Interior, Sector Omicron I, Greater Noida";

const REVEAL_VIEWPORT = { once: false, amount: 0.15 } as const;

export default function Overview() {
  const router = useRouter();
  const lenis = useLenis();
  const sectionRef = useRef<HTMLElement>(null);

  const [imageLoaded, setImageLoaded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Subtle scroll-linked parallax glide for the desktop image frame
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });

  const frameY = useTransform(smoothProgress, [0, 1], [28, -28]);

  // Lock body scroll & pause Lenis whenever a modal is open
  useEffect(() => {
    const anyOpen = lightboxOpen || brochureModalOpen;
    if (anyOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
        setBrochureModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxOpen, brochureModalOpen, lenis]);

  const scrollToFloorPlans = () => {
    if (lenis) {
      lenis.scrollTo("#floorplans", { offset: -78, duration: 1.1 });
    } else {
      document
        .getElementById("floorplans")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleBrochureSubmit = async (e: React.FormEvent) => {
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
          source: "Overview Section — Brochure Download",
        }),
      });

      if (res.ok) {
        setBrochureModalOpen(false);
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
    <>
      <section
        ref={sectionRef}
        id="overview"
        className="relative w-full bg-canvas pt-16 sm:pt-20 lg:pt-24 pb-10 sm:pb-14 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-center">
            {/* ===============================================================
                LEFT COLUMN: Narrative, 2x2 Stats & Actions
                (Centered on Mobile | Left-Aligned on Desktop)
               =============================================================== */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* 1. Eyebrow & Clear Serif Heading */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, ease: MOTION_EASE }}
                className="space-y-3 mb-5"
              >
                <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
                  <span className="w-6 h-[1.5px] bg-brand" />
                  <span>{PROJECT_CONFIG.overview.eyebrow}</span>
                  <span className="w-6 h-[1.5px] bg-brand lg:hidden" />
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl xl:text-[44px] font-semibold text-ink leading-[1.12] tracking-tight">
                  {PROJECT_CONFIG.overview.title}
                </h2>
              </motion.div>

              {/* 2. Readable Two-Paragraph Narrative */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: 0.08, ease: MOTION_EASE }}
                className="space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-slate max-w-xl mb-7"
              >
                {PROJECT_CONFIG.overview.paragraphs.map((text, idx) => (
                  <p key={idx}>{text}</p>
                ))}
              </motion.div>

              {/* 3. Symmetrical 2x2 Key Facts Grid (Hover Accent) */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: 0.16, ease: MOTION_EASE }}
                className="w-full max-w-xl grid grid-cols-2 border border-hairline bg-surface rounded-md divide-x divide-y divide-hairline overflow-hidden mb-7"
              >
                {PROJECT_CONFIG.overview.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="group relative p-4 sm:p-5 text-center lg:text-left transition-colors duration-250 hover:bg-brand-tint/45"
                  >
                    <span className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-brand scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300" />
                    <span className="block font-serif text-xl sm:text-2xl font-semibold text-ink group-hover:text-brand tabular-nums transition-colors duration-250">
                      {stat.value}
                    </span>
                    <span className="mt-1 block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] text-slate">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* 4. Action Buttons (Zero Black, Single-Line) */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: 0.22, ease: MOTION_EASE }}
                className="w-full max-w-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3"
              >
                <button
                  type="button"
                  onClick={() => setBrochureModalOpen(true)}
                  className="group h-11 px-6 rounded-md bg-brand hover:bg-brand-dark text-white text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors duration-250 shadow-xs whitespace-nowrap cursor-pointer"
                >
                  <span>Download Brochure</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-250 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={scrollToFloorPlans}
                  className="group h-11 px-6 rounded-md border border-brand bg-surface hover:bg-brand text-brand hover:text-white text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors duration-250 whitespace-nowrap cursor-pointer"
                >
                  <span>View Floor Plans</span>
                  <ArrowDown className="w-4 h-4 shrink-0 transition-transform duration-250 group-hover:translate-y-0.5" />
                </button>
              </motion.div>
            </div>

            {/* ===============================================================
                RIGHT COLUMN: Framed Architectural Showcase
                (Scroll-Linked Parallax + Click-to-Zoom Lightbox)
               =============================================================== */}
            <motion.div
              style={{ y: frameY }}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.65, delay: 0.1, ease: MOTION_EASE }}
              className="lg:col-span-6 w-full will-change-transform"
            >
              <div className="bg-surface p-2.5 sm:p-3.5 border border-hairline rounded-md shadow-[0_14px_38px_-18px_rgba(20,25,23,0.14)]">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Enlarge residence overview image"
                  className="group relative block w-full aspect-[4/3] sm:aspect-[16/11] overflow-hidden rounded-[4px] bg-surface-muted cursor-zoom-in focus:outline-none"
                >
                  {/* Subtle Shimmer Skeleton while image loads */}
                  {!imageLoaded && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-10 overflow-hidden bg-surface-muted"
                    >
                      <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{
                          repeat: Infinity,
                          duration: 1.4,
                          ease: "linear",
                        }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                      />
                    </div>
                  )}

                  <Image
                    src={OVERVIEW_IMAGE_SRC}
                    alt={OVERVIEW_IMAGE_ALT}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onLoad={() => setImageLoaded(true)}
                    className={`object-cover object-center transition-all duration-700 ease-out group-hover:scale-[1.03] ${
                      imageLoaded ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <span className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-md bg-surface/95 backdrop-blur-xs border border-hairline px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-ink shadow-xs transition-colors duration-250 group-hover:bg-brand group-hover:text-white group-hover:border-brand">
                    <Maximize2 className="w-3 h-3" />
                    <span>View Full</span>
                  </span>
                </button>

                {/* Caption Bar (Centered on Mobile | Split on Desktop) */}
                <div className="mt-3 px-1 flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
                  <span className="text-xs font-medium text-ink">
                    3-Side Open Corner Residences
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                    {PROJECT_CONFIG.project.locationShort}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Center-Outward Green Section Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: MOTION_EASE }}
            className="section-divider origin-center"
          />
        </div>
      </section>

      {/* =====================================================================
          LIGHTBOX MODAL
         ===================================================================== */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] bg-ink/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[4/3] sm:aspect-[16/10] bg-surface p-2 rounded-md shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image preview"
                className="absolute -top-3.5 -right-3.5 z-10 w-9 h-9 rounded-md bg-surface border border-hairline text-ink hover:bg-brand hover:text-white hover:border-brand flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative w-full h-full overflow-hidden rounded-[4px] bg-surface-muted">
                <Image
                  src={OVERVIEW_IMAGE_SRC}
                  alt={OVERVIEW_IMAGE_ALT}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          BROCHURE DOWNLOAD MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {brochureModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setBrochureModalOpen(false)}
            className="fixed inset-0 z-[80] bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-surface border border-hairline border-t-[3px] border-t-brand rounded-md p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setBrochureModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-ink hover:border-brand flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleBrochureSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                    Official E-Brochure
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                    Download Project Brochure
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="overview-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="overview-name"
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
                    htmlFor="overview-phone"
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
                        setFormData({
                          ...formData,
                          countryCode: e.target.value,
                        })
                      }
                      className="bg-surface-muted border border-r-0 border-hairline rounded-l-md px-2.5 py-2.5 text-xs font-semibold text-ink focus:outline-none cursor-pointer"
                    >
                      <option value="+91">+91</option>
                      <option value="+971">+971</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <input
                      id="overview-phone"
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
                    htmlFor="overview-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="overview-email"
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
                  htmlFor="overview-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="overview-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-brand cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive the brochure,
                    floor plans, and pricing for {PROJECT_CONFIG.project.name}.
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
                      <span>Get Brochure Now</span>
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
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}