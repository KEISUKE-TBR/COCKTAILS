'use client';

import { useEffect, useState } from 'react';

// 画面の上のほうに来ているカテゴリの id を返す
export function useActiveSection(ids: string[], offset = 130): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  const key = ids.join(',');

  useEffect(() => {
    const list = key ? key.split(',') : [];
    let frame = 0;

    const update = () => {
      frame = 0;
      // シートを開いている間は body が固定されて位置が測れないので、現在地を動かさない
      if (document.body.style.position === 'fixed') return;
      let current = list[0] ?? null;
      for (const id of list) {
        const el = document.getElementById(`cat-${id}`);
        if (el && el.getBoundingClientRect().top - offset <= 1) current = id;
      }
      // いちばん下まで来たら最後のカテゴリ
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        current = list[list.length - 1] ?? current;
      }
      setActive(current);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [key, offset]);

  return active;
}
