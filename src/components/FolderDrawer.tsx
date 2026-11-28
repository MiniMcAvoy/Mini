import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Eye, MessageCircle, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  buildWhatsAppItemQuoteUrl,
  type StudioCategory,
  type StudioItem,
} from '../data/hyperFramesData';
import { CategoryIcon, MediaArtwork } from './MediaArtwork';

interface FolderDrawerProps {
  category: StudioCategory | null;
  onClose: () => void;
  onPreviewItem: (item: StudioItem, folderItems: StudioItem[]) => void;
}

const ITEMS_PER_BATCH = 24;

export const FolderDrawer: React.FC<FolderDrawerProps> = ({
  category,
  onClose,
  onPreviewItem,
}) => {
  const [folderSearch, setFolderSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_BATCH);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setFolderSearch('');
    setVisibleCount(ITEMS_PER_BATCH);
  }, [category?.id]);

  useEffect(() => {
    if (!category) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [category, onClose]);

  const filteredItems = useMemo(() => {
    if (!category) return [];
    const q = folderSearch.trim().toLowerCase();
    if (!q) return category.items;
    return category.items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.specs.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q))
    );
  }, [category, folderSearch]);

  const visibleItems = useMemo(
    () => filteredItems.slice(0, visibleCount),
    [filteredItems, visibleCount]
  );

  const hasMore = visibleCount < filteredItems.length;

  useEffect(() => {
    if (!category || !hasMore) return;
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((prev) =>
            Math.min(prev + ITEMS_PER_BATCH, filteredItems.length)
          );
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [category, hasMore, filteredItems.length]);

  return (
    <AnimatePresence>
      {category && (
        <motion.div
          key="folder-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-md sm:p-4 lg:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="folder-drawer-title"
        >
          <motion.div
            key={category.id}
            initial={{ y: 28, opacity: 0.9, scale: 0.99 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 24, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[92dvh] sm:h-[88dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl border border-white/[0.12] bg-[#080A11]/95 shadow-2xl"
          >
            {/* Mobile Drag Handle */}
            <div className="flex justify-center pt-2.5 sm:hidden">
              <span className="h-1 w-10 rounded-full bg-white/20" aria-hidden="true" />
            </div>

            {/* Sticky Drawer Header */}
            <div className="flex flex-col gap-3 border-b border-white/[0.08] px-4 py-4 sm:px-6 sm:py-5 bg-[#0A0D16]/90 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-cyan-300">
                    <CategoryIcon theme={category.artworkTheme} className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-medium text-cyan-300 tabular-nums">
                        {category.codePrefix}
                      </span>
                      <span className="text-slate-600" aria-hidden="true">·</span>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {category.items.length} / {category.capacity} Items
                      </span>
                    </div>
                    <h2
                      id="folder-drawer-title"
                      className="mt-0.5 truncate text-lg sm:text-2xl font-bold tracking-tight text-white"
                    >
                      {category.name}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close folder"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/[0.12] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Folder-level quick search for large 50–200 item batches */}
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs sm:text-sm text-slate-400 line-clamp-1">
                  {category.description}
                </p>
                <div className="relative w-full sm:w-64 shrink-0">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={folderSearch}
                    onChange={(e) => {
                      setFolderSearch(e.target.value);
                      setVisibleCount(ITEMS_PER_BATCH);
                    }}
                    placeholder={`Filter ${category.codePrefix} items...`}
                    aria-label={`Filter items in ${category.name}`}
                    className="h-10 w-full rounded-xl border border-white/[0.1] bg-[#06070B]/80 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Scrollable Folder Grid */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              {visibleItems.length === 0 ? (
                <div className="py-16 text-center text-sm text-slate-400">
                  No items match <span className="font-mono text-white">"{folderSearch}"</span> in {category.name}.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleItems.map((item) => (
                    <article
                      key={item.code}
                      className="aurora-card group flex flex-col overflow-hidden rounded-2xl"
                    >
                      <button
                        type="button"
                        onClick={() => onPreviewItem(item, filteredItems)}
                        className="relative aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                      >
                        <MediaArtwork
                          imageUrl={item.thumbnailUrl}
                          theme={item.artworkTheme}
                          accent={item.accent}
                          title={item.title}
                          sampleText={item.sampleText}
                          compact
                          className="h-full w-full"
                        />
                        <span className="absolute left-3 top-3 rounded-lg border border-white/15 bg-[#06070B]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md tabular-nums">
                          {item.code}
                        </span>
                      </button>

                      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                        <div>
                          <div className="font-mono text-[11px] text-slate-400">
                            {item.specs}
                          </div>
                          <h3 className="mt-1 text-sm sm:text-base font-bold text-[#F8FAFC] leading-snug">
                            {item.title}
                          </h3>
                          {item.subtitle && (
                            <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                              {item.subtitle}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onPreviewItem(item, filteredItems)}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.12] whitespace-nowrap"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Preview</span>
                          </button>

                          <a
                            href={buildWhatsAppItemQuoteUrl(category.name, item.code)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 whitespace-nowrap"
                          >
                            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Get Quote on WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {/* Lazy-Load Sentinel & Fallback Button for up to 200 items */}
              {hasMore && (
                <div ref={sentinelRef} className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      setVisibleCount((prev) =>
                        Math.min(prev + ITEMS_PER_BATCH, filteredItems.length)
                      )
                    }
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/[0.1]"
                  >
                    Load More ({filteredItems.length - visibleCount} remaining)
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
