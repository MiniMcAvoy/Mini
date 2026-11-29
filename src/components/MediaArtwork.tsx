import React, { useEffect, useState } from 'react';
import {
  AudioWaveform,
  Bike,
  Cake,
  Car,
  Film,
  Laugh,
  Layers,
  Palette,
  Pause,
  Play,
  Sparkles,
  Type,
  Wand2,
  Zap,
} from 'lucide-react';
import type { ArtworkTheme } from '../data/hyperFramesData';

interface MediaArtworkProps {
  imageUrl?: string;
  theme: ArtworkTheme;
  accent?: 'indigo' | 'violet' | 'cyan' | 'rose' | 'amber';
  title: string;
  sampleText?: string;
  lutSwatches?: string[];
  className?: string;
  compact?: boolean;
  checkerboard?: boolean;
  isPlayingAudio?: boolean;
}

const ACCENT_BACKDROP: Record<NonNullable<MediaArtworkProps['accent']>, string> = {
  amber: 'from-[#E5B84B]/26 via-[#8C681A]/16 to-[#070709]',
  indigo: 'from-indigo-500/25 via-slate-900/30 to-[#070709]',
  violet: 'from-violet-500/24 via-[#2A1D12]/25 to-[#070709]',
  cyan: 'from-[#E5B84B]/22 via-slate-800/25 to-[#070709]',
  rose: 'from-rose-500/24 via-[#241614]/25 to-[#070709]',
};

export const CategoryIcon: React.FC<{ theme: ArtworkTheme; className?: string }> = ({
  theme,
  className = 'w-4 h-4',
}) => {
  switch (theme) {
    case 'car':
      return <Car strokeWidth={1.5} className={className} />;
    case 'bike':
      return <Bike strokeWidth={1.5} className={className} />;
    case 'birthday-bg':
      return <Cake strokeWidth={1.5} className={className} />;
    case 'overlay':
      return <Layers strokeWidth={1.5} className={className} />;
    case 'hbd-text':
      return <Sparkles strokeWidth={1.5} className={className} />;
    case 'boss-text':
    case 'brother-text':
    case 'leader-text':
      return <Type strokeWidth={1.5} className={className} />;
    case 'transition':
      return <Zap strokeWidth={1.5} className={className} />;
    case 'vfx':
      return <Wand2 strokeWidth={1.5} className={className} />;
    case 'comedy':
      return <Laugh strokeWidth={1.5} className={className} />;
    case 'sfx':
      return <AudioWaveform strokeWidth={1.5} className={className} />;
    case 'color':
      return <Palette strokeWidth={1.5} className={className} />;
    default:
      return <Film strokeWidth={1.5} className={className} />;
  }
};

export const MediaArtwork: React.FC<MediaArtworkProps> = ({
  imageUrl,
  theme,
  accent = 'amber',
  title,
  sampleText,
  lutSwatches,
  className = '',
  compact = false,
  checkerboard = false,
  isPlayingAudio = false,
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  const showImage = Boolean(imageUrl) && !imgError;

  return (
    <div
      className={`relative overflow-hidden select-none ${
        checkerboard ? 'bg-cutout-checker' : 'bg-[#09090D]'
      } ${className}`}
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
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/85 via-[#070709]/15 to-transparent" />
        </>
      ) : (
        <div className="relative h-full w-full overflow-hidden">
          {!checkerboard && (
            <div className={`absolute inset-0 bg-gradient-to-br ${ACCENT_BACKDROP[accent]}`} />
          )}
          {!checkerboard && (
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }}
            />
          )}

          {/* Car & Bike Cutout bespoke studio artwork */}
          {(theme === 'car' || theme === 'bike') && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 px-4 text-center">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl border bg-[#070709]/75 ${
                  accent === 'rose'
                    ? 'border-rose-400/35 text-rose-300'
                    : accent === 'indigo'
                      ? 'border-indigo-400/35 text-indigo-300'
                      : accent === 'violet'
                        ? 'border-violet-400/35 text-violet-300'
                        : 'border-[#E5B84B]/40 text-[#E5B84B]'
                }`}
              >
                <CategoryIcon theme={theme} className="h-6 w-6" />
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-slate-200 uppercase">
                {sampleText || (theme === 'car' ? 'CAR PNG' : 'BIKE PNG')}
              </span>
            </div>
          )}

          {/* Birthday Backgrounds — distinct color variants per card */}
          {theme === 'birthday-bg' && (
            <svg viewBox="0 0 320 200" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <radialGradient id={`bdaySpot1-${accent}`} cx="28%" cy="35%" r="48%">
                  <stop
                    offset="0%"
                    stopColor={accent === 'rose' ? '#EC4899' : accent === 'indigo' ? '#6366F1' : '#E5B84B'}
                    stopOpacity="0.48"
                  />
                  <stop offset="100%" stopColor="#070709" stopOpacity="0" />
                </radialGradient>
                <radialGradient id={`bdaySpot2-${accent}`} cx="74%" cy="42%" r="46%">
                  <stop
                    offset="0%"
                    stopColor={accent === 'amber' ? '#F3D47E' : accent === 'rose' ? '#E5B84B' : '#A78BFA'}
                    stopOpacity="0.38"
                  />
                  <stop offset="100%" stopColor="#070709" stopOpacity="0" />
                </radialGradient>
              </defs>
              <rect width="320" height="200" fill={`url(#bdaySpot1-${accent})`} />
              <rect width="320" height="200" fill={`url(#bdaySpot2-${accent})`} />
              <ellipse cx="160" cy="168" rx="122" ry="20" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
              <ellipse cx="160" cy="168" rx="80" ry="12" fill="none" stroke="rgba(229,184,75,0.38)" strokeWidth="1" />
              <circle cx="62" cy="64" r="14" fill="rgba(229,184,75,0.24)" />
              <circle cx="248" cy="54" r="18" fill="rgba(255,255,255,0.12)" />
              <text x="160" y="108" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" letterSpacing="2.4" opacity="0.82">
                {(sampleText || 'STAGE BACKDROP').slice(0, 16)}
              </text>
            </svg>
          )}

          {/* Overlays */}
          {theme === 'overlay' && (
            <svg viewBox="0 0 320 220" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              {[40, 72, 104, 136, 168].map((yPos, idx) => (
                <React.Fragment key={idx}>
                  <rect x="14" y={yPos} width="10" height="14" rx="2" fill="rgba(255,255,255,0.14)" />
                  <rect x="296" y={yPos} width="10" height="14" rx="2" fill="rgba(255,255,255,0.14)" />
                </React.Fragment>
              ))}
              <rect x="38" y="34" width="244" height="152" rx="8" fill="rgba(7,7,9,0.62)" stroke="rgba(255,255,255,0.16)" />
              <path d="M52 60 L52 46 L66 46" fill="none" stroke="#E5B84B" strokeWidth="1.8" />
              <path d="M268 60 L268 46 L254 46" fill="none" stroke="#E5B84B" strokeWidth="1.8" />
              <path d="M52 160 L52 174 L66 174" fill="none" stroke="#E5B84B" strokeWidth="1.8" />
              <path d="M268 160 L268 174 L254 174" fill="none" stroke="#E5B84B" strokeWidth="1.8" />
              <circle cx="130" cy="96" r="3.5" fill={accent === 'rose' ? '#F43F5E' : '#E5B84B'} />
              <text x="140" y="100" fill="#F3D47E" fontSize="11" fontFamily="monospace" fontWeight="700">REC 24FPS</text>
              <text x="160" y="128" textAnchor="middle" fill="#E2E8F0" fontSize="11.5" fontFamily="monospace" letterSpacing="1.5">
                {(sampleText || '35MM FILM + 2.39:1').slice(0, 18)}
              </text>
            </svg>
          )}

          {/* Text PNG Packs */}
          {(theme === 'hbd-text' ||
            theme === 'boss-text' ||
            theme === 'brother-text' ||
            theme === 'leader-text') && (
            <svg viewBox="0 0 320 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <defs>
                <linearGradient id={`textGrad-${theme}-${accent}`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop
                    offset="0%"
                    stopColor={
                      accent === 'rose'
                        ? '#F9A8D4'
                        : accent === 'indigo'
                          ? '#C7D2FE'
                          : accent === 'violet'
                            ? '#DDD6FE'
                            : '#F3D47E'
                    }
                  />
                  <stop offset="50%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#E5B84B" />
                </linearGradient>
              </defs>
              <rect x="24" y="28" width="272" height="124" rx="12" fill="rgba(7,7,9,0.62)" stroke="rgba(255,255,255,0.14)" />
              <text x="160" y="62" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="monospace" letterSpacing="3">
                {theme === 'hbd-text'
                  ? 'BIRTHDAY PNG'
                  : theme === 'boss-text'
                    ? 'BOSS PNG'
                    : theme === 'brother-text'
                      ? 'BROTHER PNG'
                      : 'LEADER PNG'}
              </text>
              <text
                x="160"
                y="102"
                textAnchor="middle"
                fill={`url(#textGrad-${theme}-${accent})`}
                fontSize={compact ? '21' : '23'}
                fontWeight="900"
                letterSpacing="-0.4"
              >
                {(sampleText || 'TEXT PNG').slice(0, 16)}
              </text>
              <line x1="88" y1="120" x2="232" y2="120" stroke="rgba(229,184,75,0.35)" strokeWidth="1.5" />
            </svg>
          )}

          {/* 0.05s Transitions */}
          {theme === 'transition' && (
            <svg viewBox="0 0 320 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <line x1="20" y1="150" x2="300" y2="30" stroke="rgba(229,184,75,0.22)" strokeWidth="16" />
              <rect x="44" y="54" width="92" height="72" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.24)" />
              <rect x="184" y="54" width="92" height="72" rx="8" fill="rgba(229,184,75,0.14)" stroke="rgba(229,184,75,0.45)" />
              <rect x="132" y="42" width="56" height="96" rx="8" fill="rgba(7,7,9,0.92)" stroke="#E5B84B" strokeWidth="1.5" />
              <text x="160" y="88" textAnchor="middle" fill="#F3D47E" fontSize="14" fontFamily="monospace" fontWeight="800">
                0.05s
              </text>
              <text x="160" y="106" textAnchor="middle" fill="#E2E8F0" fontSize="8.5" fontFamily="monospace" letterSpacing="1.5">
                {(sampleText || 'SNAP CUT').replace('0.05s ', '').slice(0, 10)}
              </text>
            </svg>
          )}

          {/* Light Effects */}
          {theme === 'vfx' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5">
              <div
                className={`h-16 w-48 rounded-full blur-xl ${
                  accent === 'violet'
                    ? 'bg-gradient-to-r from-[#E5B84B]/35 via-violet-400/40 to-amber-300/30'
                    : 'bg-gradient-to-r from-amber-500/35 via-[#E5B84B]/50 to-orange-400/35'
                }`}
              />
              <span className="relative z-10 font-mono text-[11px] tracking-[0.22em] text-[#F3D47E] uppercase">
                {sampleText || 'OPTICAL LIGHT VFX'}
              </span>
            </div>
          )}

          {/* Comedy Effects */}
          {theme === 'comedy' && (
            <svg viewBox="0 0 320 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <circle cx="160" cy="90" r="64" fill="rgba(229,184,75,0.14)" />
              <polygon
                points="160,24 176,58 214,48 194,82 228,104 188,112 198,148 164,128 134,154 136,116 98,116 124,88 102,54 140,62"
                fill="rgba(229,184,75,0.12)"
                stroke={accent === 'rose' ? 'rgba(244,114,182,0.55)' : 'rgba(229,184,75,0.55)'}
                strokeWidth="1.5"
              />
              <rect x="82" y="72" width="156" height="36" rx="8" fill="rgba(7,7,9,0.88)" stroke="rgba(229,184,75,0.5)" />
              <text x="160" y="94" textAnchor="middle" fill="#F3D47E" fontSize="11.5" fontFamily="monospace" fontWeight="700" letterSpacing="1.2">
                {(sampleText || 'COMEDY FX').slice(0, 16)}
              </text>
            </svg>
          )}

          {/* Sound Effects (SFX) with Animated Play/Pause Visualizer */}
          {theme === 'sfx' && (
            <div className="absolute inset-0 flex flex-col justify-between p-4">
              <div className="flex items-center justify-between font-mono text-[9.5px] text-slate-400 pl-16">
                <span className="truncate">{sampleText || '24-BIT WAV'}</span>
                <span className={isPlayingAudio ? 'text-[#E5B84B] font-semibold' : 'text-[#F3D47E]'}>
                  {isPlayingAudio ? 'PLAYING' : 'TAP WAVE'}
                </span>
              </div>

              <div className="flex items-center gap-3 my-auto">
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isPlayingAudio
                      ? 'border-[#F3D47E] bg-[#E5B84B] text-[#070709] shadow-[0_0_16px_rgba(229,184,75,0.45)]'
                      : 'border-white/15 bg-[#070709]/80 text-white'
                  }`}
                >
                  {isPlayingAudio ? (
                    <Pause strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Play strokeWidth={1.5} className="h-4 w-4 ml-0.5" aria-hidden="true" />
                  )}
                </span>

                <div className="flex flex-1 items-end justify-between gap-1 h-12">
                  {[28, 52, 36, 78, 96, 60, 88, 42, 70, 94, 54, 80, 40, 64, 90, 48, 32].map(
                    (heightPct, idx) => (
                      <span
                        key={idx}
                        className={`w-1.5 rounded-full transition-all duration-150 ${
                          isPlayingAudio ? 'animate-pulse' : ''
                        }`}
                        style={{
                          height: isPlayingAudio
                            ? `${Math.max(22, ((heightPct + ((idx * 17) % 35)) % 95) + 15)}%`
                            : `${heightPct}%`,
                          animationDelay: `${idx * 45}ms`,
                          background:
                            idx % 3 === 0
                              ? '#E5B84B'
                              : idx % 2 === 0
                                ? '#F3D47E'
                                : '#78716C',
                        }}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Color Grading Swatches */}
          {theme === 'color' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4">
              <div className="flex items-center gap-2">
                {(lutSwatches ?? ['#09090D', '#B88A28', '#E5B84B', '#FAF0CA']).map((hex, idx) => (
                  <span
                    key={idx}
                    className="h-9 w-9 rounded-xl border border-white/15 shadow-md"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#F3D47E] uppercase">
                {sampleText || '3D .CUBE GRADE'}
              </span>
            </div>
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709]/80 via-transparent to-transparent" />
        </div>
      )}

      {/* LUT swatches ribbon for image-backed Color Grading cards */}
      {showImage && lutSwatches && lutSwatches.length > 0 && (
        <div className="absolute bottom-2.5 left-2.5 z-10 flex items-center gap-1 rounded-lg border border-white/15 bg-[#070709]/80 p-1 backdrop-blur-md">
          {lutSwatches.map((hex, idx) => (
            <span
              key={idx}
              className="h-3 w-3 rounded-sm border border-white/15"
              style={{ backgroundColor: hex }}
            />
          ))}
        </div>
      )}
    </div>
  );
};
