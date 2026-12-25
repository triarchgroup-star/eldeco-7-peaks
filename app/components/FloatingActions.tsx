"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageSquareText,
  X,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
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

export default function FloatingActions() {
  const router = useRouter();
  const lenis = useLenis();

  const [modalOpen, setModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Lock body scroll & pause Lenis when modal is open
  useEffect(() => {
    if (modalOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
    } else {
      document.body.style.overflow = "";
      lenis?.start();
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [modalOpen, lenis]);

  const openModal = () => {
    setErrorMsg("");
    setModalOpen(true);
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
          source: "Floating Actions — Quick Enquiry",
        }),
      });

      if (res.ok) {
        setModalOpen(false);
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
      {/* =====================================================================
          1. DESKTOP VIEW: RIGHT-MIDDLE STICKY STACK (Hover Labels)
         ===================================================================== */}
      <aside
        aria-label="Quick Actions"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-2.5"
      >
        {/* Call */}
        <a
          href={PROJECT_CONFIG.contact.phoneHref}
          aria-label="Call Advisory Desk"
          className="group relative flex items-center justify-center w-11 h-11 rounded-md bg-surface hover:bg-brand border border-brand text-brand hover:text-white shadow-md transition-all duration-250 hover:-translate-x-0.5"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span className="pointer-events-none absolute right-[54px] px-3 py-1.5 rounded-md bg-surface border border-hairline text-ink text-[11px] font-semibold tracking-[0.08em] tabular-nums whitespace-nowrap shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
            {PROJECT_CONFIG.contact.phoneDisplay}
          </span>
        </a>

        {/* Enquire */}
        <button
          type="button"
          onClick={openModal}
          aria-label="Open Enquiry Form"
          className="group relative flex items-center justify-center w-11 h-11 rounded-md bg-brand hover:bg-brand-dark border border-brand text-white shadow-md transition-all duration-250 hover:-translate-x-0.5 cursor-pointer"
        >
          <MessageSquareText className="w-4 h-4 shrink-0" />
          <span className="pointer-events-none absolute right-[54px] px-3 py-1.5 rounded-md bg-surface border border-hairline text-ink text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
            Enquire Now
          </span>
        </button>

        {/* WhatsApp */}
        <a
          href={PROJECT_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-11 h-11 rounded-md bg-[#16A34A] hover:bg-[#15803D] border border-[#16A34A] text-white shadow-md transition-all duration-250 hover:-translate-x-0.5"
        >
          <WhatsAppIcon className="w-5 h-5 shrink-0" />
          <span className="pointer-events-none absolute right-[54px] px-3 py-1.5 rounded-md bg-surface border border-hairline text-ink text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
            WhatsApp
          </span>
        </a>
      </aside>

      {/* =====================================================================
          2. MOBILE & TABLET VIEW: STICKY BOTTOM BAR (Call | Enquire | WhatsApp)
         ===================================================================== */}
      <div
        role="region"
        aria-label="Mobile Quick Actions"
        className="flex lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-surface/98 backdrop-blur-md border-t border-hairline shadow-[0_-6px_20px_-6px_rgba(20,25,23,0.14)]"
      >
        <a
          href={PROJECT_CONFIG.contact.phoneHref}
          className="flex-1 flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-brand active:bg-brand-tint transition-colors"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" />
          <span>Call</span>
        </a>

        <button
          type="button"
          onClick={openModal}
          className="flex-1 flex items-center justify-center gap-1.5 bg-brand active:bg-brand-dark text-white text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          <MessageSquareText className="w-3.5 h-3.5 shrink-0" />
          <span>Enquire</span>
        </button>

        <a
          href={PROJECT_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-[#16A34A] active:bg-[#15803D] text-white text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* =====================================================================
          3. QUICK ENQUIRY MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setModalOpen(false)}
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
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-ink hover:border-brand flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                    Instant Callback Desk
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-ink">
                    Enquire Now
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="fa-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fa-name"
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
                    htmlFor="fa-phone"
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
                      id="fa-phone"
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
                    htmlFor="fa-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="fa-email"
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
                  htmlFor="fa-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="fa-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-brand cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive details and
                    pricing for {PROJECT_CONFIG.project.name}.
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
                      <span>Get Instant Details</span>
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