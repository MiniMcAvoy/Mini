import React, { useMemo, useRef } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import {
  buildWhatsAppItemQuoteUrl,
  SUB_CATEGORIES,
  type FilmstripSectionDefinition,
  type StudioItem,
  type SubCategoryId,
} from '../data/hyperFramesData';
import { MediaArtwork } from './MediaArtwork';

interface FilmstripSectionProps {
  section: FilmstripSectionDefinition;
  items: StudioItem[];
  activeSubCategory: SubCategoryId | 'all';
  onSubCategoryChange: (sub: SubCategoryId | 'all') => void;
  onViewAll: () => void;
  onPreviewItem: (item: StudioItem, sectionItems: StudioItem[]) => void;
  bundleCodes: string[];
  onToggleBundle: (code: string) => void;
  onCopyCode: (code: string) => void;
  playingSfxCode: string | null;
  onToggleSfx: (item: StudioItem) => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const FilmstripSection: React.FC<FilmstripSectionProps> = ({
  section,
  items,
  activeSubCategory,
  onSubCategoryChange,
  onViewAll,
  onPreviewItem,
  bundleCodes,
  onToggleBundle,
  onCopyCode,
  playingSfxCode,
  onToggleSfx,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const sectionSubCategories = useMemo(
    () => SUB_CATEGORIES.filter((sc) => sc.sectionId === section.id),
    [section.id]
  );

  const totalSectionCapacity = useMemo(
    () => sectionSubCategories.reduce((sum, sc) => sum + sc.capacity, 0),
    [sectionSubCategories]
  );

  const activeCapacity = useMemo(() => {
    if (activeSubCategory === 'all') return totalSectionCapacity;
    return (
      sectionSubCategories.find((sc) => sc.id === activeSubCategory)?.capacity ??
      items.length
    );
  }, [activeSubCategory, sectionSubCategories, totalSectionCapacity, items.length]);

  const scrollStrip = (direction: 'left' | 'right') => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(260, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  // Peeking next-card widths on mobile + refined sizing per section
  const cardWidthClass =
    section.variant === 'studio-cutout'
      ? 'w-[72vw] max-w-[256px] sm:w-[264px] lg:w-[280px]'
      : section.variant === 'text-pack'
        ? 'w-[72vw] max-w-[260px] sm:w-[272px] lg:w-[288px]'
        : section.variant === 'widescreen-vfx'
          ? 'w-[76vw] max-w-[288px] sm:w-[304px] lg:w-[324px]'
          : 'w-[74vw] max-w-[272px] sm:w-[284px] lg:w-[302px]';

  const mediaAspectClass =
    section.variant === 'studio-cutout'
      ? 'aspect-[4/3]'
      : section.variant === 'text-pack'
        ? 'aspect-[16/10]'
        : section.variant === 'widescreen-vfx'
          ? 'aspect-video'
          : 'aspect-[16/10]';

  const isCutoutSection =
    section.variant === 'studio-cutout' || section.variant === 'text-pack';

  return (
    <section id={section.id} aria-label={section.title} className="space-y-4">
      {/* Editorial Section Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2 className="text-base sm:text-xl font-extrabold tracking-tight text-[#F8FAFC]">
            {section.title}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8] line-clamp-1">
            {section.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <div className="hidden md:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollStrip('left')}
              aria-label={`Scroll ${section.title} left`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition-colors hover:border-white/25 hover:text-white active:scale-[0.96]"
            >
              <ChevronLeft strokeWidth={1.5} className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip('right')}
              aria-label={`Scroll ${section.title} right`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition-colors hover:border-white/25 hover:text-white active:scale-[0.96]"
            >
              <ChevronRight strokeWidth={1.5} className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.12] hover:text-white active:scale-[0.98] whitespace-nowrap"
          >
            <span>
              View All (<span className="font-mono tabular-nums">{activeCapacity}</span>)
            </span>
            <ArrowRight strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Sub-Pills Row with Smooth layoutId Indicator & Right-Edge Fade Mask */}
      <div
        role="tablist"
        aria-label={`${section.title} filters`}
        className="no-scrollbar pill-scroll-mask flex items-center gap-2 overflow-x-auto pr-8 pb-0.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeSubCategory === 'all'}
          onClick={() => onSubCategoryChange('all')}
          className={`relative inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3.5 py-1 text-xs transition-transform duration-150 active:scale-[0.98] whitespace-nowrap ${
            activeSubCategory === 'all'
              ? 'text-[#070709] font-semibold'
              : 'border border-white/10 bg-white/[0.04] text-slate-400 font-medium hover:text-slate-200'
          }`}
        >
          {activeSubCategory === 'all' && (
            <motion.span
              layoutId={`subpill-${section.id}`}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="absolute inset-0 rounded-full bg-[#E5B84B] shadow-[0_2px_12px_rgba(229,184,75,0.25)]"
            />
          )}
          <span className="relative z-10">All</span>
        </button>

        {sectionSubCategories.map((sub) => {
          const isSelected = activeSubCategory === sub.id;
          return (
            <button
              key={sub.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSubCategoryChange(sub.id)}
              className={`relative inline-flex min-h-[34px] shrink-0 items-center rounded-full px-3.5 py-1 text-xs transition-transform duration-150 active:scale-[0.98] whitespace-nowrap tabular-nums ${
                isSelected
                  ? 'text-[#070709] font-semibold'
                  : 'border border-white/10 bg-white/[0.04] text-slate-400 font-medium hover:text-slate-200'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId={`subpill-${section.id}`}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 rounded-full bg-[#E5B84B] shadow-[0_2px_12px_rgba(229,184,75,0.25)]"
                />
              )}
              <span className="relative z-10">{sub.label}</span>
            </button>
          );
        })}
      </div>

      {/* Horizontal Swipeable Snap-Scroll Filmstrip with Peeking Next Card */}
      {items.length === 0 ? (
        <div className="aurora-card rounded-2xl p-8 text-center text-xs sm:text-sm text-slate-400">
          No items match your filter in {section.title}.
        </div>
      ) : (
        <div
          ref={scrollerRef}
          className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
        >
          {items.map((item, idx) => {
            const isBundled = bundleCodes.includes(item.code);
            const isSfx = item.subCategoryId === 'sound-effects';
            const isPlayingThisSfx = isSfx && playingSfxCode === item.code;

            return (
              <motion.article
                key={`${item.code}-${activeSubCategory}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.3,
                  delay: Math.min(idx, 10) * 0.04,
                  ease: EDITORIAL_EASE,
                }}
                className={`aurora-card group relative flex shrink-0 snap-start flex-col overflow-hidden rounded-2xl p-2 transition-transform duration-150 active:scale-[0.98] ${cardWidthClass}`}
              >
                {/* Nested Inner Rounded-XL Media Stage (SFX taps toggle play/pause; others open Lightbox) */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() =>
                      isSfx ? onToggleSfx(item) : onPreviewItem(item, items)
                    }
                    aria-label={
                      isSfx
                        ? `${isPlayingThisSfx ? 'Pause' : 'Play'} ${item.title} waveform`
                        : `Preview ${item.title}`
                    }
                    className={`relative block w-full overflow-hidden rounded-xl border border-white/[0.06] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B84B]/70 ${mediaAspectClass}`}
                  >
                    <MediaArtwork
                      imageUrl={item.thumbnailUrl}
                      theme={item.artworkTheme}
                      accent={item.accent}
                      title={item.title}
                      sampleText={item.sampleText}
                      lutSwatches={item.lutSwatches}
                      checkerboard={isCutoutSection && !item.thumbnailUrl}
                      isPlayingAudio={isPlayingThisSfx}
                      compact
                      className="h-full w-full"
                    />
                  </button>

                  {/* Top-Left: One-Tap Copy Monospace Code Badge */}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onCopyCode(item.code);
                    }}
                    title={`Copy ${item.code}`}
                    aria-label={`Copy item code ${item.code}`}
                    className="absolute left-2 top-2 z-10 rounded-full border border-white/15 bg-[#070709]/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#F3D47E] backdrop-blur-md transition-colors hover:border-[#E5B84B]/60 hover:text-white active:scale-[0.95] tabular-nums"
                  >
                    {item.code}
                  </button>
                </div>

                {/* Card Body & Clean 2-Control Bottom Row (+ Toggle Left, Get Quote Pill Right) */}
                <div className="flex flex-1 flex-col justify-between gap-3 px-2 pb-2 pt-3">
                  <button
                    type="button"
                    onClick={() => onPreviewItem(item, items)}
                    className="text-left focus-visible:outline-none"
                  >
                    <div className="truncate text-[11px] font-medium text-[#94A3B8] tabular-nums">
                      {item.categoryName} · <span className="font-mono">{item.specs}</span>
                    </div>
                    <h3 className="mt-1 text-xs sm:text-sm font-bold tracking-tight text-[#F8FAFC] leading-snug line-clamp-2 group-hover:text-[#F3D47E] transition-colors">
                      {item.title}
                    </h3>
                  </button>

                  <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2.5">
                    {/* Bottom-Left: + Bundle Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleBundle(item.code)}
                      aria-label={
                        isBundled
                          ? `Remove ${item.code} from bundle`
                          : `Add ${item.code} to bundle`
                      }
                      aria-pressed={isBundled}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-150 active:scale-[0.92] ${
                        isBundled
                          ? 'border-[#E5B84B]/60 bg-[#E5B84B]/18 text-[#F3D47E]'
                          : 'border-white/10 bg-white/[0.06] text-slate-200 hover:border-white/25 hover:bg-white/[0.12] hover:text-white'
                      }`}
                    >
                      {isBundled ? (
                        <Check strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Plus strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                      )}
                    </button>

                    {/* Bottom-Right: Compact Fitted Get Quote Pill */}
                    <a
                      href={buildWhatsAppItemQuoteUrl(item.categoryName, item.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[11px] font-semibold text-slate-200 transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.12] hover:text-white whitespace-nowrap"
                    >
                      <span>Get Quote</span>
                      <ArrowRight strokeWidth={1.5} className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
};
