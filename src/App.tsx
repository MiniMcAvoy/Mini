/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { AppsSection } from './components/AppsSection';
import { BestWorksShowcase } from './components/BestWorksShowcase';
import { CategoryBentoGrid } from './components/CategoryBentoGrid';
import { FolderDrawer } from './components/FolderDrawer';
import { Header } from './components/Header';
import { ItemLightboxModal } from './components/ItemLightboxModal';
import { SearchAndFilters } from './components/SearchAndFilters';
import { VipCreatorCard } from './components/VipCreatorCard';
import {
  ALL_STUDIO_ITEMS,
  BEST_WORKS_ITEMS,
  CATEGORIES,
  STUDIO_CONFIG,
  type QuickFilterTag,
  type StudioCategory,
  type StudioItem,
} from './data/hyperFramesData';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<QuickFilterTag>('All Vaults');
  const [selectedCategory, setSelectedCategory] = useState<StudioCategory | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    item: StudioItem | null;
    playlist: StudioItem[];
  }>({ item: null, playlist: [] });

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return CATEGORIES.filter((cat) => {
      const matchesFilter =
        activeFilter === 'All Vaults' ||
        activeFilter === 'Best Works' ||
        cat.filterGroups.includes(activeFilter);

      if (!matchesFilter) return false;
      if (!normalizedQuery) return true;

      const catMatch =
        cat.name.toLowerCase().includes(normalizedQuery) ||
        cat.shortLabel.toLowerCase().includes(normalizedQuery) ||
        cat.codePrefix.toLowerCase().includes(normalizedQuery) ||
        cat.description.toLowerCase().includes(normalizedQuery);

      const itemMatch = cat.items.some(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.code.toLowerCase().includes(normalizedQuery) ||
          item.specs.toLowerCase().includes(normalizedQuery)
      );

      return catMatch || itemMatch;
    });
  }, [activeFilter, normalizedQuery]);

  const matchedItems = useMemo(() => {
    if (!normalizedQuery) return [];
    return ALL_STUDIO_ITEMS.filter((item) => {
      const parentCat = CATEGORIES.find((c) => c.id === item.categoryId);
      const matchesFilter =
        activeFilter === 'All Vaults' ||
        activeFilter === 'Best Works' ||
        Boolean(parentCat?.filterGroups.includes(activeFilter));

      if (!matchesFilter) return false;

      return (
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.code.toLowerCase().includes(normalizedQuery) ||
        item.categoryName.toLowerCase().includes(normalizedQuery) ||
        item.specs.toLowerCase().includes(normalizedQuery) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [activeFilter, normalizedQuery]);

  const filteredBestWorks = useMemo(() => {
    if (!normalizedQuery) return BEST_WORKS_ITEMS;
    return BEST_WORKS_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.code.toLowerCase().includes(normalizedQuery) ||
        item.categoryName.toLowerCase().includes(normalizedQuery) ||
        item.specs.toLowerCase().includes(normalizedQuery)
    );
  }, [normalizedQuery]);

  const handleOpenPreview = (item: StudioItem, playlist?: StudioItem[]) => {
    setLightboxState({
      item,
      playlist: playlist && playlist.length > 0 ? playlist : [item],
    });
  };

  const handleResetHome = () => {
    setSearchQuery('');
    setActiveFilter('All Vaults');
    setSelectedCategory(null);
    setLightboxState({ item: null, playlist: [] });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-dvh bg-[#06070B] text-[#F8FAFC] overflow-x-clip">
      {/* Aurora Prism Ambient Multi-Layer Background */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="bg-architectural-grid absolute inset-0 opacity-90" />
        <div className="absolute -left-32 -top-24 h-[460px] w-[460px] rounded-full bg-[#4F46E5]/[0.16] blur-[130px]" />
        <div className="absolute right-[-120px] top-[10%] h-[420px] w-[420px] rounded-full bg-[#06B6D4]/[0.13] blur-[130px]" />
        <div className="absolute left-[22%] top-[42%] h-[480px] w-[480px] rounded-full bg-[#7C3AED]/[0.12] blur-[150px]" />
        <div className="absolute -bottom-32 right-[12%] h-[400px] w-[400px] rounded-full bg-[#EC4899]/[0.11] blur-[140px]" />
      </div>

      {/* Main Content Shell */}
      <div className="relative z-10 flex min-h-dvh flex-col">
        <Header onResetHome={handleResetHome} />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-12 px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
          <SearchAndFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            bestWorksCount={BEST_WORKS_ITEMS.length}
            totalCatalogItems={ALL_STUDIO_ITEMS.length}
          />

          {activeFilter === 'Best Works' ? (
            <BestWorksShowcase
              items={filteredBestWorks}
              onPreviewItem={(item) => handleOpenPreview(item, filteredBestWorks)}
              onBackToAll={() => setActiveFilter('All Vaults')}
            />
          ) : (
            <CategoryBentoGrid
              categories={filteredCategories}
              matchedItems={matchedItems}
              searchQuery={searchQuery}
              onOpenCategory={(cat) => setSelectedCategory(cat)}
              onPreviewItem={(item) => handleOpenPreview(item, matchedItems)}
              onClearSearch={() => {
                setSearchQuery('');
                setActiveFilter('All Vaults');
              }}
            />
          )}

          <AppsSection />

          <VipCreatorCard />
        </main>

        <footer className="border-t border-white/[0.06] py-6 text-center text-xs text-slate-500">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 sm:flex-row sm:px-6 lg:px-8">
            <span>{STUDIO_CONFIG.brandName}</span>
            <span className="font-mono text-[11px] text-slate-500">
              All Assets &amp; Custom Edits via Direct Studio Booking
            </span>
          </div>
        </footer>
      </div>

      {/* Interactive Folder Drawer */}
      <FolderDrawer
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
        onPreviewItem={(item, folderItems) => handleOpenPreview(item, folderItems)}
      />

      {/* On-Demand Preview Lightbox */}
      <ItemLightboxModal
        item={lightboxState.item}
        playlist={lightboxState.playlist}
        onClose={() => setLightboxState({ item: null, playlist: [] })}
        onSelectItem={(nextItem) =>
          setLightboxState((prev) => ({ ...prev, item: nextItem }))
        }
      />
    </div>
  );
}
