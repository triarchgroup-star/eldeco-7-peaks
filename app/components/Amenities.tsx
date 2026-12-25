"use client";
import { BASE_PATH } from "@/app/data/projectConfig";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { MOTION_EASE } from "@/app/data/projectConfig";

const REVEAL_VIEWPORT = { once: false, amount: 0.15 } as const;

const AMENITIES = [
  {
    id: "padel",
    title: "Padel Ball Court",
    category: "Sports",
    image: "/amenities/a1.webp",
  },
  {
    id: "badminton",
    title: "Indoor Badminton Courts",
    category: "Sports",
    image: "/amenities/a2.webp",
  },
  {
    id: "library",
    title: "Library",
    category: "Community",
    image: "/amenities/a3.webp",
  },
  {
    id: "gym",
    title: "Gymnasium",
    category: "Fitness",
    image: "/amenities/a4.webp",
  },
  {
    id: "yoga",
    title: "Yoga & Wellness Studio",
    category: "Wellness",
    image: "/amenities/a5.webp",
  },
  {
    id: "tennis",
    title: "Tennis Court",
    category: "Sports",
    image: "/amenities/a6.webp",
  },
];

export default function Amenities() {
  return (
    <section
      id="amenities"
      className="relative w-full bg-canvas pt-14 sm:pt-18 lg:pt-22 pb-10 sm:pb-14 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.55, ease: MOTION_EASE }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12 space-y-2.5"
        >
          <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            <span className="w-6 h-[1.5px] bg-brand" />
            <span>Lifestyle &amp; Sports</span>
            <span className="w-6 h-[1.5px] bg-brand" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl xl:text-[44px] font-semibold text-ink leading-[1.12] tracking-tight">
            Amenities
          </h2>
        </motion.div>

        {/* Clean 2-Col Mobile / 3-Col Desktop Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {AMENITIES.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{
                duration: 0.48,
                delay: (idx % 3) * 0.06,
                ease: MOTION_EASE,
              }}
              className="group bg-surface border border-hairline hover:border-brand rounded-md overflow-hidden transition-colors duration-300 flex flex-col"
            >
              <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-muted">
                <Image
                  src={`${BASE_PATH}${item.image}`}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="px-3.5 py-3 sm:px-5 sm:py-4 text-center sm:text-left border-t border-hairline">
                <span className="block text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                  {item.category}
                </span>
                <h3 className="mt-0.5 font-serif text-sm sm:text-xl font-semibold text-ink leading-snug group-hover:text-brand-dark transition-colors duration-250">
                  {item.title}
                </h3>
              </div>
            </motion.article>
          ))}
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
  );
}