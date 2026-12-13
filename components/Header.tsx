'use client';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchClear: () => void;
  isDark: boolean;
  onThemeToggle: () => void;
}

export function Header({ searchQuery, onSearchChange, onSearchClear, isDark, onThemeToggle }: HeaderProps) {
  return (
    <header 
      className="sticky top-0 z-20 nav-blur safe-top"
      style={{ backgroundColor: isDark ? 'rgba(0,0,0,0.72)' : 'rgba(242,242,247,0.72)' }}
    >
      <div className="max-w-lg mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            カクテルレシピ
          </h1>
          <button
            onClick={onThemeToggle}
            className={`toggle-switch ${isDark ? 'active' : ''}`}
            aria-label="テーマ切り替え"
          />
        </div>
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
            style={{ color: 'var(--text-tertiary)' }}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="検索"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
          {searchQuery && (
            <button
              onClick={onSearchClear}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full flex items-center justify-center"
              style={{
                backgroundColor: 'var(--text-tertiary)',
                minWidth: '44px',
                minHeight: '44px',
                width: '44px',
                height: '44px',
                padding: '8px',
              }}
              aria-label="検索クリア"
            >
              <svg
                className="w-3 h-3 text-white"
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
          )}
        </div>
      </div>
    </header>
  );
}



