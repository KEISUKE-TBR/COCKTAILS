'use client';

import { useState, useCallback, useMemo, useRef } from 'react';
import { Cocktail, Category } from '@/types';

// 指を離したあと、勢いでどこまで進むかの見積もり（px/秒 → px）
const DECEL = 0.998;
const project = (velocity: number) => ((velocity / 1000) * DECEL) / (1 - DECEL);

// 端を越えて引いたとき、止めずにゴムのように伸ばす
const RUBBER = 0.55;
const rubberBand = (overshoot: number, dimension: number) =>
  (overshoot * dimension * RUBBER) / (dimension + RUBBER * Math.abs(overshoot));

const CLOSE_MS = 250;

export function useBottomSheet() {
  const [selectedCocktail, setSelectedCocktail] = useState<Cocktail | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [potentialDragStartY, setPotentialDragStartY] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [activeTab, setActiveTab] = useState<'recipe' | 'story'>('recipe');
  const [swipeStartX, setSwipeStartX] = useState(0);
  const [swipeStartY, setSwipeStartY] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const [savedScrollY, setSavedScrollY] = useState(0);
  const [closeMs, setCloseMs] = useState(CLOSE_MS);
  // 指の速さ（px/秒、下向きが正）
  const lastTouch = useRef<{ y: number; t: number } | null>(null);
  const velocity = useRef(0);

  const track = (y: number) => {
    const now = performance.now();
    const last = lastTouch.current;
    if (last && now > last.t) {
      const v = ((y - last.y) / (now - last.t)) * 1000;
      velocity.current = velocity.current * 0.4 + v * 0.6;
    }
    lastTouch.current = { y, t: now };
  };

  // 利用可能なタブのリストを取得
  const availableTabs = useMemo(() => {
    const tabs: Array<'recipe' | 'story'> = ['recipe'];
    if (selectedCocktail?.story || selectedCocktail?.words) {
      tabs.push('story');
    }
    return tabs;
  }, [selectedCocktail]);

  const open = useCallback((cocktail: Cocktail, category: Category) => {
    // 現在のスクロール位置を保存
    const currentScrollY = window.scrollY;
    setSavedScrollY(currentScrollY);
    
    setSelectedCocktail(cocktail);
    setSelectedCategory(category);
    setIsClosing(false);
    setIsFullscreen(false);
    setDragY(0);
    setCloseMs(CLOSE_MS);
    setActiveTab('recipe');
    
    // 背景のスクロールを完全に防止（スクロール位置を保持）
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.top = `-${currentScrollY}px`;
    document.body.style.width = '100%';
  }, []);

  const close = useCallback((ms: number = CLOSE_MS) => {
    const duration = typeof ms === 'number' ? ms : CLOSE_MS;
    setCloseMs(duration);
    setIsClosing(true);
    setTimeout(() => {
      // 背景のスクロールを復元
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      
      // 保存したスクロール位置に復元
      window.scrollTo(0, savedScrollY);
      
      setSelectedCocktail(null);
      setSelectedCategory(null);
      setIsClosing(false);
      setIsFullscreen(false);
      setDragY(0);
    }, duration);
  }, [savedScrollY]);

  // タブ切り替え（左右スワイプ対応）
  const switchTab = useCallback((direction: 'prev' | 'next') => {
    const currentIndex = availableTabs.indexOf(activeTab);
    if (direction === 'next' && currentIndex < availableTabs.length - 1) {
      setActiveTab(availableTabs[currentIndex + 1]);
    } else if (direction === 'prev' && currentIndex > 0) {
      setActiveTab(availableTabs[currentIndex - 1]);
    }
  }, [activeTab, availableTabs]);

  // タブエリアでのスワイプ処理
  const handleTabSwipeStart = useCallback((e: React.TouchEvent) => {
    setSwipeStartX(e.touches[0].clientX);
    setSwipeStartY(e.touches[0].clientY);
    setIsSwiping(true);
  }, []);

  const handleTabSwipeMove = useCallback((e: React.TouchEvent) => {
    if (!isSwiping) return;
    
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = Math.abs(swipeStartX - currentX);
    const deltaY = Math.abs(swipeStartY - currentY);
    
    // 垂直スクロールの場合は、水平スワイプを無効化
    if (deltaY > deltaX * 0.5) {
      return;
    }
    
    // 水平スワイプの場合は、デフォルトのスクロールを防ぐ
    if (deltaX > 10) {
      e.preventDefault();
    }
  }, [isSwiping, swipeStartX, swipeStartY]);

  const handleTabSwipeEnd = useCallback((e: React.TouchEvent) => {
    if (!isSwiping) {
      setIsSwiping(false);
      setSwipeStartX(0);
      setSwipeStartY(0);
      return;
    }
    
    const swipeEndX = e.changedTouches[0].clientX;
    const swipeEndY = e.changedTouches[0].clientY;
    const deltaX = swipeStartX - swipeEndX;
    const deltaY = Math.abs(swipeStartY - swipeEndY);
    const threshold = 50;

    // 水平方向のスワイプのみを検出（垂直スクロールと区別）
    // 水平方向の移動が垂直方向の移動の2倍以上の場合のみタブ切り替え
    if (Math.abs(deltaX) > threshold && Math.abs(deltaX) > deltaY * 2) {
      e.preventDefault();
      if (deltaX > 0) {
        switchTab('next');
      } else {
        switchTab('prev');
      }
    }
    
    setIsSwiping(false);
    setSwipeStartX(0);
    setSwipeStartY(0);
  }, [isSwiping, swipeStartX, swipeStartY, switchTab]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const target = e.target as HTMLElement;
    
    // data-no-drag属性を持つ要素をタッチした場合は、ドラッグを開始しない
    if (target.closest('[data-no-drag="true"]')) {
      return;
    }
    
    const isDragHandle = target.closest('[data-drag="handle"]');
    const isImageArea = target.closest('[data-drag="area"]');
    const isContentArea = target.closest('.panels');
    
    // コンテンツエリアをタッチした場合は、ドラッグを開始しない
    if (isContentArea && !isDragHandle && !isImageArea) {
      return;
    }
    
    const touchY = e.touches[0].clientY;
    velocity.current = 0;
    lastTouch.current = { y: touchY, t: performance.now() };
    
    // ドラッグハンドルの場合は即座にドラッグを開始
    if (isDragHandle) {
      setIsDragging(true);
      setStartY(touchY);
      setPotentialDragStartY(null);
    }
    // 画像エリア（ただしdata-no-drag属性がない要素）の場合は、タッチ位置を記録するだけ
    // 実際にドラッグが開始されるかは、handleTouchMoveで判定
    else if (isImageArea && !target.closest('[data-no-drag="true"]')) {
      setPotentialDragStartY(touchY);
      setIsDragging(false);
    }
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const currentY = e.touches[0].clientY;
    track(currentY);
    
    // 画像エリアでタッチ開始したが、まだドラッグを開始していない場合
    if (potentialDragStartY !== null && !isDragging) {
      const deltaY = currentY - potentialDragStartY;
      // 下方向に10px以上移動した場合のみドラッグを開始
      if (deltaY > 10) {
        setIsDragging(true);
        setStartY(potentialDragStartY);
        setPotentialDragStartY(null);
        setDragY(deltaY);
      }
      // 上方向に移動した場合は、ドラッグを開始しない
      else if (deltaY < -10) {
        setPotentialDragStartY(null);
      }
      return;
    }
    
    // 既にドラッグ中の場合は、通常の処理
    if (!isDragging) return;
    
    const deltaY = currentY - startY;
    
    if (isFullscreen) {
      if (deltaY > 0) {
        setDragY(deltaY);
      } else {
        // 全画面の上端：止めずに少しだけ伸びる
        setDragY(rubberBand(deltaY, window.innerHeight));
      }
    } else {
      if (deltaY > 0) {
        setDragY(deltaY);
      } else if (deltaY < -50) {
        setIsFullscreen(true);
        setIsDragging(false);
        setDragY(0);
        setStartY(0);
        setPotentialDragStartY(null);
      }
    }
  }, [isDragging, isFullscreen, startY, potentialDragStartY]);

  const handleTouchEnd = useCallback(() => {
    // タッチ開始したがドラッグを開始しなかった場合（タップのみ）
    if (potentialDragStartY !== null && !isDragging) {
      setPotentialDragStartY(null);
      return;
    }
    
    if (!isDragging) return;
    
    // 離した位置ではなく、勢いで進んだ先で決める
    const v = velocity.current;
    const landing = dragY + project(v);
    const height = window.innerHeight;

    if (isFullscreen) {
      if (landing > 80) {
        setIsFullscreen(false);
      }
      setDragY(0);
    } else if (landing > height * 0.3 && v >= 0) {
      // 残りの距離を指の速さで割り、閉じる速さへ引き継ぐ
      const remaining = Math.max(height * 0.85 - dragY, 0);
      const ms = v > 0 ? (remaining / v) * 1000 : CLOSE_MS;
      close(Math.min(Math.max(ms, 140), 300));
    } else {
      setDragY(0);
    }
    lastTouch.current = null;
    velocity.current = 0;
    setIsDragging(false);
    setStartY(0);
    setPotentialDragStartY(null);
  }, [isDragging, isFullscreen, dragY, close, potentialDragStartY]);

  return {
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
  };
}

