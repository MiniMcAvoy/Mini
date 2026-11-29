import React, { useState } from 'react';
import { ArrowUpRight, Instagram, MessageCircle } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/hyperFramesData';

export const EditorialFooter: React.FC = () => {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="mt-8 border-t border-white/[0.08] bg-[#070709]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          {/* Left: Exact Uploaded Circular Logo + Title + Tagline */}
          <div className="flex items-center gap-4">
            {logoError ? (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#E5B84B]/40 bg-[#12100B] text-sm font-extrabold tracking-tight text-[#E5B84B]">
                HF
              </span>
            ) : (
              <img
                src="/hyper-logo.png"
                alt="HYPER FRAMES logo"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-12 w-12 shrink-0 rounded-full border border-[#E5B84B]/35 object-cover shadow-[0_0_22px_rgba(229,184,75,0.16)]"
              />
            )}
            <div>
              <div className="text-base sm:text-lg font-extrabold tracking-tight text-[#F8FAFC]">
                {STUDIO_CONFIG.brandName}
              </div>
              <p className="text-xs sm:text-sm italic text-[#94A3B8]">
                {STUDIO_CONFIG.tagline}
              </p>
            </div>
          </div>

          {/* Right: Understated Dark Glass Social Links + Champagne Gold Main Footer CTA */}
          <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
            <div className="flex flex-wrap items-center gap-2">
              {STUDIO_CONFIG.instagramHandles.map((ig) => (
                <a
                  key={ig.handle}
                  href={ig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs font-medium text-slate-200 transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.1] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B84B]/70"
                >
                  <Instagram strokeWidth={1.5} className="h-3.5 w-3.5 text-[#E5B84B] shrink-0" aria-hidden="true" />
                  <span>{ig.handle}</span>
                  <ArrowUpRight strokeWidth={1.5} className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                </a>
              ))}
            </div>

            <a
              href={STUDIO_CONFIG.vipBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#E5B84B] px-5 py-2 text-xs sm:text-sm font-bold text-[#070709] shadow-[0_4px_22px_rgba(229,184,75,0.24)] transition-transform duration-150 hover:bg-[#EEC660] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D47E]"
            >
              <MessageCircle strokeWidth={1.5} className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Start a Custom Edit</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
