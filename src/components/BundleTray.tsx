import React from 'react';
import { MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { buildWhatsAppBundleQuoteUrl } from '../data/hyperFramesData';

interface BundleTrayProps {
  selectedCodes: string[];
  onClear: () => void;
}

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const BundleTray: React.FC<BundleTrayProps> = ({
  selectedCodes,
  onClear,
}) => {
  return (
    <AnimatePresence>
      {selectedCodes.length > 0 && (
        <motion.div
          key="bundle-tray"
          initial={{ y: 72, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 72, opacity: 0 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 pointer-events-none"
        >
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-[#F3D47E]/45 bg-[#E5B84B] p-1.5 pl-4 text-[#070709] shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
            <a
              href={buildWhatsAppBundleQuoteUrl(selectedCodes)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full pr-2 text-xs sm:text-sm font-bold text-[#070709] transition-transform duration-150 active:scale-[0.98] whitespace-nowrap"
            >
              <MessageCircle strokeWidth={1.5} className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Bundle (<span className="font-mono tabular-nums">{selectedCodes.length}</span>) • Get Quote on WhatsApp
              </span>
            </a>

            <button
              type="button"
              onClick={onClear}
              aria-label="Clear bundle"
              title="Clear bundle"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#070709]/15 text-[#070709] transition-colors hover:bg-[#070709]/25 active:scale-[0.95]"
            >
              <X strokeWidth={1.5} className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
