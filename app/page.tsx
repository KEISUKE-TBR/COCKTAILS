'use client';

import { useState, useMemo } from 'react';
import cocktailsData from '@/data/cocktails.json';
import { Category } from '@/types';
import { useTheme } from '@/hooks/useTheme';
import { useBottomSheet } from '@/hooks/useBottomSheet';
import { filterCocktails } from '@/utils/search';
import { Header } from '@/components/Header';
import { CocktailList } from '@/components/CocktailList';
import { BottomSheet } from '@/components/BottomSheet';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const { isDark, toggleTheme } = useTheme();
  
  const {
    selectedCocktail,
    selectedCategory,
    dragY,
    isDragging,
    isFullscreen,
    isClosing,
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

  const categories = cocktailsData.categories as Category[];

  const filteredCategories = useMemo(
    () => filterCocktails(categories, searchQuery),
    [categories, searchQuery]
  );

  return (
    <main className="min-h-screen" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchClear={() => setSearchQuery('')}
        isDark={isDark}
        onThemeToggle={toggleTheme}
      />

      <div className="max-w-lg mx-auto pt-2 pb-8 safe-bottom">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-12" style={{ color: 'var(--text-tertiary)' }}>
            <p>「{searchQuery}」に一致する結果がありません</p>
          </div>
        ) : (
          <CocktailList
            categories={filteredCategories}
            onCocktailClick={open}
          />
        )}

        <Footer />
      </div>

      {selectedCocktail && selectedCategory && (
        <BottomSheet
          cocktail={selectedCocktail}
          category={selectedCategory}
          isDark={isDark}
          isFullscreen={isFullscreen}
          isClosing={isClosing}
          dragY={dragY}
          isDragging={isDragging}
          activeTab={activeTab}
          onClose={close}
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
    </main>
  );
}

