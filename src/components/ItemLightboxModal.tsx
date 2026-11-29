import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  MoveHorizontal,
  Pause,
  Play,
  Plus,
  Volume2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  buildWhatsAppItemQuoteUrl,
  type StudioItem,
} from '../data/hyperFramesData';
import { MediaArtwork } from './MediaArtwork';

interface ItemLightboxModalProps {
  item: StudioItem | null;
  playlist: StudioItem[];
  onClose: () => void;
  onSelectItem: (item: StudioItem) => void;
  bundleCodes: string[];
  onToggleBundle: (code: string) => void;
  onCopyCode: (code: string) => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const ItemLightboxModal: React.FC<ItemLightboxModalProps> = ({
  item,
  playlist,
  onClose,
  onSelectItem,
  bundleCodes,
  onToggleBundle,
  onCopyCode,
}) => {
  const [isPlayingSynth, setIsPlayingSynth] = useState(false);
  const [sliderPos, setSliderPos] = useState(50);
  const sliderContainerRef = useRef<HTMLDivElement | null>(null);
  const isDraggingSliderRef = useRef(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const currentIndex = item
    ? playlist.findIndex((candidate) => candidate.code === item.code)
    : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < playlist.length - 1;

  const isBeforeAfterEligible =
    item?.subCategoryId === 'color-grading' || item?.subCategoryId === 'light-effects';

  const stopSynthAudio = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setIsPlayingSynth(false);
  };

  useEffect(() => {
    stopSynthAudio();
    setSliderPos(50);
    isDraggingSliderRef.current = false;
  }, [item?.code]);

  useEffect(() => {
    if (!item) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && hasPrev) {
        onSelectItem(playlist[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        onSelectItem(playlist[currentIndex + 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      stopSynthAudio();
    };
  }, [item, currentIndex, hasPrev, hasNext, playlist, onSelectItem]);

  const updateSliderFromPointer = (clientX: number) => {
    const el = sliderContainerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, pct)));
  };

  const handleToggleSynthPreview = () => {
    if (isPlayingSynth) {
      stopSynthAudio();
      return;
    }

    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextCtor();
      audioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';

      const now = ctx.currentTime;
      if (item?.code.includes('01')) {
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.9);
      } else {
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.45);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.95);
      }

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.28, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.0);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.05);

      setIsPlayingSynth(true);
      timerRef.current = window.setTimeout(() => {
        stopSynthAudio();
      }, 1050);
    } catch {
      setIsPlayingSynth(false);
    }
  };

  const isBundled = item ? bundleCodes.includes(item.code) : false;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="item-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xl"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-item-title"
        >
          <motion.div
            key={item.code}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0B0B10] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] p-4 sm:px-6">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => onCopyCode(item.code)}
                  title={`Copy ${item.code}`}
                  className="rounded-full border border-[#E5B84B]/35 bg-[#E5B84B]/12 px-3 py-1 font-mono text-xs font-semibold text-[#F3D47E] tabular-nums shrink-0 transition-colors hover:bg-[#E5B84B]/22 hover:text-white active:scale-[0.95]"
                >
                  {item.code}
                </button>
                <span className="truncate text-xs sm:text-sm font-medium text-slate-300">
                  {item.categoryName}
                </span>
                {playlist.length > 1 && currentIndex >= 0 && (
                  <span className="hidden sm:inline-block font-mono text-[11px] text-slate-500 tabular-nums shrink-0">
                    {currentIndex + 1} / {playlist.length}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {playlist.length > 1 && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={!hasPrev}
                      onClick={() => hasPrev && onSelectItem(playlist[currentIndex - 1])}
                      aria-label="Previous item"
                      className="inline-flex h-9 items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.12] hover:text-white disabled:opacity-30 disabled:pointer-events-none active:scale-[0.96]"
                    >
                      <ChevronLeft strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                      <span className="hidden sm:inline">Prev</span>
                    </button>
                    <button
                      type="button"
                      disabled={!hasNext}
                      onClick={() => hasNext && onSelectItem(playlist[currentIndex + 1])}
                      aria-label="Next item"
                      className="inline-flex h-9 items-center gap-1 rounded-full border border-white/10 bg-white/[0.06] px-3 text-xs font-medium text-slate-200 transition-colors hover:bg-white/[0.12] hover:text-white disabled:opacity-30 disabled:pointer-events-none active:scale-[0.96]"
                    >
                      <span className="hidden sm:inline">Next</span>
                      <ChevronRight strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-slate-300 transition-colors hover:bg-white/[0.14] hover:text-white active:scale-[0.96]"
                >
                  <X strokeWidth={1.5} className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Media Preview Stage (Nested rounded-xl frame) */}
            <div className="bg-[#070709] p-4 pb-0">
              <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#09090D]">
                {item.mediaKind === 'video' && item.previewMediaUrl ? (
                  <video
                    src={item.previewMediaUrl}
                    poster={item.thumbnailUrl}
                    controls
                    playsInline
                    preload="metadata"
                    className="aspect-video w-full max-h-[50dvh] object-contain bg-black"
                  />
                ) : item.mediaKind === 'audio' && item.previewMediaUrl ? (
                  <div className="flex flex-col items-center justify-center gap-4 px-6 py-10">
                    <MediaArtwork
                      theme={item.artworkTheme}
                      accent={item.accent}
                      title={item.title}
                      sampleText={item.sampleText}
                      className="h-36 w-full max-w-md rounded-xl border border-white/10"
                    />
                    <audio
                      src={item.previewMediaUrl}
                      controls
                      preload="none"
                      className="w-full max-w-md"
                    />
                  </div>
                ) : item.mediaKind === 'audio' ? (
                  <div className="relative flex flex-col items-center justify-center gap-4 px-6 py-10">
                    <MediaArtwork
                      theme="sfx"
                      accent={item.accent}
                      title={item.title}
                      sampleText={item.sampleText}
                      isPlayingAudio={isPlayingSynth}
                      className="h-40 w-full max-w-md rounded-xl border border-white/10"
                    />
                    <button
                      type="button"
                      onClick={handleToggleSynthPreview}
                      className="inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.06] px-5 py-2 text-sm font-semibold text-[#F3D47E] transition-colors hover:border-[#E5B84B]/45 hover:bg-white/[0.12] active:scale-[0.98]"
                    >
                      {isPlayingSynth ? (
                        <>
                          <Pause strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                          <span>Stop SFX Preview</span>
                        </>
                      ) : (
                        <>
                          <Play strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                          <span>Play Studio SFX Preview</span>
                        </>
                      )}
                      <Volume2 strokeWidth={1.5} className="h-4 w-4 opacity-75" aria-hidden="true" />
                    </button>
                  </div>
                ) : isBeforeAfterEligible ? (
                  /* Interactive Touch-Draggable Before / After Slider for #CLR & #LGT */
                  <div
                    ref={sliderContainerRef}
                    onPointerDown={(e) => {
                      isDraggingSliderRef.current = true;
                      e.currentTarget.setPointerCapture(e.pointerId);
                      updateSliderFromPointer(e.clientX);
                    }}
                    onPointerMove={(e) => {
                      if (isDraggingSliderRef.current || e.buttons === 1) {
                        updateSliderFromPointer(e.clientX);
                      }
                    }}
                    onPointerUp={(e) => {
                      isDraggingSliderRef.current = false;
                      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                        e.currentTarget.releasePointerCapture(e.pointerId);
                      }
                    }}
                    onPointerCancel={() => {
                      isDraggingSliderRef.current = false;
                    }}
                    className="relative aspect-[16/10] w-full max-h-[50dvh] overflow-hidden touch-none select-none cursor-ew-resize"
                  >
                    {/* Full Graded / VFX Layer (Right / Underneath) */}
                    <div className="absolute inset-0">
                      <MediaArtwork
                        imageUrl={item.previewMediaUrl || item.thumbnailUrl}
                        theme={item.artworkTheme}
                        accent={item.accent}
                        title={item.title}
                        sampleText={item.sampleText}
                        lutSwatches={item.lutSwatches}
                        className="h-full w-full"
                      />
                    </div>

                    {/* Clipped RAW Layer (Left) */}
                    <div
                      className="absolute inset-0 overflow-hidden"
                      style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                    >
                      <div className="h-full w-full filter grayscale-[80%] contrast-[0.78] brightness-[0.88] saturate-[0.35]">
                        <MediaArtwork
                          imageUrl={item.previewMediaUrl || item.thumbnailUrl}
                          theme={item.artworkTheme}
                          accent={item.accent}
                          title={`${item.title} raw`}
                          sampleText="RAW LOG FOOTAGE"
                          className="h-full w-full"
                        />
                      </div>
                    </div>

                    {/* Corner Labels */}
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-slate-300 backdrop-blur-md">
                      RAW
                    </span>
                    <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-[#E5B84B]/40 bg-black/75 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#F3D47E] backdrop-blur-md">
                      {item.subCategoryId === 'color-grading' ? 'GRADED' : 'VFX ON'}
                    </span>

                    {/* Vertical Comparison Divider & Handle */}
                    <div
                      className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-gradient-to-b from-[#F3D47E] via-white to-[#B88A28] shadow-[0_0_12px_rgba(229,184,75,0.75)]"
                      style={{ left: `${sliderPos}%` }}
                    >
                      <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E5B84B]/50 bg-[#070709]/90 text-[#F3D47E] shadow-lg backdrop-blur-md">
                        <MoveHorizontal strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full max-h-[50dvh] overflow-hidden">
                    <MediaArtwork
                      imageUrl={item.previewMediaUrl || item.thumbnailUrl}
                      theme={item.artworkTheme}
                      accent={item.accent}
                      title={item.title}
                      sampleText={item.sampleText}
                      lutSwatches={item.lutSwatches}
                      checkerboard={
                        item.sectionId === 'pngs-backdrops' ||
                        item.sectionId === 'text-png-packs'
                      }
                      className="h-full w-full"
                    />
                  </div>
                )}

                {/* Subtle Edge Prev/Next Tap Zones for Quick Browsing */}
                {playlist.length > 1 && (
                  <>
                    {hasPrev && (
                      <button
                        type="button"
                        onClick={() => onSelectItem(playlist[currentIndex - 1])}
                        aria-label="Previous item in category"
                        className="absolute left-2.5 top-1/2 z-20 hidden sm:flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#070709]/75 text-white backdrop-blur-md transition-colors hover:border-[#E5B84B]/50 hover:text-[#F3D47E] active:scale-[0.94]"
                      >
                        <ChevronLeft strokeWidth={1.5} className="h-4 w-4" />
                      </button>
                    )}
                    {hasNext && (
                      <button
                        type="button"
                        onClick={() => onSelectItem(playlist[currentIndex + 1])}
                        aria-label="Next item in category"
                        className="absolute right-2.5 top-1/2 z-20 hidden sm:flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#070709]/75 text-white backdrop-blur-md transition-colors hover:border-[#E5B84B]/50 hover:text-[#F3D47E] active:scale-[0.94]"
                      >
                        <ChevronRight strokeWidth={1.5} className="h-4 w-4" />
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Footer Details & Bundle + WhatsApp Quote CTA */}
            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="min-w-0">
                <h3
                  id="lightbox-item-title"
                  className="text-lg sm:text-xl font-bold tracking-tight text-[#F8FAFC] leading-snug"
                >
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                  {item.subtitle || 'Studio-grade custom asset ready for delivery.'}
                </p>
                <div className="mt-2 font-mono text-xs text-slate-300 tabular-nums">
                  {item.specs}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleBundle(item.code)}
                  className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors active:scale-[0.98] whitespace-nowrap ${
                    isBundled
                      ? 'border-[#E5B84B]/55 bg-[#E5B84B]/18 text-[#F3D47E]'
                      : 'border-white/10 bg-white/[0.06] text-white hover:bg-white/[0.12]'
                  }`}
                >
                  {isBundled ? (
                    <>
                      <Check strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                      <span>In Bundle</span>
                    </>
                  ) : (
                    <>
                      <Plus strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                      <span>Add to Bundle</span>
                    </>
                  )}
                </button>

                <a
                  href={buildWhatsAppItemQuoteUrl(item.categoryName, item.code)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 hover:border-[#E5B84B]/50 hover:bg-white/[0.14] active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageCircle strokeWidth={1.5} className="h-4 w-4 text-[#E5B84B] shrink-0" aria-hidden="true" />
                  <span>Get Quote on WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
