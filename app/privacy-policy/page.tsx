"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

export default function PrivacyPolicyPage() {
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
              <span>Data Protection</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-ink tracking-tight">
              Privacy Policy
            </h1>

            <p className="mt-3 text-xs sm:text-sm text-slate leading-relaxed">
              How we collect, use, and protect your contact details on{" "}
              <strong className="font-semibold text-ink">
                {PROJECT_CONFIG.project.name}
              </strong>
              .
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
                1. Information We Collect
              </h2>
              <p>
                When you voluntarily submit an enquiry form to request a
                brochure, floor plan, cost sheet, or site visit, we collect the
                details you provide—such as your full name, phone number, email
                address, and your selected unit preference.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                2. How We Use Your Information
              </h2>
              <p>
                Your details are used strictly to respond to your request, share
                project brochures, floor plans, pricing updates, and coordinate
                site visits via phone call, WhatsApp, SMS, or email. We do not
                sell or rent your personal contact information to unrelated
                third parties.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                3. Data Security &amp; Retention
              </h2>
              <p>
                We take reasonable administrative and technical measures to
                safeguard your submitted information against unauthorized access
                or disclosure. Your data is retained only for as long as needed
                to assist with your property enquiry or comply with applicable
                laws.
              </p>
            </section>

            <section className="space-y-2 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-ink">
                4. Your Choices &amp; Contact
              </h2>
              <p>
                You may request to update, correct, or remove your contact
                details from our communication list at any time by writing to us
                at{" "}
                <a
                  href={`mailto:${PROJECT_CONFIG.contact.email}`}
                  className="text-brand hover:underline font-medium"
                >
                  {PROJECT_CONFIG.contact.email}
                </a>{" "}
                or calling{" "}
                <a
                  href={PROJECT_CONFIG.contact.phoneHref}
                  className="text-brand hover:underline font-medium tabular-nums"
                >
                  {PROJECT_CONFIG.contact.phoneDisplay}
                </a>
                .
              </p>
            </section>
          </motion.article>
        </div>
      </main>

      <Footer />
    </div>
  );
}