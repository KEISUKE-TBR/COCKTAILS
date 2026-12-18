export type Method = 'build' | 'shake' | 'stir' | 'throw';

export interface Cocktail {
  id: string;
  name: string;
  image?: string; // 画像がない品はアイコン表示
  glass: string;
  method?: Method; // 作り方。そのまま注ぐだけの品には付けない
  steps: string[];
  sub?: string; // 一覧の2行目。無ければ手順から主な材料を拾う
  story?: string; // カクテルストーリー（任意）
  words?: string; // カクテル言葉（任意）
}

export interface Category {
  id: string;
  name: string;
  en?: string; // 見出しの後ろに薄く出す英字（装飾）
  note?: string; // 見出しの下に出す補足（任意）
  cocktails: Cocktail[];
}

export interface CocktailsData {
  categories: Category[];
}
