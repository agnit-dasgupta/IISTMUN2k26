/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import {
  Lock,
  ArrowRight,
  ArrowLeft,
  Mail,
  Phone,
  X
} from "lucide-react";
import { motion } from "motion/react";

export interface FirstRoundClosedPlaceholderProps {
  title?: string;
  subtitle?: string;
  edition?: string;
  badge?: string;
  description?: string;
  initialPreference?: { country?: string; committee?: string } | null;
  clearInitialPreference?: () => void;
  setActiveTab?: (tab: string) => void;
  embedded?: boolean;
  onBack?: () => void;
}

export default function FirstRoundClosedPlaceholder({
  title = "First Round Registration",
  subtitle = "College & University Delegates • Intake Status",
  edition = "CONVOCATION DISPATCH • 14TH EDITION",
  badge = "REGISTRATIONS CLOSED",
  description,
  initialPreference,
  clearInitialPreference,
  setActiveTab,
  embedded = false,
  onBack
}: FirstRoundClosedPlaceholderProps) {
  const handleGoHome = () => {
    if (onBack) {
      onBack();
    } else if (setActiveTab) {
      setActiveTab("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className={`w-full text-left ${embedded ? "py-2 sm:py-4" : "mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16"}`}>
      {/* Back button (only if not embedded) */}
      {!embedded && (
        <button
          onClick={handleGoHome}
          className="group inline-flex items-center gap-2 text-xs font-sans uppercase tracking-[0.16em] text-[#8A9A7E] hover:text-[#C9A86A] transition-colors mb-6 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Return to Portal Convocation
        </button>
      )}

      {/* Main Closed Dispatch Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative border border-rose-500/35 bg-gradient-to-b from-[#233124]/95 via-[#1E281F]/90 to-[#162117]/95 backdrop-blur-md p-6 sm:p-10 lg:p-12 overflow-hidden shadow-2xl"
      >




        <div className="relative z-10 space-y-6">
          {/* Top Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C9A86A]/20 pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#C9A86A] bg-[#2E3B2F] border border-[#C9A86A]/40 px-2.5 py-1">
                {edition}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-rose-300 border border-rose-500/40 bg-rose-950/70 px-2.5 py-1 font-bold">
                {badge}
              </span>
            </div>
          </div>

          {/* Central Title & Notice */}
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-rose-300/90 uppercase tracking-[0.18em]">
              <Lock className="h-4 w-4 text-rose-400" />
              <span>{subtitle}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#EDE6D3] font-normal tracking-tight leading-tight">
              {title} <br />
              <span className="text-rose-300 italic">Now Closed</span>
            </h1>

            <p className="font-sans text-xs sm:text-sm text-[#EDE6D3]/85 leading-relaxed font-light">
              {description || (
                <>
                  First Round registrations for college and university delegates at{" "}
                  <strong className="text-[#EDE6D3] font-medium">IIST Model United Nations 2027</strong>{" "}
                  are now officially closed. We extend our sincere gratitude to all applicants. Delegates who have already submitted their dossiers will receive further allotment and verification communications via email and WhatsApp.
                </>
              )}
            </p>

            {/* Show notice if navigated from Country Matrix with a preference */}
            {initialPreference && (initialPreference.committee || initialPreference.country) && (
              <div className="flex items-center justify-between gap-3 p-3 bg-rose-950/40 border border-rose-500/40 text-xs shadow-md">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="h-2 w-2 rounded-full bg-rose-400 shrink-0" />
                  <span className="font-sans text-[#EDE6D3] truncate">
                    Selected Matrix Entry:{" "}
                    <strong className="text-rose-200">
                      {initialPreference.country ? `${initialPreference.country} — ` : ""}
                      {initialPreference.committee}
                    </strong>{" "}
                    (First Round intake is currently closed)
                  </span>
                </div>
                {clearInitialPreference && (
                  <button
                    type="button"
                    onClick={clearInitialPreference}
                    className="p-1 text-[#8A9A7E] hover:text-[#EDE6D3] transition-colors cursor-pointer"
                    title="Dismiss selection"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Open Registration Pathways */}
          {setActiveTab && (
            <div className="pt-4 border-t border-[#C9A86A]/20">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#8BA06F] block mb-3">
                OTHER OPEN REGISTRATIONS:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Pathway 1: School Round */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("register-portal-school");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="p-3.5 text-left border border-[#C9A86A]/40 bg-[#2E3B2F]/60 hover:bg-[#2E3B2F] hover:border-[#C9A86A] transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="font-serif text-xs text-[#EDE6D3] font-medium group-hover:text-[#C9A86A] transition-colors flex items-center gap-1.5 flex-wrap">
                      <span>School Round</span>
                      <span className="text-[8px] font-mono bg-[#1A1F1A] text-[#C9A86A] border border-[#C9A86A]/40 px-1 font-bold">OPEN</span>
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0 text-[#8A9A7E] group-hover:translate-x-1 group-hover:text-[#C9A86A] transition-all" />
                  </div>
                  <p className="font-sans text-[10px] text-[#8A9A7E]">
                    Secondary students (Classes 8&ndash;12) &bull; Live school intake.
                  </p>
                </button>

                {/* Pathway 2: UNGA Online Committee */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("register-portal-unga");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="p-3.5 text-left border border-[#C9A86A]/40 bg-[#2E3B2F]/60 hover:bg-[#2E3B2F] hover:border-[#C9A86A] transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="font-serif text-xs text-[#EDE6D3] font-medium group-hover:text-[#C9A86A] transition-colors flex items-center gap-1.5 flex-wrap">
                      <span>UNGA (Online)</span>
                      <span className="text-[8px] font-mono bg-[#1A1F1A] text-[#C9A86A] border border-[#C9A86A]/40 px-1 font-bold">OPEN</span>
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0 text-[#8A9A7E] group-hover:translate-x-1 group-hover:text-[#C9A86A] transition-all" />
                  </div>
                  <p className="font-sans text-[10px] text-[#8A9A7E]">
                    Global virtual deliberative chamber &bull; 16&ndash;17 Jan 2027.
                  </p>
                </button>

                {/* Pathway 3: Campus Ambassador */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("register-portal-ca");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="p-3.5 text-left border border-[#8BA06F]/50 bg-[#1A1F1A]/80 hover:bg-[#2E3B2F]/60 hover:border-[#8BA06F] transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-1 gap-2">
                    <span className="font-serif text-xs text-emerald-300 font-medium group-hover:text-emerald-200 transition-colors flex items-center gap-1.5 flex-wrap">
                      <span>Campus Ambassador</span>
                      <span className="text-[8px] font-mono bg-emerald-950 text-emerald-300 border border-emerald-500/40 px-1">OPEN</span>
                    </span>
                    <ArrowRight className="h-3 w-3 shrink-0 text-[#8A9A7E] group-hover:translate-x-1 group-hover:text-emerald-300 transition-all" />
                  </div>
                  <p className="font-sans text-[10px] text-[#8A9A7E]">
                    Represent IISTMUN at your college and earn rewards.
                  </p>
                </button>
              </div>
            </div>
          )}

          {/* Official Sign-off & Contacts */}
          <div className="pt-4 border-t border-[#C9A86A]/20 flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2.5 text-xs font-mono text-[#8A9A7E]">
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#C9A86A] shrink-0" />
              <span>
                Inquiries:{" "}
                <a href="mailto:support@iistmun.org" className="text-[#EDE6D3] hover:text-[#C9A86A] underline">
                  support@iistmun.org
                </a>
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#C9A86A] shrink-0" />
                Sonit Nooney (USG DA): +91 90827 95092
              </span>
              <span className="flex items-center gap-1.5">
                <Phone className="h-3.5 w-3.5 text-[#C9A86A] shrink-0" />
                Himanshi Poddar (USG DA): +91 89831 25415
              </span>
            </div>
          </div>
        </div>

        {/* Decorative background crest watermark */}
        <div className="absolute -right-12 -bottom-12 opacity-5 pointer-events-none">
          <img src="/logo-emblem-transparent.png" alt="Emblem" className="w-80 h-80 object-contain" />
        </div>
      </motion.div>
    </div>
  );
}
