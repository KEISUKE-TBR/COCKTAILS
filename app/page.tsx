'use client';

import { useState, useMemo, useCallback } from 'react';
import cocktailsData from '@/data/cocktails.json';
import { Category } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useBottomSheet } from '@/hooks/useBottomSheet';
import { useActiveSection } from '@/hooks/useActiveSection';
import { filterCocktails } from '@/utils/search';
import { Hero, Toolbar } from '@/components/Header';
import { CocktailList } from '@/components/CocktailList';
import { BottomSheet } from '@/components/BottomSheet';
import { Footer } from '@/components/Footer';

const categories = cocktailsData.categories as Category[];
const total = categories.reduce((n, c) => n + c.cocktails.length, 0);
const categoryIds = categories.map((c) => c.id);

// 貼り付く帯（検索＋カテゴリ）の高さぶん、ジャンプ先を下げる
const BAR_OFFSET = 110;

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark, toggleTheme } = useTheme();
  const activeId = useActiveSection(categoryIds, BAR_OFFSET + 20);

  const {
    selectedCocktail,
    selectedCategory,
    dragY,
    isDragging,
    isFullscreen,
    isClosing,
    closeMs,
    activeTab,
    open,
    close,
    setActiveTab,
    handleTouchStart,
    handleTouchMove,
    handleTouchEnd,
    handleTabSwipeStart,
    handleTabSwipeMove,
    handleTabSwipeEnd,
  } = useBottomSheet();

  const filteredCategories = useMemo(
    () => filterCocktails(categories, searchQuery),
    [searchQuery]
  );
  const resultCount = filteredCategories.reduce((n, c) => n + c.cocktails.length, 0);

  const jumpTo = useCallback((id: string) => {
    const el = document.getElementById(`cat-${id}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - BAR_OFFSET;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  }, []);

  const changeQuery = useCallback((q: string) => {
    setSearchQuery(q);
  }, []);

  return (
    <>
      <Hero total={total} isDark={isDark} onThemeToggle={toggleTheme} />

      <Toolbar
        searchQuery={searchQuery}
        onSearchChange={changeQuery}
        onSearchClear={() => setSearchQuery('')}
        categories={categories}
        activeId={activeId}
        onJump={jumpTo}
        resultCount={resultCount}
      />

      <main className="wrap list">
        {filteredCategories.length === 0 ? (
          <p className="empty">「{searchQuery.trim()}」に合う品がありません</p>
        ) : (
          <CocktailList categories={filteredCategories} onCocktailClick={open} />
        )}
      </main>

      <Footer />

      {selectedCocktail && selectedCategory && (
        <BottomSheet
          cocktail={selectedCocktail}
          category={selectedCategory}
          isFullscreen={isFullscreen}
          isClosing={isClosing}
          closeMs={closeMs}
          dragY={dragY}
          isDragging={isDragging}
          activeTab={activeTab}
          onClose={() => close()}
          onTabChange={setActiveTab}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          onTabSwipeStart={handleTabSwipeStart}
          onTabSwipeMove={handleTabSwipeMove}
          onTabSwipeEnd={handleTabSwipeEnd}
        />
      )}
    </>
  );
}
