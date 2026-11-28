import React from 'react';
import { ArrowRight, Layers, Scissors, Sliders, Sparkles } from 'lucide-react';
import {
  buildWhatsAppAppQuoteUrl,
  EDITING_APPS,
  type EditingAppPack,
} from '../data/hyperFramesData';

const APP_ICONS: Record<string, React.ReactNode> = {
  capcut: <Scissors className="h-5 w-5" />,
  'alight-motion': <Layers className="h-5 w-5" />,
  picsart: <Sparkles className="h-5 w-5" />,
  'vn-video-editor': <Sliders className="h-5 w-5" />,
};

const APP_THEME: Record<
  EditingAppPack['accent'],
  { iconBox: string; glow: string; tagText: string }
> = {
  cyan: {
    iconBox: 'text-cyan-300 border-cyan-400/35 bg-cyan-500/15',
    glow: 'from-cyan-500/25 via-indigo-600/15 to-[#06070B]',
    tagText: 'text-cyan-300',
  },
  indigo: {
    iconBox: 'text-indigo-300 border-indigo-400/35 bg-indigo-500/15',
    glow: 'from-indigo-500/25 via-violet-600/15 to-[#06070B]',
    tagText: 'text-indigo-300',
  },
  rose: {
    iconBox: 'text-pink-300 border-pink-400/35 bg-pink-500/15',
    glow: 'from-pink-500/25 via-violet-600/15 to-[#06070B]',
    tagText: 'text-pink-300',
  },
  violet: {
    iconBox: 'text-violet-300 border-violet-400/35 bg-violet-500/15',
    glow: 'from-violet-500/25 via-fuchsia-600/15 to-[#06070B]',
    tagText: 'text-violet-300',
  },
};

export const AppsSection: React.FC = () => {
  return (
    <section aria-label="Editing Apps and Pro Packs" className="space-y-5">
      <div>
        <h2 className="text-base sm:text-lg font-bold tracking-tight text-[#F8FAFC]">
          EDITING APPS &amp; PRO PACKS
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
          Tap any editing suite below to request Pro presets, XML rigs, and LUT bundles directly on WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {EDITING_APPS.map((app) => {
          const theme = APP_THEME[app.accent];

          return (
            <a
              key={app.id}
              href={buildWhatsAppAppQuoteUrl(app.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="aurora-card group flex flex-col overflow-hidden rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
            >
              {/* Matching 16:9 Visual Header */}
              <div className="relative aspect-video w-full overflow-hidden border-b border-white/[0.07] bg-[#080A12]">
                <div className={`absolute inset-0 bg-gradient-to-br ${theme.glow}`} />
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
                    backgroundSize: '22px 22px',
                  }}
                />
                <span className="absolute left-3 top-3 rounded-lg border border-white/15 bg-[#06070B]/80 px-2 py-1 font-mono text-[11px] font-medium text-slate-300 backdrop-blur-md tabular-nums">
                  {app.badgeCode}
                </span>

                <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-2 px-4">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl border shadow-lg transition-transform duration-300 group-hover:scale-110 ${theme.iconBox}`}
                  >
                    {APP_ICONS[app.id]}
                  </div>
                  <span className={`font-mono text-[11px] font-medium ${theme.tagText}`}>
                    {app.packLabel}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between gap-4 p-4 sm:p-5">
                <div>
                  <h3 className="text-base font-bold text-[#F8FAFC] group-hover:text-cyan-200 transition-colors">
                    {app.name}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#94A3B8] line-clamp-1">
                    {app.highlights}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.07] pt-3 text-xs font-semibold text-cyan-300">
                  <span>Request Pack on WhatsApp</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
