import React, { useState } from 'react';
import { STUDIO_CONFIG } from '../data/hyperFramesData';

interface HeaderProps {
  onResetHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onResetHome }) => {
  const [emblemError, setEmblemError] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.08] bg-[#06070B]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Emblem + Wordmark */}
        <button
          type="button"
          onClick={onResetHome}
          className="group flex items-center gap-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded-xl py-0.5 pr-2"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-white/15 bg-[#0D1019] shadow-[0_0_20px_rgba(79,70,229,0.28)]">
            {!emblemError ? (
              <img
                src={STUDIO_CONFIG.emblemUrl}
                alt="Hyper emblem"
                referrerPolicy="no-referrer"
                onError={() => setEmblemError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 text-sm font-extrabold tracking-tighter text-white">
                H
              </div>
            )}
          </div>
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#F8FAFC] whitespace-nowrap">
            {STUDIO_CONFIG.brandName}
          </span>
        </button>

        {/* Right Zone: Live Studio Status + Direct Book Jump */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300 whitespace-nowrap">
            <span
              className="inline-block h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]"
              aria-hidden="true"
            />
            <span className="hidden xs:inline sm:inline">Studio Online</span>
            <span className="sm:hidden">Online</span>
          </div>

          <a
            href="#vip-creator-pass"
            className="inline-flex min-h-[40px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:border-cyan-400/50 hover:bg-white/[0.1] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Book Edit
          </a>
        </div>
      </div>
    </header>
  );
};
