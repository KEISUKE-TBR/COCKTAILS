'use client';

import { useEffect, useRef } from 'react';
import { Category } from '@/types';

interface HeroProps {
  total: number;
  isDark: boolean;
  onThemeToggle: () => void;
}

// ページ冒頭の表題。スクロールで流れていく
export function Hero({ total, isDark, onThemeToggle }: HeroProps) {
  return (
    <header className="hero">
      <div className="wrap hero__inner">
        <div>
          <h1 className="hero__title">
            CHRISTMAS{' '}
            <br />
            PARTY
          </h1>
          <p className="hero__meta">2026.12.25　ドリンクレシピ {total}品</p>
        </div>
        <button
          type="button"
          className="theme-btn"
          onClick={onThemeToggle}
          aria-label={isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え'}
          aria-pressed={isDark}
        >
          {isDark ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

interface ToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchClear: () => void;
  categories: Category[];
  activeId: string | null;
  onJump: (id: string) => void;
  resultCount: number;
}

// 検索とカテゴリジャンプ。画面の上に貼り付く
export function Toolbar({
  searchQuery,
  onSearchChange,
  onSearchClear,
  categories,
  activeId,
  onJump,
  resultCount,
}: ToolbarProps) {
  const chipsRef = useRef<HTMLDivElement>(null);
  const searching = searchQuery.trim() !== '';

  // 現在地のチップが見える位置に来るよう、チップの列だけを横に動かす
  useEffect(() => {
    const box = chipsRef.current;
    if (!box || !activeId) return;
    const chip = box.querySelector<HTMLElement>(`[data-chip="${activeId}"]`);
    if (!chip) return;
    const left = chip.offsetLeft - (box.clientWidth - chip.offsetWidth) / 2;
    box.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [activeId]);

  return (
    <div className="bar">
      <div className="wrap">
        <div className="search" role="search">
          <svg className="search__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M20 20l-4.6-4.6" />
          </svg>
          <input
            type="search"
            className="search__input"
            placeholder="名前・材料でさがす"
            aria-label="名前や材料でさがす"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            enterKeyHint="search"
            autoComplete="off"
          />
          {searching && (
            <button type="button" className="search__clear" onClick={onSearchClear} aria-label="検索をクリア">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          )}
        </div>
        {searching && (
          <p className="bar__status" role="status">
            「{searchQuery.trim()}」 {resultCount}品
          </p>
        )}
      </div>
      {!searching && (
        <nav className="chips__wrap" aria-label="カテゴリ">
          <div className="chips" ref={chipsRef}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="chip"
                data-chip={cat.id}
                aria-current={activeId === cat.id ? 'true' : undefined}
                onClick={() => onJump(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
