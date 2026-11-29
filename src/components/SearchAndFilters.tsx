import React from 'react';
import { Flame, Search, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { MagneticNavId } from '../data/hyperFramesData';

interface SearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeNav: MagneticNavId;
  onNavChange: (nav: MagneticNavId) => void;
  bestWorksCount: number;
}

const MAGNETIC_NAV_ITEMS: { id: MagneticNavId; label: string; isBest?: boolean }[] = [
  { id: 'all', label: 'All' },
  { id: 'best-works', label: 'Best Works', isBest: true },
  { id: 'pngs-backdrops', label: 'PNG Cutouts & BGs' },
  { id: 'text-png-packs', label: 'Text PNG Packs' },
  { id: 'transitions-vfx-comedy', label: 'Transitions & VFX' },
  { id: 'audio-color-grading', label: 'Audio & Grading' },
  { id: 'editing-suites', label: 'Editing Apps' },
];

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SearchAndFilters: React.FC<SearchAndFiltersProps> = ({
  searchQuery,
  onSearchChange,
  activeNav,
  onNavChange,
  bestWorksCount,
}) => {
  return (
    <section aria-label="Search and editorial navigation" className="space-y-4">
      {/* Sleek Search Bar */}
      <div className="relative">
        <Search
          strokeWidth={1.5}
          className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search PNGs, transitions, SFX, LUTs..."
          aria-label="Search PNGs, transitions, SFX, LUTs"
          className="h-12 w-full rounded-2xl border border-white/10 bg-[#0E0E13]/85 pl-11 pr-11 text-sm text-[#F8FAFC] placeholder:text-slate-500 backdrop-blur-xl transition-colors duration-200 focus:border-[#E5B84B]/60 focus:outline-none focus:ring-2 focus:ring-[#E5B84B]/20"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-white/10 hover:text-white active:scale-[0.96]"
          >
            <X strokeWidth={1.5} className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Magnetic Sliding Category Bar with Right-Edge Gradient Fade Mask */}
      <div className="relative rounded-2xl border border-white/[0.08] bg-[#0B0B0F]/85 p-1.5 backdrop-blur-xl">
        <div
          role="tablist"
          aria-label="Studio showcase sections"
          className="no-scrollbar pill-scroll-mask flex items-center gap-1.5 overflow-x-auto pr-8"
        >
          {MAGNETIC_NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onNavChange(item.id)}
                className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs sm:text-sm transition-transform duration-150 active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B84B]/70 ${
                  isActive
                    ? 'text-[#070709] font-semibold'
                    : 'text-slate-400 font-medium hover:text-[#F8FAFC]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="magnetic-master-pill"
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 rounded-full bg-[#E5B84B] shadow-[0_2px_16px_rgba(229,184,75,0.28)]"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {item.isBest && (
                    <Flame
                      strokeWidth={1.5}
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive ? 'text-[#070709]' : 'text-[#E5B84B]'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{item.label}</span>
                  {item.isBest && (
                    <span className="font-mono text-[10px] opacity-80 tabular-nums">
                      ({bestWorksCount})
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
