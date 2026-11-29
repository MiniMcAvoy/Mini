import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  buildWhatsAppAppQuoteUrl,
  EDITING_APPS,
} from '../data/hyperFramesData';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const AppEmblem: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'capcut':
      return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path d="M4 7.5L11.5 12L4 16.5V7.5Z" stroke="#F8FAFC" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M20 7.5L12.5 12L20 16.5V7.5Z" stroke="#E5B84B" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
      );
    case 'alight-motion':
      return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <circle cx="12" cy="12" r="7.5" stroke="#E5B84B" strokeWidth="1.5" />
            <path d="M12 7.2L15.8 14.8H8.2L12 7.2Z" stroke="#F8FAFC" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
      );
    case 'picsart':
      return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-white">
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
            <path
              d="M8.5 18.5V6.5H13.5C15.9853 6.5 17.5 8.01472 17.5 10.25C17.5 12.4853 15.9853 14 13.5 14H8.5"
              stroke="#E5B84B"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="13.2" cy="10.25" r="1.4" fill="#F8FAFC" />
          </svg>
        </div>
      );
    case 'vn-video-editor':
    default:
      return (
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-[#E5B84B]">
          <span className="font-sans text-xs font-extrabold tracking-tight text-[#E5B84B]">VN</span>
        </div>
      );
  }
};

export const EditingSuitesDock: React.FC = () => {
  return (
    <section
      id="editing-suites"
      aria-label="Editing Suites and Pro Packs"
      className="space-y-4 pt-2"
    >
      <div>
        <h2 className="text-base sm:text-xl font-extrabold tracking-tight text-[#F8FAFC]">
          Editing Apps &amp; Pro Packs
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
          Dedicated software preset bundles — tap any app to request via WhatsApp.
        </p>
      </div>

      {/* Dedicated 2x2 Glass App Dock */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {EDITING_APPS.map((app, idx) => (
          <motion.a
            key={app.id}
            href={buildWhatsAppAppQuoteUrl(app.name)}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.3,
              delay: idx * 0.04,
              ease: EDITORIAL_EASE,
            }}
            className="aurora-card group flex items-center gap-3 rounded-2xl p-4 transition-transform duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5B84B]/70"
          >
            <AppEmblem id={app.id} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-1">
                <h3 className="truncate text-xs sm:text-sm font-bold tracking-tight text-[#F8FAFC] group-hover:text-[#F3D47E] transition-colors">
                  {app.name}
                </h3>
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5B84B]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-0.5 truncate text-[11px] text-[#94A3B8]">
                {app.subtitle}
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};
