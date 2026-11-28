import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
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
}

export const ItemLightboxModal: React.FC<ItemLightboxModalProps> = ({
  item,
  playlist,
  onClose,
  onSelectItem,
}) => {
  const [isPlayingSynth, setIsPlayingSynth] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<number | null>(null);

  const currentIndex = item
    ? playlist.findIndex((candidate) => candidate.code === item.code)
    : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < playlist.length - 1;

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
  }, [item?.code]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onSelectItem(playlist[currentIndex - 1]);
      } else if (e.key === 'ArrowRight' && hasNext) {
        onSelectItem(playlist[currentIndex + 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      stopSynthAudio();
    };
  }, [item, currentIndex, hasPrev, hasNext, playlist, onClose, onSelectItem]);

  /**
   * Plays a brief clean studio SFX tone demonstration via Web Audio API
   * ONLY when the user explicitly clicks Preview Audio inside the Lightbox.
   */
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
        // Sub-bass impact sweep
        osc.frequency.setValueAtTime(110, now);
        osc.frequency.exponentialRampToValueAtTime(36, now + 0.9);
      } else {
        // Whoosh / riser tone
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

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="item-lightbox-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-lg"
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
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/[0.14] bg-[#0B0E17] shadow-2xl"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3.5 sm:px-6">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-300 tabular-nums shrink-0">
                  {item.code}
                </span>
                <span className="truncate text-xs sm:text-sm font-medium text-slate-300">
                  {item.categoryName}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {playlist.length > 1 && (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={!hasPrev}
                      onClick={() => hasPrev && onSelectItem(playlist[currentIndex - 1])}
                      aria-label="Previous item"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.1] disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={!hasNext}
                      onClick={() => hasNext && onSelectItem(playlist[currentIndex + 1])}
                      aria-label="Next item"
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:bg-white/[0.1] disabled:opacity-30 disabled:pointer-events-none"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close preview"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.05] text-slate-300 transition-colors hover:bg-white/[0.12] hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Media Preview Stage (On-demand only) */}
            <div className="relative bg-[#06070B]">
              {item.mediaKind === 'video' && item.previewMediaUrl ? (
                <video
                  src={item.previewMediaUrl}
                  poster={item.thumbnailUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video w-full max-h-[56dvh] object-contain bg-black"
                />
              ) : item.mediaKind === 'audio' && item.previewMediaUrl ? (
                <div className="flex flex-col items-center justify-center gap-5 px-6 py-12">
                  <MediaArtwork
                    theme={item.artworkTheme}
                    accent={item.accent}
                    title={item.title}
                    sampleText={item.sampleText}
                    className="h-36 w-full max-w-md rounded-2xl border border-white/10"
                  />
                  <audio
                    src={item.previewMediaUrl}
                    controls
                    preload="none"
                    className="w-full max-w-md"
                  />
                </div>
              ) : item.mediaKind === 'audio' ? (
                <div className="relative flex flex-col items-center justify-center gap-5 px-6 py-12">
                  <MediaArtwork
                    theme="sfx"
                    accent={item.accent}
                    title={item.title}
                    sampleText={item.sampleText}
                    className="h-40 w-full max-w-md rounded-2xl border border-white/10"
                  />
                  <button
                    type="button"
                    onClick={handleToggleSynthPreview}
                    className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
                  >
                    {isPlayingSynth ? (
                      <>
                        <Pause className="h-4 w-4" aria-hidden="true" />
                        <span>Stop SFX Preview</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4" aria-hidden="true" />
                        <span>Play Studio SFX Preview</span>
                      </>
                    )}
                    <Volume2 className="h-4 w-4 opacity-75" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <div className="relative aspect-[16/10] w-full max-h-[56dvh] overflow-hidden">
                  <MediaArtwork
                    imageUrl={item.previewMediaUrl || item.thumbnailUrl}
                    theme={item.artworkTheme}
                    accent={item.accent}
                    title={item.title}
                    sampleText={item.sampleText}
                    className="h-full w-full"
                  />
                </div>
              )}
            </div>

            {/* Footer Details & WhatsApp Quote CTA */}
            <div className="flex flex-col gap-4 border-t border-white/[0.08] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="min-w-0">
                <h3
                  id="lightbox-item-title"
                  className="text-lg sm:text-xl font-bold text-white leading-snug"
                >
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-400">
                  {item.subtitle || 'Studio-grade custom asset ready for delivery.'}
                </p>
                <div className="mt-2 font-mono text-xs text-slate-300">
                  {item.specs}
                </div>
              </div>

              <a
                href={buildWhatsAppItemQuoteUrl(item.categoryName, item.code)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(79,70,229,0.35)] transition-transform duration-150 hover:scale-[1.01] active:scale-[0.99] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get Quote on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
