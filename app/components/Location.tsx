"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Navigation,
  ExternalLink,
  ArrowRight,
  Check,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import {
  PROJECT_CONFIG,
  MOTION_EASE,
  type LocationItem,
} from "@/app/data/projectConfig";

const REVEAL_VIEWPORT = { once: true, amount: 0.15 } as const;

const GOOGLE_MAPS_EMBED =
  "https://maps.google.com/maps?q=Plot+151,+Sector+Sigma+3,+Greater+Noida,+Uttar+Pradesh&z=14&output=embed";

const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Eldeco+Quintessence+Plot+151+Sector+Sigma+3+Greater+Noida";

const LOCATION_HIGHLIGHTS = [
  "Well-connected to Yamuna & Noida–Greater Noida Expressways",
  "Easy metro access via Delta 1 & Pari Chowk Aqua Line stations",
  "Close to Fortis Hospital and everyday urban essentials",
  "Calm, green residential setting in Sector Sigma 3, Greater Noida",
];

type Category = LocationItem["category"];

export default function Location() {
  const router = useRouter();

  const availableCategories = useMemo<Category[]>(() => {
    const order: Category[] = ["Roads", "Schools", "Hospitals", "Malls"];
    const present = new Set(
      PROJECT_CONFIG.locationBenefits.map((item) => item.category)
    );
    return order.filter((cat) => present.has(cat));
  }, []);

  const [activeCategory, setActiveCategory] = useState<Category>(
    availableCategories[0] ?? "Roads"
  );
  const [mapLoaded, setMapLoaded] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const activeLandmarks = useMemo(
    () =>
      PROJECT_CONFIG.locationBenefits.filter(
        (item) => item.category === activeCategory
      ),
    [activeCategory]
  );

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
          source: "Location Section — Book Site Visit Form",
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
    <section
      id="location"
      className="relative w-full bg-canvas pt-14 sm:pt-18 lg:pt-22 pb-10 sm:pb-14 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5"
        >
          <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            <span className="w-6 h-[1.5px] bg-brand" />
            <span>Location &amp; Connectivity</span>
            <span className="w-6 h-[1.5px] bg-brand" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl xl:text-[42px] font-semibold text-ink leading-[1.12] tracking-tight">
            Connected to Everything That Matters
          </h2>

          <p className="text-xs sm:text-sm text-slate leading-relaxed">
            Situated at {PROJECT_CONFIG.project.locationShort}, balancing a
            calm, green residential setting with fast access to metro stations,
            expressways, and healthcare.
          </p>
        </motion.div>

        {/* 3 Separate Containers:
            Mobile order:  1. Location Advantages -> 2. Map -> 3. Book Site Visit Form
            Desktop order: [1. Location Advantages (7 cols) | 3. Form (5 cols)] / [2. Map (12 cols)] */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* 1. LOCATION ADVANTAGES & CONNECTIVITY CONTAINER */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="order-1 lg:order-1 lg:col-span-7 flex flex-col justify-between bg-surface border border-hairline rounded-md p-5 sm:p-7 shadow-[0_14px_38px_-18px_rgba(20,25,23,0.12)]"
          >
            <div className="space-y-5">
              {availableCategories.length > 1 ? (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-hairline pb-4 text-center sm:text-left">
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                      Key Distances
                    </span>
                    <h3 className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                      Connectivity &amp; Landmarks
                    </h3>
                  </div>

                  <div className="flex justify-center sm:justify-end">
                    <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-canvas border border-hairline rounded-md">
                      {availableCategories.map((category) => {
                        const isActive = activeCategory === category;
                        return (
                          <button
                            key={category}
                            type="button"
                            onClick={() => setActiveCategory(category)}
                            className={`relative px-3.5 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] rounded-[4px] transition-colors duration-200 cursor-pointer ${
                              isActive
                                ? "text-white"
                                : "text-slate hover:text-ink"
                            }`}
                          >
                            {isActive && (
                              <motion.span
                                layoutId="location-active-tab"
                                transition={{
                                  duration: 0.28,
                                  ease: MOTION_EASE,
                                }}
                                className="absolute inset-0 bg-brand rounded-[4px] z-0"
                              />
                            )}
                            <span className="relative z-10">{category}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center lg:text-left border-b border-hairline pb-3.5">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                    Key Distances
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                    Connectivity &amp; Landmarks
                  </h3>
                </div>
              )}

              {/* Landmarks List */}
              <div className="bg-canvas border border-hairline rounded-md overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: MOTION_EASE }}
                    className="divide-y divide-hairline"
                  >
                    {activeLandmarks.map((item) => (
                      <div
                        key={item.landmark}
                        className="group flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 bg-surface hover:bg-brand-tint/40 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Navigation className="w-3.5 h-3.5 text-brand shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                          <span className="text-xs sm:text-sm font-medium text-ink truncate">
                            {item.landmark}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] bg-brand-tint border border-brand/20 text-[11px] font-semibold text-brand-dark tabular-nums whitespace-nowrap shrink-0">
                          <MapPin className="w-3 h-3 text-brand" />
                          <span>{item.time}</span>
                        </span>
                      </div>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Location Advantages */}
              <div className="pt-1 space-y-2.5 text-left">
                <span className="block text-center lg:text-left text-[10px] font-semibold uppercase tracking-[0.18em] text-slate">
                  Location Advantages
                </span>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                  {LOCATION_HIGHLIGHTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate leading-snug"
                    >
                      <Check className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-5 pt-3.5 border-t border-hairline text-center lg:text-left text-[10px] text-slate/80">
              *Approximate distances by road and subject to route variations.
            </p>
          </motion.div>

          {/* 2. SEPARATE GOOGLE MAP CONTAINER */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.08, ease: MOTION_EASE }}
            className="order-2 lg:order-3 lg:col-span-12 flex flex-col bg-surface border border-hairline rounded-md p-3 sm:p-4 shadow-[0_14px_38px_-18px_rgba(20,25,23,0.12)]"
          >
            <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[400px] rounded-[4px] overflow-hidden border border-hairline bg-surface-muted">
              {!mapLoaded && (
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

              <iframe
                title={`${PROJECT_CONFIG.project.name} Location Map — ${PROJECT_CONFIG.project.locationShort}`}
                src={GOOGLE_MAPS_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                onLoad={() => setMapLoaded(true)}
                className={`w-full h-full transition-opacity duration-500 ${
                  mapLoaded ? "opacity-100" : "opacity-0"
                }`}
              />
            </div>

            <div className="mt-4 pt-3.5 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5">
                <span className="w-8 h-8 rounded-md bg-brand-tint border border-brand/25 text-brand flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-brand">
                    Site Address
                  </span>
                  <p className="text-xs sm:text-[13px] font-medium text-ink leading-snug mt-0.5">
                    {PROJECT_CONFIG.project.address}
                  </p>
                </div>
              </div>

              <a
                href={GOOGLE_MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-md border border-brand bg-surface hover:bg-brand text-brand hover:text-white text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-250 shrink-0"
              >
                <span>Open in Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* 3. SEPARATE BOOK SITE VISIT FORM CONTAINER */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.05, ease: MOTION_EASE }}
            className="order-3 lg:order-2 lg:col-span-5 flex flex-col justify-center bg-surface border border-hairline border-t-[3px] border-t-brand rounded-md p-5 sm:p-7 shadow-[0_14px_38px_-18px_rgba(20,25,23,0.12)]"
          >
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-b border-hairline pb-3.5 text-center lg:text-left">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                  Guided Tour &amp; Location Pin
                </span>
                <h3 className="mt-0.5 font-serif text-2xl sm:text-[26px] font-semibold text-ink">
                  Book a Site Visit
                </h3>
                <p className="mt-1 text-xs text-slate">
                  Share your details to schedule a visit and receive the exact
                  route pin.
                </p>
              </div>

              <div>
                <label
                  htmlFor="loc-name"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="loc-name"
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
                  htmlFor="loc-phone"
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
                    id="loc-phone"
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
                  htmlFor="loc-email"
                  className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                >
                  Email Address
                </label>
                <input
                  id="loc-email"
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
                htmlFor="loc-consent"
                className="flex items-start gap-2.5 pt-0.5 cursor-pointer select-none"
              >
                <input
                  id="loc-consent"
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-brand cursor-pointer shrink-0"
                />
                <span className="text-[11px] leading-snug text-slate">
                  I agree to share my contact details to receive location
                  directions and schedule a visit for{" "}
                  {PROJECT_CONFIG.project.name}.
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
                    <span>Book Site Visit</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center lg:justify-start gap-1.5 pt-1 text-[10px] text-slate">
                <ShieldCheck className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>UP RERA: {PROJECT_CONFIG.project.reraNumber}</span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="section-divider" />
      </div>
    </section>
  );
}