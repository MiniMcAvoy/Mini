import React from 'react';
import { ArrowLeft, Eye, Flame, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppItemQuoteUrl,
  type StudioItem,
} from '../data/hyperFramesData';
import { MediaArtwork } from './MediaArtwork';

interface BestWorksShowcaseProps {
  items: StudioItem[];
  onPreviewItem: (item: StudioItem) => void;
  onBackToAll: () => void;
}

export const BestWorksShowcase: React.FC<BestWorksShowcaseProps> = ({
  items,
  onPreviewItem,
  onBackToAll,
}) => {
  return (
    <section aria-label="Best Works Curated Showcase" className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-pink-500/35 bg-gradient-to-br from-indigo-500/20 via-violet-500/20 to-pink-500/20 text-amber-300">
            <Flame className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              Signature Best Works
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Hand-picked studio showpieces. Tap Preview to inspect on demand—zero background data drain.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onBackToAll}
          className="inline-flex min-h-[44px] items-center gap-2 self-start sm:self-auto rounded-xl border border-white/12 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>All 13 Folders</span>
        </button>
      </div>

      {items.length === 0 ? (
        <div className="aurora-card rounded-2xl p-8 text-center text-sm text-slate-400">
          No signature edits match your current search.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.code}
              className="aurora-card group flex flex-col overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => onPreviewItem(item)}
                className="relative aspect-[16/10] w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <MediaArtwork
                  imageUrl={item.thumbnailUrl}
                  theme={item.artworkTheme}
                  accent={item.accent}
                  title={item.title}
                  sampleText={item.sampleText}
                  className="h-full w-full"
                />
                <div className="absolute left-3 top-3 flex items-center gap-2">
                  <span className="rounded-lg border border-white/15 bg-[#06070B]/85 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md tabular-nums">
                    {item.code}
                  </span>
                </div>
                <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#06070B]/80 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-105">
                  <Eye className="h-4 w-4" aria-hidden="true" />
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <span>{item.categoryName}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono">{item.specs}</span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#F8FAFC] leading-snug">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="mt-1 text-xs text-slate-400 line-clamp-2">
                      {item.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => onPreviewItem(item)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/[0.12] whitespace-nowrap"
                  >
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview</span>
                  </button>
                  <a
                    href={buildWhatsAppItemQuoteUrl(item.categoryName, item.code)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-95 whitespace-nowrap"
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
    </section>
  );
};
