import React from 'react';
import { Flame, Search, X } from 'lucide-react';
import { QUICK_FILTER_PILLS, type QuickFilterTag } from '../data/hyperFramesData';

interface SearchAndFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeFilter: QuickFilterTag;
  onFilterChange: (filter: QuickFilterTag) => void;
  bestWorksCount: number;
  totalCatalogItems: number;
}

export const SearchAndFilters: React.FC<SearchAndFiltersProps> = ({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  bestWorksCount,
  totalCatalogItems,
}) => {
  return (
    <section aria-label="Studio hero, search, and vault filters" className="space-y-6">
      {/* Compact Editorial Hero Section (No Auto-Playing Videos) */}
      <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0D1019]/55 px-5 py-6 sm:px-8 sm:py-8 backdrop-blur-xl">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/45 via-50% to-transparent"
          aria-hidden="true"
        />

        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-3">
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1 text-[11px] font-mono font-medium tracking-[0.14em] text-cyan-300/95">
              PREMIUM VIDEO EDITS • PNG PACKS • CREATOR ASSETS
            </div>

            {/* Hero Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#F8FAFC] leading-[1.12] text-balance">
              Crafting High-Impact Visuals &amp; Ready-to-Use Editing Vaults.
            </h1>

            {/* Short 2-line Studio Intro */}
            <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
              HYPER FRAMES is a dedicated creative studio delivering custom reels, cinematic invitations, and curated editing packs—spanning transparent PNGs, optical overlays, studio SFX, and calibrated presets.
            </p>
          </div>

          <div className="flex items-center gap-2.5 font-mono text-xs text-slate-400 tabular-nums whitespace-nowrap shrink-0">
            <span>13 Curated Vaults</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-200">{totalCatalogItems} Ready Items</span>
          </div>
        </div>
      </div>

      {/* Instant Search Bar & Quick-Filter Pills */}
      <div className="space-y-3.5">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search edits, PNGs, overlays, templates..."
            aria-label="Search edits, PNGs, overlays, templates"
            className="h-12 w-full rounded-2xl border border-white/[0.1] bg-[#0D1019]/85 pl-11 pr-12 text-sm text-[#F8FAFC] placeholder:text-slate-500 backdrop-blur-xl transition-all duration-200 focus:border-cyan-400/60 focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Quick-Filter Pill Bar */}
        <div
          role="tablist"
          aria-label="Vault filters"
          className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pt-0.5"
        >
          {/* All Vaults Pill */}
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'All Vaults'}
            onClick={() => onFilterChange('All Vaults')}
            className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              activeFilter === 'All Vaults'
                ? 'border border-cyan-400/60 bg-white text-[#06070B] font-semibold shadow-[0_0_18px_rgba(6,182,212,0.28)]'
                : 'border border-white/[0.09] bg-[#0D1019]/75 text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            All Vaults
          </button>

          {/* Standout Best Works Pill */}
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'Best Works'}
            onClick={() =>
              onFilterChange(activeFilter === 'Best Works' ? 'All Vaults' : 'Best Works')
            }
            className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
              activeFilter === 'Best Works'
                ? 'bg-gradient-to-r from-indigo-500 via-violet-500 to-pink-500 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)]'
                : 'border border-pink-500/35 bg-gradient-to-r from-indigo-500/15 via-violet-500/15 to-pink-500/15 text-white hover:border-pink-400/60 hover:from-indigo-500/25 hover:to-pink-500/25'
            }`}
          >
            <Flame className="h-4 w-4 text-amber-300 shrink-0" aria-hidden="true" />
            <span>Best Works</span>
            <span className="font-mono text-[11px] opacity-80 tabular-nums">
              ({bestWorksCount})
            </span>
          </button>

          {QUICK_FILTER_PILLS.map((pill) => {
            const isActive = activeFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(pill)}
                className={`inline-flex min-h-[44px] shrink-0 items-center rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                  isActive
                    ? 'border border-cyan-400/60 bg-white text-[#06070B] font-semibold shadow-[0_0_18px_rgba(6,182,212,0.28)]'
                    : 'border border-white/[0.09] bg-[#0D1019]/75 text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {pill}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
