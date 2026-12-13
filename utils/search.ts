import { Category, Cocktail } from '@/types';
import { expandAbbreviations } from '@/utils/recipe';

// 表記ゆれを吸収する：全角半角、ひらがな/カタカナ、ウィ/ウイ、長音、空白と中黒
export function normalize(text: string): string {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[ぁ-ゖ]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))
    .replace(/ウィ/g, 'ウイ')
    .replace(/[ー\s・]/g, '');
}

// 名前・材料・グラス・カテゴリをまとめた検索対象の文字列
function haystack(cocktail: Cocktail, category: Category): string {
  const steps = cocktail.steps.join(' ');
  return normalize(
    [
      cocktail.name,
      cocktail.id,
      cocktail.glass,
      category.name,
      category.en ?? '',
      steps,
      expandAbbreviations(steps),
    ].join(' ')
  );
}

export function filterCocktails(categories: Category[], query: string): Category[] {
  const q = normalize(query);
  if (!q) return categories;

  return categories
    .map((cat) => ({
      ...cat,
      cocktails: cat.cocktails.filter((c) => haystack(c, cat).includes(q)),
    }))
    .filter((cat) => cat.cocktails.length > 0);
}
