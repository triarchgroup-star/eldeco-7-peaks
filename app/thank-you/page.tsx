import type { Metadata } from "next";
import Link from "next/link";
import { Check, Phone, ArrowLeft } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG } from "@/app/data/projectConfig";

export const metadata: Metadata = {
  title: `Thank You | ${PROJECT_CONFIG.project.name}`,
  robots: {
    index: false,
    follow: false,
  },
};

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

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Navbar />

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 py-20 sm:py-28">
        <div className="w-full max-w-lg bg-surface border border-hairline border-t-[3px] border-t-brand rounded-md p-8 sm:p-12 text-center shadow-[0_14px_38px_-18px_rgba(20,25,23,0.12)]">
          <div className="w-12 h-12 rounded-md bg-brand-tint border border-brand/25 text-brand flex items-center justify-center mx-auto mb-6">
            <Check className="w-6 h-6" strokeWidth={2.2} />
          </div>

          <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
            Enquiry Received
          </span>

          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-ink tracking-tight leading-tight">
            Thank You
          </h1>

          <p className="mt-4 text-sm text-slate leading-relaxed max-w-sm mx-auto">
            We&apos;ve received your details for{" "}
            <strong className="font-semibold text-ink">
              {PROJECT_CONFIG.project.name}
            </strong>
            . Our team will reach out shortly with the brochure, floor plans,
            and pricing.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={PROJECT_CONFIG.contact.phoneHref}
              className="h-11 px-5 rounded-md border border-brand bg-surface hover:bg-brand text-brand hover:text-white text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors duration-200 tabular-nums"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
            </a>

            <a
              href={PROJECT_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-5 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] font-semibold uppercase tracking-[0.16em] inline-flex items-center justify-center gap-2 transition-colors duration-200"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div className="mt-8 pt-6 border-t border-hairline flex flex-col items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink hover:text-brand transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-brand" />
              <span>Back to Home</span>
            </Link>

            <span className="text-[10px] text-slate tabular-nums">
              UP RERA: {PROJECT_CONFIG.project.reraNumber}
            </span>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}