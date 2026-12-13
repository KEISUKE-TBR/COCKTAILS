'use client';

import { Cocktail, Category } from '@/types';

interface BottomSheetProps {
  cocktail: Cocktail;
  category: Category;
  isDark: boolean;
  isFullscreen: boolean;
  isClosing: boolean;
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

export function BottomSheet({
  cocktail,
  category,
  isDark,
  isFullscreen,
  isClosing,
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
  return (
    <div
      className="fixed inset-0 z-50"
      style={{
        backgroundColor: 'rgba(0,0,0,0.4)',
        opacity: isClosing ? 0 : 1 - dragY / 500,
        transition: isDragging ? 'none' : 'opacity 0.25s ease',
      }}
      onClick={onClose}
    >
      <div
        className={`absolute bottom-0 left-0 right-0 ${
          isFullscreen ? 'top-0' : ''
        }`}
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          backgroundColor: 'var(--bg-secondary)',
          borderTopLeftRadius: isFullscreen ? '0' : '14px',
          borderTopRightRadius: isFullscreen ? '0' : '14px',
          height: isFullscreen ? '100vh' : '85vh',
          overflow: 'hidden',
          transform: isClosing
            ? 'translateY(100%)'
            : `translateY(${dragY}px)`,
          transition: isDragging
            ? 'none'
            : 'transform 0.25s cubic-bezier(0.32, 0.72, 0, 1)',
          animation:
            isDragging || isClosing || dragY !== 0 || isFullscreen
              ? 'none'
              : 'slideUp 0.35s cubic-bezier(0.32, 0.72, 0, 1)',
        }}
        onClick={(e) => e.stopPropagation()}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        onTouchCancel={onTouchCancel}
      >
        {/* ドラッグハンドル */}
        <div
          className="drag-handle flex justify-center pt-2 pb-1 cursor-grab active:cursor-grabbing"
          style={{ 
            touchAction: 'none',
            flexShrink: 0,
            width: '100%',
          }}
        >
          <div
            className="w-9 h-1 rounded-full"
            style={{ backgroundColor: 'var(--fill-primary)' }}
          />
        </div>

        {/* 画像セクション */}
        <div
          className={`relative ${cocktail.image ? 'h-56' : ''}`}
          style={{ 
            height: cocktail.image ? undefined : 56,
            backgroundColor: isDark ? '#000' : '#1C1C1E',
            flexShrink: 0,
            width: '100%',
          }}
        >
          {cocktail.image && (
            <img
              src={`/images/detail/${cocktail.image}`}
              alt={cocktail.name}
              className="w-full h-full object-contain"
            />
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            onTouchStart={(e) => {
              e.stopPropagation();
            }}
            onTouchEnd={(e) => {
              e.stopPropagation();
              onClose();
            }}
            data-no-drag="true"
            className="absolute top-3 right-3 rounded-full flex items-center justify-center z-10"
            style={{
              backgroundColor: 'rgba(120,120,128,0.32)',
              minWidth: '44px',
              minHeight: '44px',
              width: '44px',
              height: '44px',
              padding: '8px',
            }}
            aria-label="閉じる"
          >
            <svg
              className="w-5 h-5 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
          <div
            className="absolute bottom-0 left-0 right-0 p-4"
            style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.7))' }}
            data-no-drag="true"
          >
            <h2 className="text-2xl font-bold text-white">{cocktail.name}</h2>
            <p className="text-sm" style={{ color: '#FF9500' }}>
              {category.name}
            </p>
          </div>
        </div>

        {/* タブ切り替えUI - macOS風デザイン */}
        <div 
          style={{
            flexShrink: 0,
            width: '100%',
            paddingLeft: 'max(16px, env(safe-area-inset-left, 16px))',
            paddingRight: 'max(16px, env(safe-area-inset-right, 16px))',
            paddingTop: '16px',
            paddingBottom: '12px',
            backgroundColor: 'var(--bg-secondary)',
          }}
        >
          <div
            className="flex"
            style={{ 
              backgroundColor: 'var(--bg-primary)',
              borderRadius: '6px',
              padding: '3px',
              boxShadow: isDark 
                ? 'inset 0 1px 2px rgba(0, 0, 0, 0.3), 0 1px 0 rgba(255, 255, 255, 0.05)'
                : 'inset 0 1px 2px rgba(0, 0, 0, 0.1), 0 1px 0 rgba(255, 255, 255, 0.5)',
            }}
          >
            <button
              onClick={() => onTabChange('recipe')}
              className={`flex-1 text-sm font-medium transition-all ${
                activeTab === 'recipe'
                  ? 'text-[var(--text-primary)]'
                  : 'text-[var(--text-tertiary)]'
              }`}
              style={{
                backgroundColor: activeTab === 'recipe' 
                  ? 'var(--bg-secondary)' 
                  : 'transparent',
                minHeight: '44px',
                padding: '8px 16px',
                borderRadius: '4px',
                boxShadow: activeTab === 'recipe'
                  ? isDark
                    ? '0 1px 2px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.1)'
                    : '0 1px 2px rgba(0, 0, 0, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.8)'
                  : 'none',
                transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              レシピ
            </button>
            {(cocktail.story || cocktail.words) && (
              <button
                onClick={() => onTabChange('story')}
                className={`flex-1 text-sm font-medium transition-all ${
                  activeTab === 'story'
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-tertiary)]'
                }`}
                style={{
                  backgroundColor: activeTab === 'story' 
                    ? 'var(--bg-secondary)' 
                    : 'transparent',
                  minHeight: '44px',
                  padding: '8px 16px',
                  borderRadius: '4px',
                  boxShadow: activeTab === 'story'
                    ? isDark
                      ? '0 1px 2px rgba(0, 0, 0, 0.2), inset 0 1px 1px rgba(255, 255, 255, 0.1)'
                      : '0 1px 2px rgba(0, 0, 0, 0.1), inset 0 1px 1px rgba(255, 255, 255, 0.8)'
                    : 'none',
                  transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              >
                ストーリー
              </button>
            )}
          </div>
        </div>

        {/* コンテンツエリア */}
        <div 
          style={{
            flex: 1,
            width: '100%',
            overflow: 'hidden',
            backgroundColor: 'var(--bg-secondary)',
            minHeight: 0,
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              width: '200%',
              height: '100%',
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
            {/* レシピタブ */}
            <div 
              style={{ 
                width: '50%', 
                flexShrink: 0,
                height: '100%',
                overflowY: 'auto',
                paddingLeft: 'max(16px, env(safe-area-inset-left, 16px))',
                paddingRight: 'max(16px, env(safe-area-inset-right, 16px))',
                paddingTop: '16px',
                paddingBottom: 'max(16px, env(safe-area-inset-bottom, 16px))',
              }}
            >
              <div className="mb-5">
                <h3
                  className="text-[13px] font-semibold uppercase tracking-wide mb-2"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  グラス
                </h3>
                <div
                  className="rounded-xl p-4"
                  style={{ backgroundColor: 'var(--bg-primary)' }}
                >
                  <p style={{ color: 'var(--text-primary)' }}>
                    {cocktail.glass}
                  </p>
                </div>
              </div>

              <div className="mb-6">
                <h3
                  className="text-[13px] font-semibold uppercase tracking-wide mb-2"
                  style={{ color: 'var(--text-tertiary)' }}
                >
                  作り方
                </h3>
                <div
                  className="rounded-xl overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-primary)' }}
                >
                  {cocktail.steps.map((step, index) => (
                    <div key={index}>
                      <div className="flex items-start gap-3 p-4">
                        <span
                          className="flex-shrink-0 w-6 h-6 rounded-full text-sm font-medium flex items-center justify-center"
                          style={{ backgroundColor: 'var(--accent)', color: 'white' }}
                        >
                          {index + 1}
                        </span>
                        <span className="pt-0.5" style={{ color: 'var(--text-primary)' }}>
                          {step}
                        </span>
                      </div>
                      {index < cocktail.steps.length - 1 && (
                        <div
                          className="h-[0.5px] ml-[52px]"
                          style={{ backgroundColor: 'var(--separator)' }}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ストーリータブ */}
            <div 
              style={{ 
                width: '50%', 
                flexShrink: 0,
                height: '100%',
                overflowY: 'auto',
                paddingLeft: 'max(16px, env(safe-area-inset-left, 16px))',
                paddingRight: 'max(16px, env(safe-area-inset-right, 16px))',
                paddingTop: '16px',
                paddingBottom: 'max(16px, env(safe-area-inset-bottom, 16px))',
              }}
            >
              {/* カクテル言葉 */}
              {cocktail.words && (
                <div className="mb-6">
                  <h3
                    className="text-[13px] font-semibold uppercase tracking-wide mb-2"
                    style={{ color: 'var(--text-tertiary)' }}
                  >
                    カクテル言葉
                  </h3>
                  <div
                    className="rounded-xl p-4"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                  >
                    <p
                      className="text-[17px] leading-relaxed whitespace-pre-line"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cocktail.words}
                    </p>
                  </div>
                </div>
              )}

              {/* ストーリー */}
              {cocktail.story && (
                <div className="mb-6">
                  <h3
                    className="text-[13px] font-semibold uppercase tracking-wide mb-2"
                    style={{ color: 'var(--text-tertiary)' }}
                  >
                    ストーリー
                  </h3>
                  <div
                    className="rounded-xl p-4"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                  >
                    <p
                      className="text-[17px] leading-relaxed whitespace-pre-line"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cocktail.story}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

