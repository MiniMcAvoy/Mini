import React, { useState } from 'react';
import { STUDIO_CONFIG } from '../data/hyperFramesData';

interface HeaderProps {
  onResetHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onResetHome }) => {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/[0.06] bg-[#070709]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onResetHome}
          className="group flex items-center gap-3 rounded-xl py-0.5 pr-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B84B]/70"
        >
          {logoError ? (
            <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-[#E5B84B]/40 bg-[#12100B] text-xs font-extrabold tracking-tight text-[#E5B84B]">
              HF
            </span>
          ) : (
            <img
              src="/hyper-logo.png"
              alt="HYPER FRAMES logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full border border-[#E5B84B]/35 object-cover shadow-[0_0_18px_rgba(229,184,75,0.18)]"
            />
          )}
          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#F8FAFC] whitespace-nowrap">
            {STUDIO_CONFIG.brandName}
          </span>
        </button>
      </div>
    </header>
  );
};
