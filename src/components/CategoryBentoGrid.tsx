import React from 'react';
import { ArrowRight, Eye, FolderOpen, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppItemQuoteUrl,
  type StudioCategory,
  type StudioItem,
} from '../data/hyperFramesData';
import { CategoryIcon, MediaArtwork } from './MediaArtwork';

interface CategoryBentoGridProps {
  categories: StudioCategory[];
  matchedItems: StudioItem[];
  searchQuery: string;
  onOpenCategory: (category: StudioCategory) => void;
  onPreviewItem: (item: StudioItem) => void;
  onClearSearch: () => void;
}

export const CategoryBentoGrid: React.FC<CategoryBentoGridProps> = ({
  categories,
  matchedItems,
  searchQuery,
  onOpenCategory,
  onPreviewItem,
  onClearSearch,
}) => {
  const isSearching = searchQuery.trim().length > 0;
  const hasAnyResults = categories.length > 0 || matchedItems.length > 0;

  if (!hasAnyResults) {
    return (
      <div className="aurora-card rounded-3xl p-10 text-center">
        <FolderOpen className="mx-auto h-10 w-10 text-slate-500" aria-hidden="true" />
        <h2 className="mt-4 text-lg font-bold text-white">No matching vaults or items</h2>
        <p className="mt-1.5 text-sm text-slate-400">
          Try searching by vault name, item title, or code prefix like{' '}
          <span className="font-mono text-cyan-300">#CAR</span> or{' '}
          <span className="font-mono text-cyan-300">#SFX</span>.
        </p>
        <button
          type="button"
          onClick={onClearSearch}
          className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/[0.12]"
        >
          Reset Search &amp; Filters
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Uniform 3-to-4 Column Visual Showcase Grid */}
      {categories.length > 0 && (
        <section aria-label="Studio Asset Vaults" className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC]">
                Editing Vaults &amp; Asset Libraries
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Select any vault to browse items, inspect previews, and request quotes via WhatsApp.
              </p>
            </div>
            <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
              {categories.length} {categories.length === 1 ? 'Vault' : 'Vaults'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => onOpenCategory(category)}
                className="aurora-card group flex flex-col overflow-hidden rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {/* 16:9 Visual Preview Thumbnail */}
                <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.07]">
                  <MediaArtwork
                    imageUrl={category.coverImage}
                    theme={category.artworkTheme}
                    accent={category.accent}
                    title={category.name}
                    sampleText={
                      category.items[0]?.sampleText ?? category.shortLabel.toUpperCase()
                    }
                    className="h-full w-full"
                  />

                  {/* Top-left subtle category icon & code prefix */}
                  <div className="absolute left-3 top-3 flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/15 bg-[#06070B]/80 text-slate-200 backdrop-blur-md">
                      <CategoryIcon theme={category.artworkTheme} className="h-3.5 w-3.5" />
                    </span>
                    <span className="rounded-lg border border-white/15 bg-[#06070B]/80 px-2 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md tabular-nums">
                      {category.codePrefix}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2.5">
                      <h3 className="text-base font-bold tracking-tight text-[#F8FAFC] leading-snug group-hover:text-cyan-200 transition-colors">
                        {category.name}
                      </h3>
                      <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300 tabular-nums">
                        {category.capacity} Items
                      </span>
                    </div>

                    <p className="mt-2 text-xs sm:text-[13px] text-[#94A3B8] leading-relaxed line-clamp-2">
                      {category.description}
                    </p>
                  </div>

                  {/* Explore Vault Link */}
                  <div className="flex items-center justify-between border-t border-white/[0.07] pt-3 text-xs font-semibold text-cyan-300">
                    <span>Explore Vault</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Live Search Direct Item Matches */}
      {isSearching && matchedItems.length > 0 && (
        <section aria-label="Matching Items" className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-sm font-semibold tracking-wider text-slate-300 uppercase">
              Matching Items
            </h2>
            <span className="font-mono text-xs text-cyan-300 tabular-nums">
              {matchedItems.length} {matchedItems.length === 1 ? 'Match' : 'Matches'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {matchedItems.slice(0, 12).map((item) => (
              <div
                key={item.code}
                className="aurora-card group flex flex-col overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => onPreviewItem(item)}
                  className="relative aspect-video w-full overflow-hidden border-b border-white/[0.07] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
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
                    <div className="text-[11px] font-medium text-slate-400">
                      {item.categoryName} · <span className="font-mono">{item.specs}</span>
                    </div>
                    <h3 className="mt-1 text-sm font-bold text-[#F8FAFC] leading-snug">
                      {item.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onPreviewItem(item)}
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.12]"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                    <a
                      href={buildWhatsAppItemQuoteUrl(item.categoryName, item.code)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-500 px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Get Quote</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
