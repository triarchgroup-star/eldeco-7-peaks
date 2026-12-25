"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Leaf,
  Building2,
  Waves,
  Layers,
  LayoutGrid,
  CarFront,
} from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

const HIGHLIGHTS = [
  {
    number: "01",
    icon: Leaf,
    title: "Wellness & Greenery Focus",
    detail:
      "Master-planned across approximately 8 acres around open landscapes and calm, nature-led living.",
  },
  {
    number: "02",
    icon: Building2,
    title: "Modern Glass Facade",
    detail:
      "Contemporary exterior architecture across 7 towers designed for daylight and clean sightlines.",
  },
  {
    number: "03",
    icon: Waves,
    title: "1 Lakh Sq. Ft. Clubhouse",
    detail:
      "A dedicated social, fitness, and recreation hub built to serve all 840 residences comfortably.",
  },
  {
    number: "04",
    icon: Layers,
    title: "Low-Density Planning",
    detail:
      "Just 4 apartments per floor supported by 4 high-speed lifts in every tower for everyday privacy.",
  },
  {
    number: "05",
    icon: LayoutGrid,
    title: "Spacious 3 & 4 BHK Homes",
    detail:
      "Practical layouts ranging from 1,700 and 2,100 sq. ft. (3 BHK) up to 2,700 sq. ft. (4 BHK).",
  },
  {
    number: "06",
    icon: CarFront,
    title: "Basement-Led Movement",
    detail:
      "All vehicular movement and arrival lobbies are routed through the basement for safer surface spaces.",
  },
];

export default function Highlights() {
  return (
    <section
      id="highlights"
      className="w-full bg-canvas pt-14 sm:pt-18 lg:pt-22 pb-10 sm:pb-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="text-center max-w-xl mx-auto mb-10 sm:mb-12 space-y-2.5"
        >
          <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-brand">
            <span className="w-6 h-[1.5px] bg-brand" />
            <span>Project Highlights</span>
            <span className="w-6 h-[1.5px] bg-brand" />
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl xl:text-[42px] font-semibold text-ink leading-[1.12] tracking-tight">
            What Makes {PROJECT_CONFIG.project.shortName} Special
          </h2>
        </motion.div>

        {/* Hairline 1 / 2 / 3-Column Matrix (Zero Double Borders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline rounded-md overflow-hidden">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: (idx % 3) * 0.06,
                  ease: MOTION_EASE,
                }}
                className="group relative bg-surface hover:bg-brand-tint/35 transition-colors duration-250 p-6 sm:p-7 flex flex-col gap-3 text-center sm:text-left"
              >
                <span className="absolute left-0 top-0 bottom-0 w-[2.5px] bg-brand scale-y-0 group-hover:scale-y-100 origin-center transition-transform duration-300" />

                <div className="flex items-center justify-center sm:justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-brand tabular-nums">
                    {item.number}
                  </span>
                  <span className="w-9 h-9 rounded-md bg-canvas border border-hairline group-hover:bg-brand group-hover:border-brand text-brand group-hover:text-white flex items-center justify-center transition-colors duration-250 shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-ink leading-snug group-hover:text-brand-dark transition-colors duration-250">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate leading-relaxed">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Section Divider */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
        <div className="section-divider" />
      </div>
    </section>
  );
}