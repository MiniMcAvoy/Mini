import React, { useState } from 'react';
import {
  AudioWaveform,
  Bike,
  Cake,
  Car,
  Clapperboard,
  Film,
  Heart,
  Layers,
  Palette,
  Smartphone,
  Sparkles,
  Type,
  Wand2,
} from 'lucide-react';
import type { ArtworkTheme } from '../data/hyperFramesData';

interface MediaArtworkProps {
  imageUrl?: string;
  theme: ArtworkTheme;
  accent?: 'indigo' | 'violet' | 'cyan' | 'rose' | 'amber';
  title: string;
  sampleText?: string;
  className?: string;
  compact?: boolean;
}

const ACCENT_GLOWS: Record<NonNullable<MediaArtworkProps['accent']>, string> = {
  indigo: 'from-indigo-600/35 via-violet-700/18 to-[#06070B]',
  violet: 'from-violet-600/35 via-fuchsia-600/18 to-[#06070B]',
  cyan: 'from-cyan-500/32 via-indigo-600/18 to-[#06070B]',
  rose: 'from-pink-500/32 via-violet-600/18 to-[#06070B]',
  amber: 'from-amber-500/28 via-rose-500/14 to-[#06070B]',
};

const ACCENT_STROKE: Record<NonNullable<MediaArtworkProps['accent']>, string> = {
  indigo: '#818CF8',
  violet: '#A78BFA',
  cyan: '#22D3EE',
  rose: '#F472B6',
  amber: '#FBBF24',
};

export const CategoryIcon: React.FC<{ theme: ArtworkTheme; className?: string }> = ({
  theme,
  className = 'w-4 h-4',
}) => {
  switch (theme) {
    case 'wedding':
      return <Film className={className} />;
    case 'car':
      return <Car className={className} />;
    case 'bike':
      return <Bike className={className} />;
    case 'birthday-bg':
      return <Cake className={className} />;
    case 'apps':
      return <Smartphone className={className} />;
    case 'hbd-text':
      return <Sparkles className={className} />;
    case 'vfx':
      return <Wand2 className={className} />;
    case 'mass-text':
      return <Type className={className} />;
    case 'slowmo':
      return <Clapperboard className={className} />;
    case 'love-text':
      return <Heart className={className} />;
    case 'sfx':
      return <AudioWaveform className={className} />;
    case 'color':
      return <Palette className={className} />;
    case 'overlay':
      return <Layers className={className} />;
    default:
      return <Film className={className} />;
  }
};

export const MediaArtwork: React.FC<MediaArtworkProps> = ({
  imageUrl,
  theme,
  accent = 'indigo',
  title,
  sampleText,
  className = '',
  compact = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(imageUrl) && !imgError;
  const strokeColor = ACCENT_STROKE[accent];

  return (
    <div
      className={`relative overflow-hidden bg-[#080A12] select-none ${className}`}
    >
      {showImage ? (
        <>
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070B]/90 via-[#06070B]/20 to-transparent" />
        </>
      ) : (
        <div className="relative h-full w-full overflow-hidden">
          {/* Rich Multi-layered Studio Backdrop */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${ACCENT_GLOWS[accent]}`}
          />
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            }}
          />

          {/* 1. Sound Effects (SFX) — Mastering DAW Spectral Visualizer */}
          {theme === 'sfx' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-5">
              <div className="w-full max-w-[260px] rounded-xl border border-white/10 bg-[#06070B]/70 p-3 backdrop-blur-md">
                <div className="flex items-center justify-between font-mono text-[9px] text-slate-400 mb-2">
                  <span>CH 1–2 · MASTER</span>
                  <span className="text-cyan-300">48kHz / 24-BIT</span>
                </div>
                <div className="flex items-end justify-center gap-1 h-12">
                  {[24, 48, 34, 72, 96, 58, 86, 42, 68, 94, 52, 76, 40, 64, 88, 46, 30, 56, 74, 38].map(
                    (heightPct, idx) => (
                      <span
                        key={idx}
                        className="w-1.5 rounded-full transition-transform duration-300 group-hover:scale-y-110"
                        style={{
                          height: `${heightPct}%`,
                          background:
                            idx % 3 === 0
                              ? '#06B6D4'
                              : idx % 2 === 0
                                ? '#7C3AED'
                                : '#EC4899',
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* 2. Mass Text Edits — Bold Kinetic Typography Slam */}
          {theme === 'mass-text' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <span
                className="font-mono text-[10px] tracking-[0.26em] text-indigo-300/80 uppercase"
                aria-hidden="true"
              >
                KINETIC SLAM · 60FPS
              </span>
              <span
                className={`mt-1 font-extrabold tracking-tight leading-none text-white drop-shadow-[0_6px_22px_rgba(79,70,229,0.55)] ${
                  compact ? 'text-lg' : 'text-xl sm:text-2xl'
                }`}
              >
                {sampleText || 'NO MERCY. ALL FOCUS.'}
              </span>
              <div className="mt-2.5 flex items-center gap-1.5">
                <span className="h-0.5 w-8 rounded-full bg-indigo-400/80" />
                <span className="h-1 w-1 rounded-full bg-cyan-300" />
                <span className="h-0.5 w-8 rounded-full bg-cyan-400/80" />
              </div>
            </div>
          )}

          {/* 3. Happy Birthday Text Edits — Metallic Gold & Prism Title Stage */}
          {theme === 'hbd-text' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <div className="rounded-xl border border-amber-300/20 bg-[#06070B]/55 px-4 py-2.5 backdrop-blur-sm">
                <span className="block font-mono text-[9px] tracking-[0.25em] text-amber-300/85 uppercase">
                  3D CHROME TITLE
                </span>
                <span
                  className={`mt-0.5 block font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-white to-pink-200 bg-clip-text text-transparent ${
                    compact ? 'text-base' : 'text-lg sm:text-xl'
                  }`}
                >
                  {sampleText || 'HAPPY BIRTHDAY'}
                </span>
              </div>
            </div>
          )}

          {/* 4. Sad / Love Text Edits — Midnight Poetic Lyric Frame */}
          {theme === 'love-text' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center">
              <div className="w-full max-w-[240px] space-y-2">
                <div className="flex items-center justify-center gap-2 text-[10px] font-mono text-pink-300/80">
                  <Heart className="h-3 w-3 fill-pink-400/40 text-pink-400" />
                  <span>LYRIC MOTION</span>
                </div>
                <p
                  className={`italic font-semibold tracking-wide text-rose-50/95 leading-snug ${
                    compact ? 'text-sm' : 'text-base sm:text-lg'
                  }`}
                >
                  “{sampleText || 'Some memories never fade'}”
                </p>
                <div className="mx-auto h-1 w-28 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-pink-500 to-violet-400" />
                </div>
              </div>
            </div>
          )}

          {/* 5. Slow-Mo Reel Edits — Optical Flow Velocity Curve NLE */}
          {theme === 'slowmo' && (
            <div className="absolute inset-0 flex items-center justify-center px-5">
              <div className="w-full max-w-[260px] rounded-xl border border-white/10 bg-[#06070B]/70 p-3 backdrop-blur-md">
                <div className="flex items-center justify-between font-mono text-[9px] text-slate-400 mb-1">
                  <span>SPEED RAMP</span>
                  <span className="text-cyan-300">120FPS → 0.25x</span>
                </div>
                <svg
                  viewBox="0 0 240 68"
                  className="w-full h-12"
                  fill="none"
                  aria-hidden="true"
                >
                  <line x1="0" y1="54" x2="240" y2="54" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
                  <path
                    d="M8 54 C 50 54, 68 12, 118 38 C 165 62, 188 14, 232 14"
                    stroke={strokeColor}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="68" cy="28" r="3.5" fill="#F8FAFC" />
                  <circle cx="118" cy="38" r="4" fill="#06B6D4" />
                  <circle cx="188" cy="20" r="3.5" fill="#EC4899" />
                </svg>
              </div>
            </div>
          )}

          {/* 6. Overlays — Cinema Viewfinder & 2.39:1 Film Gate */}
          {theme === 'overlay' && (
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="relative h-full w-full max-w-[250px] max-h-[120px] rounded-lg border border-white/20 bg-[#06070B]/50 flex flex-col items-center justify-center">
                <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-cyan-400/90" />
                <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-cyan-400/90" />
                <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-cyan-400/90" />
                <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-cyan-400/90" />
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-rose-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                  <span>REC 24FPS</span>
                </div>
                <span className="mt-1 font-mono text-[11px] font-semibold tracking-wider text-slate-200">
                  {sampleText || '35MM FILM + 2.39:1'}
                </span>
              </div>
            </div>
          )}

          {/* 7. Birthday Backgrounds — Studio Volumetric Bokeh Stage */}
          {theme === 'birthday-bg' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-28 w-56 flex items-center justify-center">
                <div className="absolute left-4 top-2 h-16 w-16 rounded-full bg-pink-500/35 blur-md" />
                <div className="absolute right-6 top-1 h-20 w-20 rounded-full bg-amber-400/30 blur-md" />
                <div className="absolute left-20 bottom-1 h-14 w-14 rounded-full bg-cyan-400/30 blur-md" />
                <div className="relative z-10 rounded-xl border border-white/15 bg-[#06070B]/65 px-4 py-2 text-center backdrop-blur-md">
                  <span className="block font-mono text-[9px] tracking-[0.22em] text-pink-300">
                    4K STUDIO BACKDROP
                  </span>
                  <span className="text-xs font-bold text-white">
                    {sampleText || 'BOKEH & SPOTLIGHT STAGE'}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* 8. Trending Editing Apps & Tools — Mobile Timeline & Asset Deck */}
          {theme === 'apps' && (
            <div className="absolute inset-0 flex items-center justify-center px-5">
              <div className="w-full max-w-[250px] space-y-2 rounded-xl border border-white/12 bg-[#06070B]/70 p-3 backdrop-blur-md">
                <div className="grid grid-cols-3 gap-2">
                  <div className="h-9 rounded-lg border border-cyan-400/25 bg-cyan-500/10 flex items-center justify-center font-mono text-[10px] font-semibold text-cyan-300">
                    XML
                  </div>
                  <div className="h-9 rounded-lg border border-indigo-400/25 bg-indigo-500/10 flex items-center justify-center font-mono text-[10px] font-semibold text-indigo-300">
                    .CUBE
                  </div>
                  <div className="h-9 rounded-lg border border-pink-400/25 bg-pink-500/10 flex items-center justify-center font-mono text-[10px] font-semibold text-pink-300">
                    FONTS
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 flex-1 rounded-sm bg-indigo-500/45" />
                  <span className="h-2 w-12 rounded-sm bg-cyan-400/55" />
                  <span className="h-2 w-8 rounded-sm bg-pink-500/45" />
                </div>
              </div>
            </div>
          )}

          {/* Fallback icon if an unlisted theme appears */}
          {!['sfx', 'mass-text', 'hbd-text', 'love-text', 'slowmo', 'overlay', 'birthday-bg', 'apps'].includes(
            theme
          ) && (
            <div className="absolute inset-0 flex items-center justify-center">
              <CategoryIcon
                theme={theme}
                className="w-10 h-10 text-white/30 transition-transform duration-300 group-hover:scale-110"
              />
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06070B]/90 via-transparent to-transparent" />
        </div>
      )}
    </div>
  );
};
