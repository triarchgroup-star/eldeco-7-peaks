"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  Unlock,
  ArrowRight,
  Check,
  X,
  Loader2,
  ShieldCheck,
  FileText,
} from "lucide-react";
import { useLenis } from "lenis/react";
import {
  PROJECT_CONFIG,
  MOTION_EASE,
  type UnitConfig,
} from "@/app/data/projectConfig";

const REVEAL_VIEWPORT = { once: false, amount: 0.15 } as const;

const VAULT_META: Record<
  string,
  { code: string; shortLabel: string; scale: string; orientation: string }
> = {
  "3bhk-classic": {
    code: "E7P-FP-01",
    shortLabel: "3 BHK",
    scale: "1 : 100",
    orientation: "3-Side Open",
  },
  "3bhk-servant": {
    code: "E7P-FP-02",
    shortLabel: "3 BHK + S",
    scale: "1 : 100",
    orientation: "Corner Unit",
  },
  "4bhk-study": {
    code: "E7P-FP-03",
    shortLabel: "4 BHK + Study",
    scale: "1 : 120",
    orientation: "Corner Suite",
  },
  "duplex-penthouse": {
    code: "E7P-FP-04",
    shortLabel: "Penthouse",
    scale: "1 : 150",
    orientation: "Double Level",
  },
};

/* Pure-SVG Minimal Architectural Schematic (Zero Images) */
function BlueprintSchematic({ planId }: { planId: string }) {
  return (
    <svg
      viewBox="0 0 600 340"
      fill="none"
      aria-hidden="true"
      className="w-full h-full object-contain opacity-30 transition-opacity duration-500 group-hover:opacity-45"
    >
      {/* Outer Architectural Boundary */}
      <rect
        x="70"
        y="40"
        width="460"
        height="260"
        stroke="#EAF3EE"
        strokeWidth="1.5"
      />
      <rect
        x="78"
        y="48"
        width="444"
        height="244"
        stroke="#EAF3EE"
        strokeWidth="0.6"
        strokeDasharray="4 4"
      />

      {/* Plan-Specific Interior Partition Lines */}
      {planId === "3bhk-classic" && (
        <>
          <line x1="230" y1="40" x2="230" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="395" y1="40" x2="395" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="70" y1="175" x2="230" y2="175" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="395" y1="165" x2="530" y2="165" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="230" y1="225" x2="395" y2="225" stroke="#EAF3EE" strokeWidth="0.8" />
          {/* Door Swing Arcs */}
          <path d="M230 140 A 26 26 0 0 1 256 166" stroke="#86EFAC" strokeWidth="0.9" />
          <path d="M395 120 A 24 24 0 0 0 371 144" stroke="#86EFAC" strokeWidth="0.9" />
        </>
      )}

      {planId === "3bhk-servant" && (
        <>
          <line x1="215" y1="40" x2="215" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="385" y1="40" x2="385" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="70" y1="155" x2="215" y2="155" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="385" y1="135" x2="530" y2="135" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="385" y1="220" x2="530" y2="220" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="455" y1="220" x2="455" y2="300" stroke="#EAF3EE" strokeWidth="0.8" />
          <path d="M215 110 A 26 26 0 0 1 241 136" stroke="#86EFAC" strokeWidth="0.9" />
          <path d="M385 180 A 24 24 0 0 0 361 204" stroke="#86EFAC" strokeWidth="0.9" />
        </>
      )}

      {planId === "4bhk-study" && (
        <>
          <line x1="195" y1="40" x2="195" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="405" y1="40" x2="405" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="70" y1="170" x2="195" y2="170" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="405" y1="170" x2="530" y2="170" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="195" y1="115" x2="405" y2="115" stroke="#EAF3EE" strokeWidth="0.9" />
          <line x1="300" y1="40" x2="300" y2="115" stroke="#EAF3EE" strokeWidth="0.9" />
          <line x1="195" y1="235" x2="405" y2="235" stroke="#EAF3EE" strokeWidth="0.9" />
          <path d="M195 140 A 24 24 0 0 1 219 164" stroke="#86EFAC" strokeWidth="0.9" />
          <path d="M405 140 A 24 24 0 0 0 381 164" stroke="#86EFAC" strokeWidth="0.9" />
        </>
      )}

      {planId === "duplex-penthouse" && (
        <>
          {/* Split Double-Level Schematic */}
          <line
            x1="300"
            y1="26"
            x2="300"
            y2="314"
            stroke="#86EFAC"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          <line x1="175" y1="40" x2="175" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="425" y1="40" x2="425" y2="300" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="70" y1="170" x2="290" y2="170" stroke="#EAF3EE" strokeWidth="1" />
          <line x1="310" y1="170" x2="530" y2="170" stroke="#EAF3EE" strokeWidth="1" />
          {/* Staircase Treads */}
          {[0, 1, 2, 3, 4].map((step) => (
            <line
              key={step}
              x1="255"
              y1={190 + step * 10}
              x2="288"
              y2={190 + step * 10}
              stroke="#EAF3EE"
              strokeWidth="0.8"
            />
          ))}
          <text
            x="92"
            y="66"
            fill="#86EFAC"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="2"
          >
            LVL 01
          </text>
          <text
            x="462"
            y="66"
            fill="#86EFAC"
            fontSize="9"
            fontFamily="monospace"
            letterSpacing="2"
          >
            LVL 02
          </text>
        </>
      )}

      {/* Masked / Redacted Dimension Bars */}
      <rect x="115" y="102" width="54" height="5" rx="1" fill="#EAF3EE" fillOpacity="0.45" />
      <rect x="442" y="96" width="48" height="5" rx="1" fill="#EAF3EE" fillOpacity="0.45" />
      <rect x="112" y="232" width="60" height="5" rx="1" fill="#EAF3EE" fillOpacity="0.45" />
      <rect x="436" y="252" width="52" height="5" rx="1" fill="#EAF3EE" fillOpacity="0.45" />

      {/* Outer Dimension Callout Ticks */}
      <line x1="70" y1="24" x2="530" y2="24" stroke="#EAF3EE" strokeWidth="0.6" />
      <line x1="70" y1="18" x2="70" y2="30" stroke="#EAF3EE" strokeWidth="0.6" />
      <line x1="530" y1="18" x2="530" y2="30" stroke="#EAF3EE" strokeWidth="0.6" />

      <line x1="50" y1="40" x2="50" y2="300" stroke="#EAF3EE" strokeWidth="0.6" />
      <line x1="44" y1="40" x2="56" y2="40" stroke="#EAF3EE" strokeWidth="0.6" />
      <line x1="44" y1="300" x2="56" y2="300" stroke="#EAF3EE" strokeWidth="0.6" />
    </svg>
  );
}

export default function FloorPlans() {
  const router = useRouter();
  const lenis = useLenis();
  const plans = PROJECT_CONFIG.configurations;

  const [activeIndex, setActiveIndex] = useState(0);
  const [vaultHovered, setVaultHovered] = useState(false);
  const [modalPlan, setModalPlan] = useState<UnitConfig | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    countryCode: "+91",
    phone: "",
    email: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const activePlan = plans[activeIndex];
  const activeMeta = VAULT_META[activePlan.id] ?? {
    code: "E7P-FP-01",
    shortLabel: activePlan.name,
    scale: "1 : 100",
    orientation: "3-Side Open",
  };

  // Lock body scroll & pause Lenis when modal is open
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
            ? `Floor Plan Vault — ${modalPlan.name} (${modalPlan.sizeSqFt})`
            : "Floor Plan Vault — Unlock Request",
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

  return (
    <>
      <section
        id="floorplans"
        className="relative w-full bg-canvas pt-14 sm:pt-18 lg:pt-22 pb-10 sm:pb-14 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* =================================================================
              1. CENTERED SECTION HEADER (Reveal & Exit)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
              <span className="w-6 h-[1.5px] bg-brand" />
              <span>Floor Plans &amp; Price List</span>
              <span className="w-6 h-[1.5px] bg-brand" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl xl:text-[44px] font-semibold text-ink leading-[1.12] tracking-tight">
              Residence Blueprint Vault
            </h2>

            <p className="text-xs sm:text-sm text-slate leading-relaxed">
              Select a configuration below to inspect its specifications and
              unlock the dimensioned floor plan PDF and cost sheet.
            </p>
          </motion.div>

          {/* =================================================================
              2. MOBILE SWITCHER (< lg): CLEAN 2x2 SEGMENTED GRID (ZERO SCROLL)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE }}
            className="grid grid-cols-2 gap-1.5 p-1.5 bg-surface border border-hairline rounded-md mb-5 lg:hidden max-w-xl mx-auto"
          >
            {plans.map((plan, idx) => {
              const isActive = idx === activeIndex;
              const meta = VAULT_META[plan.id];
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`relative px-3 py-2.5 rounded-[4px] text-center transition-colors duration-200 cursor-pointer ${
                    isActive ? "text-white" : "text-ink hover:bg-canvas"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="floorplan-mobile-tab"
                      transition={{ duration: 0.3, ease: MOTION_EASE }}
                      className="absolute inset-0 bg-brand rounded-[4px] z-0"
                    />
                  )}
                  <span className="relative z-10 block text-xs font-semibold tracking-wide">
                    {meta?.shortLabel ?? plan.name}
                  </span>
                  <span
                    className={`relative z-10 block text-[10px] tabular-nums mt-0.5 ${
                      isActive ? "text-white/85" : "text-slate"
                    }`}
                  >
                    {plan.sizeSqFt}
                  </span>
                </button>
              );
            })}
          </motion.div>

          {/* =================================================================
              3. UNIFIED ARCHITECTURAL DOSSIER (Index Rail + Live Lock Vault)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.1, ease: MOTION_EASE }}
            className="max-w-xl lg:max-w-none mx-auto bg-surface border border-hairline rounded-md shadow-[0_16px_44px_-22px_rgba(20,25,23,0.16)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* LEFT RAIL (Desktop Only): Vertical Configuration Index */}
            <div className="hidden lg:flex lg:col-span-5 flex-col border-r border-hairline bg-surface">
              <div className="px-6 py-4 bg-surface-muted/70 border-b border-hairline flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-slate">
                <span>Select Configuration</span>
                <span className="tabular-nums">04 Layouts</span>
              </div>

              <div className="flex-1 divide-y divide-hairline">
                {plans.map((plan, idx) => {
                  const isActive = idx === activeIndex;
                  const meta = VAULT_META[plan.id];
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`group relative w-full text-left px-6 py-5 transition-colors duration-250 cursor-pointer flex items-center justify-between gap-4 ${
                        isActive
                          ? "bg-brand-tint/55"
                          : "bg-surface hover:bg-canvas"
                      }`}
                    >
                      {/* Active Left Indicator */}
                      {isActive && (
                        <motion.span
                          layoutId="floorplan-desktop-rail"
                          transition={{ duration: 0.3, ease: MOTION_EASE }}
                          className="absolute left-0 top-0 bottom-0 w-[3px] bg-brand"
                        />
                      )}

                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`font-mono text-[11px] font-semibold tabular-nums ${
                              isActive ? "text-brand" : "text-slate/65"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate">
                            {plan.tag}
                          </span>
                        </div>

                        <h3
                          className={`font-serif text-2xl font-semibold leading-tight transition-colors ${
                            isActive
                              ? "text-brand-dark"
                              : "text-ink group-hover:text-brand"
                          }`}
                        >
                          {plan.name}
                        </h3>

                        <p className="text-xs text-slate tabular-nums">
                          {plan.sizeSqFt} • {meta?.orientation}
                        </p>
                      </div>

                      <div className="text-right shrink-0 space-y-1">
                        <span
                          className={`block font-serif text-lg font-semibold tabular-nums ${
                            isActive ? "text-brand" : "text-ink"
                          }`}
                        >
                          {plan.price}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate">
                          <Lock className="w-3 h-3 text-brand" />
                          <span>Locked</span>
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="px-6 py-3.5 bg-canvas border-t border-hairline flex items-center gap-2 text-[11px] text-slate">
                <FileText className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Includes room dimensions &amp; complete cost sheet</span>
              </div>
            </div>

            {/* RIGHT STAGE (Desktop & Mobile): The Live Locked Blueprint Vault */}
            <div className="lg:col-span-7 flex flex-col justify-between bg-surface">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlan.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: MOTION_EASE }}
                  className="flex flex-col h-full justify-between"
                >
                  {/* Stage Header */}
                  <div className="px-5 sm:px-7 py-4 sm:py-5 border-b border-hairline flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
                    <div>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                        {activePlan.tag}
                      </span>
                      <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-ink leading-tight">
                        {activePlan.name}
                      </h3>
                    </div>

                    <div className="sm:text-right">
                      <span className="block text-xs font-medium text-slate tabular-nums">
                        {activePlan.sizeSqFt}
                      </span>
                      <span className="block font-serif text-xl font-semibold text-brand tabular-nums">
                        {activePlan.price}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Deep-Pine Locked Vault (Click Anywhere) */}
                  <div className="p-4 sm:p-6 bg-canvas/70 flex-1 flex items-center">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => openUnlockModal(activePlan)}
                      onMouseEnter={() => setVaultHovered(true)}
                      onMouseLeave={() => setVaultHovered(false)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          openUnlockModal(activePlan);
                        }
                      }}
                      aria-label={`Unlock ${activePlan.name} floor plan`}
                      className="group relative w-full min-h-[260px] sm:min-h-[310px] rounded-[4px] bg-brand-dark border border-brand overflow-hidden cursor-pointer select-none focus:outline-none focus:ring-2 focus:ring-brand/50"
                    >
                      {/* Fine CSS Architectural Drafting Grid */}
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "linear-gradient(to right, #EAF3EE 1px, transparent 1px), linear-gradient(to bottom, #EAF3EE 1px, transparent 1px)",
                          backgroundSize: "28px 28px",
                        }}
                      />

                      {/* Pure-SVG Floor Plan Schematic */}
                      <div className="absolute inset-0 p-3 sm:p-5">
                        <BlueprintSchematic planId={activePlan.id} />
                      </div>

                      {/* Subtle Radial Vignette keeping center sharp & inviting */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            "radial-gradient(circle at center, rgba(9,74,46,0.18) 0%, rgba(9,74,46,0.72) 100%)",
                        }}
                      />

                      {/* Corner Technical Brackets */}
                      <span className="pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t border-l border-white/45" />
                      <span className="pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t border-r border-white/45" />
                      <span className="pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l border-white/45" />
                      <span className="pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r border-white/45" />

                      {/* Corner Blueprint Metadata */}
                      <div className="absolute top-3.5 left-5 right-5 flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-white/65 pointer-events-none">
                        <span>REF: {activeMeta.code}</span>
                        <span>SCALE {activeMeta.scale}</span>
                      </div>

                      <div className="absolute bottom-3.5 left-5 right-5 flex items-center justify-between font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-white/65 pointer-events-none">
                        <span>{activeMeta.orientation}</span>
                        <span className="text-[#86EFAC]">PDF • PROTECTED</span>
                      </div>

                      {/* Central Interactive Lock Seal */}
                      <div className="relative z-10 h-full min-h-[260px] sm:min-h-[310px] flex flex-col items-center justify-center px-6 text-center">
                        <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                          {/* Outer Slowly Rotating Dashed Ring */}
                          <motion.div
                            animate={{ rotate: vaultHovered ? 90 : 0 }}
                            transition={{ duration: 0.9, ease: MOTION_EASE }}
                            className="absolute inset-0 rounded-full border border-dashed border-white/40"
                          />
                          {/* Inner Counter-Rotating Hairline Ring */}
                          <motion.div
                            animate={{ rotate: vaultHovered ? -45 : 0 }}
                            transition={{ duration: 0.8, ease: MOTION_EASE }}
                            className="absolute inset-2.5 rounded-full border border-white/25"
                          />
                          {/* Crisp Core Lock Crest */}
                          <motion.div
                            animate={{ scale: vaultHovered ? 1.06 : 1 }}
                            transition={{ duration: 0.3, ease: MOTION_EASE }}
                            className="w-13 h-13 sm:w-14 sm:h-14 rounded-md bg-surface text-brand shadow-xl flex items-center justify-center border border-white/80 transition-colors duration-300 group-hover:bg-brand group-hover:text-white group-hover:border-[#86EFAC]"
                          >
                            {vaultHovered ? (
                              <Unlock className="w-5 h-5 sm:w-6 sm:h-6" />
                            ) : (
                              <Lock className="w-5 h-5 sm:w-6 sm:h-6" />
                            )}
                          </motion.div>
                        </div>

                        <div className="mt-4 space-y-1">
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-[#86EFAC]">
                            Protected Floor Plan
                          </span>
                          <p className="font-serif text-xl sm:text-2xl font-semibold text-white">
                            {vaultHovered
                              ? "Click to Unlock Blueprint"
                              : "Tap to View Dimensions"}
                          </p>
                          <p className="text-[11px] text-white/75 max-w-xs mx-auto">
                            Unlock the high-resolution {activePlan.name} layout
                            and official price breakup.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Stage Footer: Specs + Primary Unlock Button */}
                  <div className="px-5 sm:px-7 py-4 sm:py-5 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
                    <ul className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs text-slate">
                      {activePlan.specs.map((spec) => (
                        <li key={spec} className="inline-flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-brand shrink-0" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={() => openUnlockModal(activePlan)}
                      className="group w-full sm:w-auto h-11 px-6 rounded-md bg-brand hover:bg-brand-dark text-white text-[11px] font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors duration-250 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Unlock Plan</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-250 group-hover:translate-x-1" />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Footnote */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.12, ease: MOTION_EASE }}
            className="mt-4 text-center text-[11px] text-slate"
          >
            *Areas and prices are indicative and subject to change without prior
            notice.
          </motion.p>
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
          UNLOCK FLOOR PLAN MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {modalPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setModalPlan(null)}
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
                onClick={() => setModalPlan(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-ink hover:border-brand flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                    Unlock Blueprint &amp; Cost Sheet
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
                  className="group w-full h-11 rounded-md bg-brand hover:bg-brand-dark disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2 transition-colors duration-250 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Unlocking...</span>
                    </>
                  ) : (
                    <>
                      <span>Get Floor Plan PDF</span>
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