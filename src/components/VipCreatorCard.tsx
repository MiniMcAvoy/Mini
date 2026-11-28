import React, { useState } from 'react';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/hyperFramesData';

export const VipCreatorCard: React.FC = () => {
  const [emblemError, setEmblemError] = useState(false);

  return (
    <section
      id="vip-creator-pass"
      aria-label="VIP Creator Pass"
      className="pt-2 pb-10"
    >
      <div className="vip-metallic-glass relative overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Subtle top prism hairline */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Identity & Status */}
          <div className="space-y-5 max-w-2xl">
            <div className="flex items-center gap-4">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-white/25 bg-[#06070B] shadow-[0_0_28px_rgba(6,182,212,0.28)]">
                {!emblemError ? (
                  <img
                    src={STUDIO_CONFIG.emblemUrl}
                    alt="Hyper emblem"
                    referrerPolicy="no-referrer"
                    onError={() => setEmblemError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-lg font-extrabold text-white">
                    H
                  </div>
                )}
              </div>

              <div>
                <div className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-300/90">
                  VIP Creator Pass
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  {STUDIO_CONFIG.brandName}
                </h2>
              </div>
            </div>

            {/* Live Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-emerald-200">
              <span
                className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                aria-hidden="true"
              />
              <span>Open for Paid Edits &amp; Custom Orders</span>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Need a custom wedding invitation reel, bespoke automotive velocity edit, or full creator preset bundle? Connect directly with the studio on Instagram or WhatsApp.
            </p>

            {/* Two Interactive Instagram Profile Pills */}
            <div className="flex flex-wrap items-center gap-3">
              {STUDIO_CONFIG.instagramHandles.map((ig) => (
                <a
                  key={ig.handle}
                  href={ig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-all duration-200 hover:border-pink-400/60 hover:bg-pink-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
                >
                  <Instagram className="h-4 w-4 text-pink-400 shrink-0" aria-hidden="true" />
                  <span>{ig.handle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Primary Magnetic CTA */}
          <div className="flex flex-col items-stretch sm:items-start lg:items-end gap-3 shrink-0">
            <a
              href={STUDIO_CONFIG.vipBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-500 px-7 py-3.5 text-sm sm:text-base font-bold text-white shadow-[0_12px_36px_rgba(79,70,229,0.45)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_16px_44px_rgba(6,182,212,0.45)] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>Chat on WhatsApp • {STUDIO_CONFIG.displayPhone}</span>
            </a>
            <span className="text-center lg:text-right font-mono text-[11px] text-slate-400">
              Direct Studio Desk · Fast Turnaround
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
