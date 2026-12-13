export interface Cocktail {
  id: string;
  name: string;
  image?: string; // 画像がない品はプレースホルダー表示
  glass: string;
  steps: string[];
  story?: string; // カクテルストーリー（オプショナル）
  words?: string; // カクテル言葉（オプショナル）
}

export interface Category {
  id: string;
  name: string;
  note?: string; // 見出しの下に出す補足（任意）
  cocktails: Cocktail[];
}

export interface CocktailsData {
  categories: Category[];
}



