'use client';

import { useState, useEffect } from 'react';

// 既定は端末の設定に従う（CSS側で処理）。切り替えたときだけ html に .dark / .light を付けて保存する
export function useTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    setIsDark(stored ? stored === 'dark' : media.matches);

    // 手動で選んでいない間は、端末の設定が変わったら追従する
    const onChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) setIsDark(e.matches);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    const root = document.documentElement;
    root.classList.toggle('dark', next);
    root.classList.toggle('light', !next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return { isDark, toggleTheme };
}
