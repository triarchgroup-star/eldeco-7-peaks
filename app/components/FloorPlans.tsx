"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  ArrowRight,
  Check,
  X,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useLenis } from "lenis/react";
import {
  PROJECT_CONFIG,
  MOTION_EASE,
  type UnitConfig,
} from "@/app/data/projectConfig";

const SHORT_LABELS: Record<string, string> = {
  "3bhk-classic": "3 BHK (2T)",
  "3bhk-servant": "3 BHK (3T)",
  "4bhk-study": "4 BHK",
};

interface PlanCardProps {
  plan: UnitConfig;
  onUnlock: (plan: UnitConfig) => void;
}

function PlanCard({ plan, onUnlock }: PlanCardProps) {
  return (
    <article className="flex flex-col h-full bg-surface border border-hairline hover:border-brand rounded-md overflow-hidden transition-colors duration-250">
      {/* Header */}
      <div className="p-5 sm:p-6 border-b border-hairline text-center lg:text-left">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
          {plan.tag}
        </span>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-ink leading-tight">
          {plan.name}
        </h3>
        <div className="mt-3 pt-3 border-t border-hairline/70 flex items-baseline justify-between gap-3">
          <span className="text-xs font-medium text-slate tabular-nums">
            {plan.sizeSqFt}
          </span>
          <span className="font-serif text-lg font-semibold text-brand tabular-nums">
            {plan.price}
          </span>
        </div>
      </div>

      {/* Locked Preview (No Image) */}
      <button
        type="button"
        onClick={() => onUnlock(plan)}
        aria-label={`Request ${plan.name} floor plan`}
        className="group relative w-full aspect-[16/10] bg-brand-dark border-b border-hairline flex flex-col items-center justify-center gap-3 overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "linear-gradient(to right, #EAF3EE 1px, transparent 1px), linear-gradient(to bottom, #EAF3EE 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        <span className="relative z-10 w-12 h-12 rounded-md bg-surface text-brand flex items-center justify-center shadow-sm transition-transform duration-250 group-hover:-translate-y-0.5">
          <Lock className="w-5 h-5" />
        </span>

        <span className="relative z-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90 group-hover:text-white transition-colors">
          Floor Plan Locked
        </span>
      </button>

      {/* Specs & CTA */}
      <div className="flex-1 flex flex-col justify-between p-5 sm:p-6 gap-6">
        <ul className="space-y-2.5 text-xs text-slate">
          {plan.specs.map((spec) => (
            <li key={spec} className="flex items-start gap-2 leading-snug">
              <Check className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
              <span>{spec}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => onUnlock(plan)}
          className="group w-full h-11 rounded-md bg-brand hover:bg-brand-dark text-white text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors duration-250 cursor-pointer"
        >
          <span>Request Floor Plan</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-250 group-hover:translate-x-0.5" />
        </button>
      </div>
    </article>
  );
}

export default function FloorPlans() {
  const router = useRouter();
  const lenis = useLenis();
  const plans = PROJECT_CONFIG.configurations;

  const [activeIndex, setActiveIndex] = useState(0);
  const [modalPlan, setModalPlan] = useState<UnitConfig | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
  });
  const [consent, setConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (modalPlan) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalPlan(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalPlan, lenis]);

  const openUnlockModal = (plan: UnitConfig) => {
    setErrorMsg("");
    setModalPlan(plan);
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
          source: modalPlan
            ? `Floor Plans — ${modalPlan.name} (${modalPlan.sizeSqFt})`
            : "Floor Plans — Request",
        }),
      });

      if (res.ok) {
        setModalPlan(null);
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

  const activePlan = plans[activeIndex] ?? plans[0];

  return (
    <>
      <section
        id="floorplans"
        className="w-full bg-canvas pt-14 sm:pt-18 lg:pt-22 pb-10 sm:pb-14"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="text-center max-w-xl mx-auto mb-10 sm:mb-12 space-y-2.5"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
              <span className="w-6 h-[1.5px] bg-brand" />
              <span>Floor Plans &amp; Pricing</span>
              <span className="w-6 h-[1.5px] bg-brand" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl xl:text-[42px] font-semibold text-ink leading-[1.12] tracking-tight">
              Configurations
            </h2>

            <p className="text-xs sm:text-sm text-slate leading-relaxed">
              Starting BSP {PROJECT_CONFIG.project.startingPrice} plus other
              applicable charges. Select a layout to request the PDF and cost
              sheet.
            </p>
          </motion.div>

          {/* Mobile: Single-Row 3-Tab Switcher + Active Card */}
          <div className="lg:hidden max-w-md mx-auto space-y-4">
            <div className="grid grid-cols-3 gap-1 p-1 bg-surface border border-hairline rounded-md">
              {plans.map((plan, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`py-2.5 px-2 rounded-[4px] text-[11px] font-semibold tracking-wide transition-colors cursor-pointer ${
                      isActive
                        ? "bg-brand text-white"
                        : "text-ink hover:bg-canvas"
                    }`}
                  >
                    {SHORT_LABELS[plan.id] ?? plan.group}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activePlan.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: MOTION_EASE }}
              >
                <PlanCard plan={activePlan} onUnlock={openUnlockModal} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop: Symmetrical 3-Column Grid */}
          <div className="hidden lg:grid lg:grid-cols-3 gap-6 xl:gap-8 items-stretch">
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.07,
                  ease: MOTION_EASE,
                }}
              >
                <PlanCard plan={plan} onUnlock={openUnlockModal} />
              </motion.div>
            ))}
          </div>

          <p className="mt-5 text-center text-[11px] text-slate">
            *Areas and prices are indicative and subject to change without prior
            notice.
          </p>
        </div>

        {/* Section Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
          <div className="section-divider" />
        </div>
      </section>

      {/* Request Floor Plan Modal */}
      <AnimatePresence>
        {modalPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: MOTION_EASE }}
            onClick={() => setModalPlan(null)}
            className="fixed inset-0 z-[80] bg-ink/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-surface border border-hairline border-t-[3px] border-t-brand rounded-md p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalPlan(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-ink hover:border-brand flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                    Floor Plan &amp; Cost Sheet
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                    {modalPlan.name}
                  </h3>
                  <p className="text-xs text-slate tabular-nums mt-0.5">
                    {modalPlan.sizeSqFt} • {modalPlan.price}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="fp-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fp-name"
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
                    htmlFor="fp-phone"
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
                      id="fp-phone"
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
                    htmlFor="fp-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="fp-email"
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
                  htmlFor="fp-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="fp-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-brand cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive the floor
                    plan PDF and pricing for {PROJECT_CONFIG.project.name}.
                  </span>
                </label>

                {errorMsg && (
                  <p className="text-xs text-red-700 font-medium">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full h-11 rounded-md bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors duration-250 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Floor Plan PDF</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-0.5" />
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