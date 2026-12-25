"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, ExternalLink } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />

      <main className="flex-1 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: MOTION_EASE }}
            className="mb-6"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate hover:text-brand transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-brand" />
              <span>Back to Home</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="bg-surface border border-hairline border-t-[3px] border-t-brand rounded-md p-6 sm:p-10 mb-6 text-center sm:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-tint border border-brand/25 text-[10px] font-semibold uppercase tracking-[0.2em] text-brand mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Legal &amp; RERA Disclosure</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink tracking-tight">
              Disclaimer
            </h1>

            <p className="mt-3 text-xs sm:text-sm text-slate leading-relaxed">
              <strong className="font-semibold text-ink">
                {PROJECT_CONFIG.project.name}
              </strong>{" "}
              • {PROJECT_CONFIG.project.locationShort} • UP RERA:{" "}
              <strong className="font-semibold text-brand tabular-nums">
                {PROJECT_CONFIG.project.reraNumber}
              </strong>
            </p>
          </motion.div>

          <motion.article
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: MOTION_EASE }}
            className="bg-surface border border-hairline rounded-md p-6 sm:p-10 space-y-6 text-xs sm:text-sm leading-relaxed text-slate"
          >
            <section className="space-y-2">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                1. Informational Purpose Only
              </h2>
              <p>
                This website is operated by an authorised marketing channel
                partner for{" "}
                <strong className="font-semibold text-ink">
                  {PROJECT_CONFIG.project.name}
                </strong>
                . All content, specifications, layouts, and visuals are for
                informational and representation purposes only and do not
                constitute an offer to avail of any service or a legally binding
                commitment.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                2. RERA Verification
              </h2>
              <p>
                The project is registered with the Uttar Pradesh Real Estate
                Regulatory Authority (UP RERA) under Registration No.{" "}
                <strong className="font-semibold text-ink tabular-nums">
                  {PROJECT_CONFIG.project.reraNumber}
                </strong>
                . Prospective buyers are advised to independently verify all
                project details, approvals, and status on the official UP RERA
                portal (
                <a
                  href={PROJECT_CONFIG.project.reraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline inline-flex items-center gap-1 font-medium"
                >
                  <span>www.up-rera.in</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                ) before making any purchase decision.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                3. Pricing &amp; Availability
              </h2>
              <p>
                Indicative prices, unit areas, and floor plan details mentioned
                on this website are subject to change without prior notice, and
                all properties remain subject to availability. Final terms of
                sale and allotment are governed solely by the executed agreement
                for sale and official developer documents.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                4. Visuals &amp; Travel Times
              </h2>
              <p>
                Images, renders, and amenity previews are for representational
                purposes only and may vary from the actual finished development.
                Travel times and distances to nearby expressways or landmarks
                are approximate estimates under normal traffic conditions.
              </p>
            </section>
          </motion.article>
        </div>
      </main>

      <Footer />
    </div>
  );
}