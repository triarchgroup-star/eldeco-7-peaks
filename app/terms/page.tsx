"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

export default function TermsPage() {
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
              <span>Website Usage Terms</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink tracking-tight">
              Terms &amp; Conditions
            </h1>

            <p className="mt-3 text-xs sm:text-sm text-slate leading-relaxed">
              Terms governing the use of this{" "}
              <strong className="font-semibold text-ink">
                {PROJECT_CONFIG.project.name}
              </strong>{" "}
              information portal • UP RERA:{" "}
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
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing this website or submitting an enquiry for{" "}
                <strong className="font-semibold text-ink">
                  {PROJECT_CONFIG.project.name}
                </strong>
                , you agree to use the site lawfully and solely for personal
                real estate information and research.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                2. No Binding Offer
              </h2>
              <p>
                All project specifications, unit sizes, indicative prices,
                floor plans, and amenities displayed on this website are for
                reference only and do not constitute a binding offer, warranty,
                or guarantee of allotment.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                3. Intellectual Property
              </h2>
              <p>
                Page layouts, custom text, and interface design belong to the
                site operator, while project brand names, logos, and trademarks
                belong to their respective lawful owners. Unauthorized copying
                or commercial scraping of this site is prohibited.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                4. Governing Law &amp; Updates
              </h2>
              <p>
                These terms are governed by the laws of India, subject to the
                jurisdiction of courts in Gautam Buddh Nagar, Uttar Pradesh. We
                may update these terms at any time without prior notice.
              </p>
            </section>
          </motion.article>
        </div>
      </main>

      <Footer />
    </div>
  );
}