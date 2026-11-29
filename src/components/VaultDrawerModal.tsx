import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Plus, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  buildWhatsAppItemQuoteUrl,
  SUB_CATEGORIES,
  type FilmstripSectionDefinition,
  type StudioItem,
  type SubCategoryId,
} from '../data/hyperFramesData';
import { MediaArtwork } from './MediaArtwork';

interface VaultDrawerModalProps {
  section: FilmstripSectionDefinition | null;
  allSectionItems: StudioItem[];
  initialSubCategory: SubCategoryId | 'all';
  onClose: () => void;
  onPreviewItem: (item: StudioItem, playlist: StudioItem[]) => void;
  bundleCodes: string[];
  onToggleBundle: (code: string) => void;
  onCopyCode: (code: string) => void;
  playingSfxCode: string | null;
  onToggleSfx: (item: StudioItem) => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const PAGE_SIZE = 10;

export const VaultDrawerModal: React.FC<VaultDrawerModalProps> = ({
  section,
  allSectionItems,
  initialSubCategory,
  onClose,
  onPreviewItem,
  bundleCodes,
  onToggleBundle,
  onCopyCode,
  playingSfxCode,
  onToggleSfx,
}) => {
  const [selectedSub, setSelectedSub] = useState<SubCategoryId | 'all'>(initialSubCategory);
  const [drawerQuery, setDrawerQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  useEffect(() => {
    setSelectedSub(initialSubCategory);
    setDrawerQuery('');
    setVisibleLimit(PAGE_SIZE);
  }, [section?.id, initialSubCategory]);

  useEffect(() => {
    if (!section) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [section]);

  const sectionSubs = useMemo(
    () => (section ? SUB_CATEGORIES.filter((sc) => sc.sectionId === section.id) : []),
    [section]
  );

  const filteredItems = useMemo(() => {
    const q = drawerQuery.trim().toLowerCase();
    return allSectionItems.filter((item) => {
      if (selectedSub !== 'all' && item.subCategoryId !== selectedSub) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.categoryName.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q)
      );
    });
  }, [allSectionItems, selectedSub, drawerQuery]);

  const paginatedItems = useMemo(
    () => filteredItems.slice(0, visibleLimit),
    [filteredItems, visibleLimit]
  );

  const hasMore = visibleLimit < filteredItems.length;
  const isCutoutSection =
    section?.variant === 'studio-cutout' || section?.variant === 'text-pack';

  return (
    <AnimatePresence>
      {section && (
        <motion.div
          key="vault-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="vault-drawer-title"
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-xl sm:p-4"
        >
          <motion.div
            key={section.id}
            initial={{ y: 24, opacity: 0.9, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[90dvh] sm:h-[86dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-white/[0.1] bg-[#09090D]/95 shadow-2xl"
          >
            {/* Header */}
            <div className="space-y-4 border-b border-white/[0.08] bg-[#0B0B10]/90 p-4 sm:p-6 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2
                    id="vault-drawer-title"
                    className="text-lg sm:text-2xl font-extrabold tracking-tight text-white"
                  >
                    {section.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                    {section.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close vault"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition-colors hover:bg-white/[0.12] hover:text-white active:scale-[0.96]"
                >
                  <X strokeWidth={1.5} className="h-5 w-5" />
                </button>
              </div>

              {/* Sub-pills & Internal Search */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="no-scrollbar pill-scroll-mask flex items-center gap-2 overflow-x-auto pr-8 pb-0.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSub('all');
                      setVisibleLimit(PAGE_SIZE);
                    }}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs transition-all active:scale-[0.98] whitespace-nowrap ${
                      selectedSub === 'all'
                        ? 'bg-[#E5B84B] text-[#070709] font-semibold'
                        : 'border border-white/10 bg-white/[0.04] text-slate-400 font-medium hover:text-white'
                    }`}
                  >
                    All
                  </button>
                  {sectionSubs.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        setSelectedSub(sub.id);
                        setVisibleLimit(PAGE_SIZE);
                      }}
                      className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs transition-all active:scale-[0.98] whitespace-nowrap tabular-nums ${
                        selectedSub === sub.id
                          ? 'bg-[#E5B84B] text-[#070709] font-semibold'
                          : 'border border-white/10 bg-white/[0.04] text-slate-400 font-medium hover:text-white'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                <div className="relative w-full sm:w-60 shrink-0">
                  <Search
                    strokeWidth={1.5}
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={drawerQuery}
                    onChange={(e) => {
                      setDrawerQuery(e.target.value);
                      setVisibleLimit(PAGE_SIZE);
                    }}
                    placeholder="Filter vault..."
                    className="h-9 w-full rounded-full border border-white/10 bg-[#070709]/85 pl-8 pr-4 text-xs text-white placeholder:text-slate-500 focus:border-[#E5B84B]/60 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Paginated Vault Grid */}
            <div
              className={`flex-1 overflow-y-auto p-4 sm:p-6 ${
                bundleCodes.length > 0 ? 'pb-24' : 'pb-8'
              }`}
            >
              {paginatedItems.length === 0 ? (
                <div className="py-16 text-center text-sm text-slate-400">
                  No items match your filter in {section.title}.
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
                  {paginatedItems.map((item, idx) => {
                    const isBundled = bundleCodes.includes(item.code);
                    const isSfx = item.subCategoryId === 'sound-effects';
                    const isPlayingThisSfx = isSfx && playingSfxCode === item.code;

                    return (
                      <motion.article
                        key={item.code}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.25,
                          delay: Math.min(idx, 10) * 0.04,
                          ease: EDITORIAL_EASE,
                        }}
                        className="aurora-card group relative flex flex-col overflow-hidden rounded-2xl p-2 transition-transform duration-150 active:scale-[0.98]"
                      >
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() =>
                              isSfx ? onToggleSfx(item) : onPreviewItem(item, filteredItems)
                            }
                            aria-label={
                              isSfx
                                ? `${isPlayingThisSfx ? 'Pause' : 'Play'} ${item.title} waveform`
                                : `Preview ${item.title}`
                            }
                            className={`relative block w-full overflow-hidden rounded-xl border border-white/[0.06] text-left ${
                              section.variant === 'studio-cutout'
                                ? 'aspect-[4/3]'
                                : section.variant === 'widescreen-vfx'
                                  ? 'aspect-video'
                                  : 'aspect-[16/10]'
                            }`}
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

                          {/* Top-Left: Copy Code Badge */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onCopyCode(item.code);
                            }}
                            title={`Copy ${item.code}`}
                            aria-label={`Copy item code ${item.code}`}
                            className="absolute left-2 top-2 z-10 rounded-full border border-white/15 bg-[#070709]/85 px-2 py-0.5 font-mono text-[10px] font-medium text-[#F3D47E] backdrop-blur-md hover:border-[#E5B84B]/60 hover:text-white active:scale-[0.95] tabular-nums"
                          >
                            {item.code}
                          </button>
                        </div>

                        <div className="flex flex-1 flex-col justify-between gap-2.5 px-1.5 pb-1.5 pt-2.5">
                          <button
                            type="button"
                            onClick={() => onPreviewItem(item, filteredItems)}
                            className="text-left focus-visible:outline-none"
                          >
                            <div className="truncate text-[10px] text-[#94A3B8] tabular-nums">
                              {item.categoryName} · <span className="font-mono">{item.specs}</span>
                            </div>
                            <h3 className="mt-1 text-xs sm:text-sm font-bold tracking-tight text-[#F8FAFC] leading-snug line-clamp-2 group-hover:text-[#F3D47E] transition-colors">
                              {item.title}
                            </h3>
                          </button>

                          <div className="flex items-center justify-between gap-1.5 border-t border-white/[0.06] pt-2">
                            <button
                              type="button"
                              onClick={() => onToggleBundle(item.code)}
                              aria-label={isBundled ? `Remove ${item.code} from bundle` : `Add ${item.code} to bundle`}
                              aria-pressed={isBundled}
                              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors active:scale-[0.92] ${
                                isBundled
                                  ? 'border-[#E5B84B]/60 bg-[#E5B84B]/18 text-[#F3D47E]'
                                  : 'border-white/10 bg-white/[0.06] text-slate-200 hover:bg-white/[0.12] hover:text-white'
                              }`}
                            >
                              {isBundled ? (
                                <Check strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
                              ) : (
                                <Plus strokeWidth={1.5} className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                            </button>

                            <a
                              href={buildWhatsAppItemQuoteUrl(item.categoryName, item.code)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[30px] shrink-0 items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10.5px] sm:text-[11px] font-semibold text-slate-200 hover:border-white/25 hover:bg-white/[0.12] hover:text-white whitespace-nowrap"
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

              {hasMore && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/[0.12] active:scale-[0.98]"
                  >
                    <span>Load More Assets</span>
                    <span className="font-mono text-xs text-[#E5B84B] tabular-nums">
                      ({filteredItems.length - paginatedItems.length} more)
                    </span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
