/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FolderOpen, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BundleTray } from './components/BundleTray';
import { EditorialFooter } from './components/EditorialFooter';
import { EditingSuitesDock } from './components/EditingSuitesDock';
import { FilmstripSection } from './components/FilmstripSection';
import { Header } from './components/Header';
import { ItemLightboxModal } from './components/ItemLightboxModal';
import { SearchAndFilters } from './components/SearchAndFilters';
import { VaultDrawerModal } from './components/VaultDrawerModal';
import {
  ALL_STUDIO_ITEMS,
  BEST_WORKS_ITEMS,
  FILMSTRIP_SECTIONS,
  STUDIO_CONFIG,
  type FilmstripSectionDefinition,
  type MagneticNavId,
  type SectionId,
  type StudioItem,
  type SubCategoryId,
} from './data/hyperFramesData';

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState<MagneticNavId>('all');
  const [subCategoryBySection, setSubCategoryBySection] = useState<
    Record<SectionId, SubCategoryId | 'all'>
  >({
    'pngs-backdrops': 'all',
    'text-png-packs': 'all',
    'transitions-vfx-comedy': 'all',
    'audio-color-grading': 'all',
  });
  const [drawerSection, setDrawerSection] =
    useState<FilmstripSectionDefinition | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    item: StudioItem | null;
    playlist: StudioItem[];
  }>({ item: null, playlist: [] });

  // Bundle shortlist & clipboard micro-toast
  const [bundleCodes, setBundleCodes] = useState<string[]>([]);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  // Card-level SFX play/pause synthesizer state (plays strictly on tap)
  const [playingSfxCode, setPlayingSfxCode] = useState<string | null>(null);
  const sfxAudioCtxRef = useRef<AudioContext | null>(null);
  const sfxTimerRef = useRef<number | null>(null);

  // Modal back-button safety refs
  const modalHistoryDepthRef = useRef(0);
  const ignoringPopRef = useRef(false);
  const isLightboxOpen = Boolean(lightboxState.item);
  const isDrawerOpen = Boolean(drawerSection);

  const stopCardSfx = () => {
    if (sfxTimerRef.current) {
      window.clearTimeout(sfxTimerRef.current);
      sfxTimerRef.current = null;
    }
    if (sfxAudioCtxRef.current) {
      sfxAudioCtxRef.current.close().catch(() => {});
      sfxAudioCtxRef.current = null;
    }
    setPlayingSfxCode(null);
  };

  useEffect(() => {
    return () => {
      stopCardSfx();
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  // Synchronize browser history stack with open modals for Back-button & Escape safety
  const desiredModalDepth = (isDrawerOpen ? 1 : 0) + (isLightboxOpen ? 1 : 0);

  useEffect(() => {
    if (desiredModalDepth > modalHistoryDepthRef.current) {
      const diff = desiredModalDepth - modalHistoryDepthRef.current;
      for (let i = 0; i < diff; i += 1) {
        window.history.pushState({ hfModalDepth: modalHistoryDepthRef.current + i + 1 }, '');
      }
      modalHistoryDepthRef.current = desiredModalDepth;
    } else if (desiredModalDepth < modalHistoryDepthRef.current) {
      const diff = modalHistoryDepthRef.current - desiredModalDepth;
      modalHistoryDepthRef.current = desiredModalDepth;
      ignoringPopRef.current = true;
      window.history.go(-diff);
    }
  }, [desiredModalDepth]);

  const closeTopModal = useCallback(() => {
    if (lightboxState.item) {
      setLightboxState({ item: null, playlist: [] });
    } else if (drawerSection) {
      setDrawerSection(null);
    }
  }, [lightboxState.item, drawerSection]);

  useEffect(() => {
    const handlePopState = () => {
      if (ignoringPopRef.current) {
        ignoringPopRef.current = false;
        return;
      }
      if (modalHistoryDepthRef.current > 0) {
        modalHistoryDepthRef.current -= 1;
        closeTopModal();
      }
    };

    const handleGlobalEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (lightboxState.item || drawerSection)) {
        closeTopModal();
      }
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('keydown', handleGlobalEscape);
    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('keydown', handleGlobalEscape);
    };
  }, [closeTopModal, lightboxState.item, drawerSection]);

  const handleToggleSfx = (item: StudioItem) => {
    if (playingSfxCode === item.code) {
      stopCardSfx();
      return;
    }
    stopCardSfx();

    try {
      const AudioContextCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new AudioContextCtor();
      sfxAudioCtxRef.current = ctx;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const now = ctx.currentTime;

      if (item.code === '#SFX-01') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(115, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 1.0);
      } else if (item.code === '#SFX-02') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(540, now + 0.4);
        osc.frequency.exponentialRampToValueAtTime(130, now + 0.9);
      } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(840, now + 0.5);
        osc.frequency.exponentialRampToValueAtTime(220, now + 0.95);
      }

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.24, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.05);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 1.1);

      setPlayingSfxCode(item.code);
      sfxTimerRef.current = window.setTimeout(() => {
        stopCardSfx();
      }, 1100);
    } catch {
      setPlayingSfxCode(item.code);
      sfxTimerRef.current = window.setTimeout(() => {
        setPlayingSfxCode(null);
      }, 1100);
    }
  };

  const handleToggleBundle = (code: string) => {
    setBundleCodes((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleCopyCode = (code: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    if (copyTimerRef.current) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedCode(null);
    }, 1600);
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesSearch = (item: StudioItem): boolean => {
    if (!normalizedQuery) return true;
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery) ||
      item.categoryName.toLowerCase().includes(normalizedQuery) ||
      item.subCategoryLabel.toLowerCase().includes(normalizedQuery) ||
      item.specs.toLowerCase().includes(normalizedQuery) ||
      Boolean(item.subtitle && item.subtitle.toLowerCase().includes(normalizedQuery))
    );
  };

  const visibleSections = useMemo(() => {
    if (activeNav === 'editing-suites') return [];
    if (activeNav === 'all' || activeNav === 'best-works') {
      return FILMSTRIP_SECTIONS;
    }
    return FILMSTRIP_SECTIONS.filter((sec) => sec.id === activeNav);
  }, [activeNav]);

  const sectionItemsMap = useMemo(() => {
    const map = new Map<SectionId, { all: StudioItem[]; filtered: StudioItem[] }>();

    for (const sec of FILMSTRIP_SECTIONS) {
      const selectedSub = subCategoryBySection[sec.id];
      const baseItems = ALL_STUDIO_ITEMS.filter((item) => {
        if (item.sectionId !== sec.id) return false;
        if (activeNav === 'best-works' && !item.isBestWork) return false;
        return matchesSearch(item);
      });

      const subFiltered =
        selectedSub === 'all'
          ? baseItems
          : baseItems.filter((item) => item.subCategoryId === selectedSub);

      map.set(sec.id, { all: baseItems, filtered: subFiltered });
    }

    return map;
  }, [activeNav, subCategoryBySection, normalizedQuery]);

  const totalVisibleAssetCount = useMemo(() => {
    let count = 0;
    for (const sec of visibleSections) {
      count += sectionItemsMap.get(sec.id)?.filtered.length ?? 0;
    }
    return count;
  }, [visibleSections, sectionItemsMap]);

  const handleResetHome = () => {
    setSearchQuery('');
    setActiveNav('all');
    setSubCategoryBySection({
      'pngs-backdrops': 'all',
      'text-png-packs': 'all',
      'transitions-vfx-comedy': 'all',
      'audio-color-grading': 'all',
    });
    setDrawerSection(null);
    setLightboxState({ item: null, playlist: [] });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showEditingSuitesDock =
    activeNav === 'all' || activeNav === 'editing-suites';

  return (
    <div
      className={`relative min-h-dvh bg-[#070709] text-[#F8FAFC] overflow-x-hidden transition-[padding] duration-200 ${
        bundleCodes.length > 0 ? 'pb-24' : ''
      }`}
    >
      {/* Matte Obsidian Gold Ambient Layer + 2% Cinema Film-Grain */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-architectural-grid absolute inset-0 opacity-85" />
        <div className="bg-film-grain absolute inset-0" />
        <div className="absolute -left-32 -top-24 h-[440px] w-[440px] rounded-full bg-[#E5B84B]/[0.08] blur-[140px]" />
        <div className="absolute right-[-120px] top-[12%] h-[420px] w-[420px] rounded-full bg-[#B88A28]/[0.07] blur-[140px]" />
        <div className="absolute left-[22%] top-[48%] h-[460px] w-[460px] rounded-full bg-indigo-900/[0.12] blur-[160px]" />
        <div className="absolute -bottom-32 right-[12%] h-[380px] w-[380px] rounded-full bg-[#E5B84B]/[0.06] blur-[140px]" />
      </div>

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-dvh flex-col">
        <Header onResetHome={handleResetHome} />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <SearchAndFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeNav={activeNav}
            onNavChange={setActiveNav}
            bestWorksCount={BEST_WORKS_ITEMS.length}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeNav}-${normalizedQuery ? 'q' : 'all'}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="space-y-8"
            >
              {visibleSections.length > 0 && totalVisibleAssetCount === 0 && (
                <div className="aurora-card rounded-2xl p-8 text-center">
                  <FolderOpen strokeWidth={1.5} className="mx-auto h-9 w-9 text-slate-500" aria-hidden="true" />
                  <h2 className="mt-4 text-base font-bold tracking-tight text-white">
                    No matching assets found
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                    Can&apos;t find that exact edit or pack? Request it directly from the studio.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={STUDIO_CONFIG.vipBookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#E5B84B]/50 hover:bg-white/[0.14] active:scale-[0.98]"
                    >
                      <MessageCircle strokeWidth={1.5} className="h-4 w-4 text-[#E5B84B]" aria-hidden="true" />
                      <span>Request Custom Edit on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleResetHome}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/[0.12] active:scale-[0.98]"
                    >
                      Reset Search
                    </button>
                  </div>
                </div>
              )}

              {visibleSections.map((section) => {
                const entry = sectionItemsMap.get(section.id);
                const items = entry?.filtered ?? [];
                if ((normalizedQuery || activeNav === 'best-works') && items.length === 0) {
                  return null;
                }

                return (
                  <FilmstripSection
                    key={section.id}
                    section={section}
                    items={items}
                    activeSubCategory={subCategoryBySection[section.id]}
                    onSubCategoryChange={(sub) =>
                      setSubCategoryBySection((prev) => ({
                        ...prev,
                        [section.id]: sub,
                      }))
                    }
                    onViewAll={() => setDrawerSection(section)}
                    onPreviewItem={(item, playlist) => {
                      stopCardSfx();
                      setLightboxState({ item, playlist });
                    }}
                    bundleCodes={bundleCodes}
                    onToggleBundle={handleToggleBundle}
                    onCopyCode={handleCopyCode}
                    playingSfxCode={playingSfxCode}
                    onToggleSfx={handleToggleSfx}
                  />
                );
              })}

              {showEditingSuitesDock && <EditingSuitesDock />}
            </motion.div>
          </AnimatePresence>
        </main>

        <EditorialFooter />
      </div>

      {/* Paginated Vault Modal ("View All") */}
      <VaultDrawerModal
        section={drawerSection}
        allSectionItems={
          drawerSection ? sectionItemsMap.get(drawerSection.id)?.all ?? [] : []
        }
        initialSubCategory={
          drawerSection ? subCategoryBySection[drawerSection.id] : 'all'
        }
        onClose={() => setDrawerSection(null)}
        onPreviewItem={(item, playlist) => {
          stopCardSfx();
          setLightboxState({ item, playlist });
        }}
        bundleCodes={bundleCodes}
        onToggleBundle={handleToggleBundle}
        onCopyCode={handleCopyCode}
        playingSfxCode={playingSfxCode}
        onToggleSfx={handleToggleSfx}
      />

      {/* Click-to-Preview Lightbox */}
      <ItemLightboxModal
        item={lightboxState.item}
        playlist={lightboxState.playlist}
        onClose={() => setLightboxState({ item: null, playlist: [] })}
        onSelectItem={(nextItem) =>
          setLightboxState((prev) => ({ ...prev, item: nextItem }))
        }
        bundleCodes={bundleCodes}
        onToggleBundle={handleToggleBundle}
        onCopyCode={handleCopyCode}
      />

      {/* Multi-Item Bundle Shortlist Tray (Only visible when 1+ items selected) */}
      <BundleTray
        selectedCodes={bundleCodes}
        onClear={() => setBundleCodes([])}
      />

      {/* One-Tap Copy Micro-Toast */}
      <AnimatePresence>
        {copiedCode && (
          <motion.div
            key="copied-toast"
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
            role="status"
            aria-live="polite"
            className="fixed left-1/2 top-16 z-50 -translate-x-1/2 rounded-full border border-[#E5B84B]/45 bg-[#0D0D12]/95 px-4 py-1.5 font-mono text-xs font-medium text-[#F3D47E] shadow-lg backdrop-blur-xl tabular-nums"
          >
            Copied {copiedCode}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
