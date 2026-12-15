'use client';

import { useEffect, useRef } from 'react';
import { Cocktail, Category } from '@/types';
import { splitStep } from '@/utils/recipe';

interface BottomSheetProps {
  cocktail: Cocktail;
  category: Category;
  isFullscreen: boolean;
  isClosing: boolean;
  closeMs: number;
  dragY: number;
  isDragging: boolean;
  activeTab: 'recipe' | 'story';
  onClose: () => void;
  onTabChange: (tab: 'recipe' | 'story') => void;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: (e: React.TouchEvent) => void;
  onTouchCancel: (e: React.TouchEvent) => void;
  onTabSwipeStart: (e: React.TouchEvent) => void;
  onTabSwipeMove: (e: React.TouchEvent) => void;
  onTabSwipeEnd: (e: React.TouchEvent) => void;
}

const SHEET_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
// 閉じるときは指の速さのまま出ていくので、出だしを遅らせない
const CLOSE_EASE = 'cubic-bezier(0.2, 0.6, 0.4, 1)';

export function BottomSheet({
  cocktail,
  category,
  isFullscreen,
  isClosing,
  closeMs,
  dragY,
  isDragging,
  activeTab,
  onClose,
  onTabChange,
  onTouchStart,
  onTouchMove,
  onTouchEnd,
  onTouchCancel,
  onTabSwipeStart,
  onTabSwipeMove,
  onTabSwipeEnd,
}: BottomSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const hasStory = Boolean(cocktail.story || cocktail.words);

  // 開いたら閉じるボタンへフォーカス。閉じたら元の行へ戻す
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => opener?.focus?.({ preventScroll: true });
  }, []);

  // Esc で閉じる。Tab はシートの中だけを回る
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !sheetRef.current) return;
      const items = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>('button, [href], [tabindex="0"]')
      ).filter((el) => !el.closest('[inert]'));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      if (e.shiftKey && (current === first || !sheetRef.current.contains(current))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (current === last || !sheetRef.current.contains(current))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const inactive = (tab: 'recipe' | 'story') =>
    activeTab === tab ? {} : ({ inert: true } as Record<string, boolean>);

  return (
    <div
      className="scrim"
      style={{
        opacity: isClosing ? 0 : 1 - Math.max(dragY, 0) / 500,
        transition: isDragging ? 'none' : `opacity ${closeMs}ms ease`,
      }}
      onClick={onClose}
    >
      <div
        ref={sheetRef}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sheet-title"
        style={{
          top: isFullscreen ? 0 : undefined,
          height: isFullscreen ? '100dvh' : '85dvh',
          borderRadius: isFullscreen ? 0 : '14px 14px 0 0',
          transform: isClosing ? 'translateY(100%)' : `translateY(${dragY}px)`,
          transition: isDragging
            ? 'none'
            : isClosing
              ? `transform ${closeMs}ms ${CLOSE_EASE}`
              : `transform 0.3s ${SHEET_EASE}`,
          animation:
            isDragging || isClosing || dragY !== 0 || isFullscreen
              ? 'none'
              : `sheet-up 0.35s ${SHEET_EASE}`,
        }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchCancel}
      >
        <div className="sheet__handle" data-drag="handle">
          <span />
        </div>

        <div
          className={`sheet__hero ${cocktail.image ? 'sheet__hero--photo' : ''}`}
          data-drag="area"
        >
          {cocktail.image && (
            <img src={`/images/detail/${cocktail.image}`} alt={`${cocktail.name}の写真`} />
          )}
          <button
            ref={closeRef}
            type="button"
            className="sheet__close"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            onTouchStart={(e) => e.stopPropagation()}
            data-no-drag="true"
            aria-label="閉じる"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
          <div className="sheet__heading">
            <p className="sheet__cat">{category.name}</p>
            <h2 className="sheet__title" id="sheet-title">
              {cocktail.name}
            </h2>
          </div>
        </div>

        {hasStory && (
          <div className="tabs" role="tablist" aria-label="表示の切り替え">
            <button
              type="button"
              role="tab"
              id="tab-recipe"
              className="tab"
              aria-selected={activeTab === 'recipe'}
              aria-controls="panel-recipe"
              onClick={() => onTabChange('recipe')}
            >
              レシピ
            </button>
            <button
              type="button"
              role="tab"
              id="tab-story"
              className="tab"
              aria-selected={activeTab === 'story'}
              aria-controls="panel-story"
              onClick={() => onTabChange('story')}
            >
              ストーリー
            </button>
          </div>
        )}

        <div className="panels">
          <div
            className="panels__track"
            style={{
              transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
              transform: activeTab === 'recipe' ? 'translateX(0)' : 'translateX(-50%)',
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
              onTabSwipeStart(e);
            }}
            onTouchMove={(e) => {
              e.stopPropagation();
              onTabSwipeMove(e);
            }}
            onTouchEnd={(e) => {
              e.stopPropagation();
              onTabSwipeEnd(e);
            }}
          >
            <div
              className="panel"
              id="panel-recipe"
              role={hasStory ? 'tabpanel' : undefined}
              aria-labelledby={hasStory ? 'tab-recipe' : undefined}
              {...inactive('recipe')}
            >
              <div className="block">
                <h3 className="block__label">グラス</h3>
                <p className="block__box">{cocktail.glass}</p>
              </div>

              <div className="block">
                <h3 className="block__label">作り方</h3>
                <ol className="steps">
                  {cocktail.steps.map((step, index) => {
                    const { name, qty } = splitStep(step);
                    return (
                      <li key={index}>
                        <span className="steps__n" aria-hidden="true">
                          {index + 1}
                        </span>
                        <span className="steps__name">{name}</span>
                        {qty && <span className="steps__qty">{qty}</span>}
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            <div
              className="panel"
              id="panel-story"
              role="tabpanel"
              aria-labelledby="tab-story"
              {...inactive('story')}
            >
              {cocktail.words && (
                <div className="block">
                  <h3 className="block__label">カクテル言葉</h3>
                  <p className="block__box block__text">{cocktail.words}</p>
                </div>
              )}
              {cocktail.story && (
                <div className="block">
                  <h3 className="block__label">ストーリー</h3>
                  <p className="block__box block__text">{cocktail.story}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
