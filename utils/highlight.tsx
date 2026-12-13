// 検索結果のハイライトユーティリティ

import React from 'react';

export function highlightText(text: string, query: string): React.ReactNode {
  if (!query.trim()) {
    return text;
  }

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => {
        const testRegex = new RegExp(`^${escapedQuery}$`, 'gi');
        return testRegex.test(part) ? (
          <mark
            key={index}
            style={{
              backgroundColor: 'var(--accent)',
              color: 'white',
              padding: '2px 4px',
              borderRadius: '4px',
            }}
          >
            {part}
          </mark>
        ) : (
          <span key={index}>{part}</span>
        );
      })}
    </>
  );
}

