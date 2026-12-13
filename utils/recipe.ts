import { Cocktail } from '@/types';

// レシピで使う略語と、その元の言葉（表示と検索の両方で使う）
const ABBREVIATIONS: Array<[RegExp, string]> = [
  [/GFJ/g, 'グレープフルーツ'],
  [/OJ/g, 'オレンジ'],
  [/トマJ/g, 'トマト'],
  [/ブルキュラ/g, 'ブルーキュラソー'],
  [/ソコ/g, 'サザンカンフォート'],
  [/カリブ/g, 'シロップ'],
  [/コールドブリューコンセントレート/g, 'コールドブリュー'],
  [/CB/g, 'コールドブリュー'],
  [/ジンジャーup/g, 'ジンジャーエールup'],
  [/J(?=[\s：:]|$)/g, ''],
];

export function expandAbbreviations(text: string): string {
  return ABBREVIATIONS.reduce((s, [from, to]) => s.replace(from, to), text);
}

// 「ジン 30ml」「トニックup」のように、材料と分量だけで終わる手順を分ける
const QUANTITY = /^(.+?)[\s：:]*(\d+(?:\.\d+)?\s?(?:ml|g|dash|drops?|pinch|tsp)|up)$/i;

export function splitStep(step: string): { name: string; qty?: string } {
  const m = step.trim().match(QUANTITY);
  if (!m) return { name: step };
  return { name: m[1].trim(), qty: m[2].replace(/\s+/g, '') };
}

// 一覧の2行目に出す主な材料（甘味・香りづけなどの脇役は省く）
const MINOR = /シロップ|ビターズ|bitters|タバスコ|胡椒|ミント|ジャム|^水$|^ルジン$/i;
const LEADING = /^(.+?)[\s：:]*(?:\d+(?:\.\d+)?\s?(?:ml|g)|up)(?=$|[\s（(])/i;

export function summarize(cocktail: Cocktail): string {
  if (cocktail.sub !== undefined) return cocktail.sub;

  const names: string[] = [];
  for (const step of cocktail.steps) {
    const m = expandAbbreviations(step).trim().match(LEADING);
    if (!m) continue;
    const name = m[1].replace(/（.*?）/g, '').trim();
    if (!name || MINOR.test(name) || names.includes(name)) continue;
    names.push(name);
  }
  if (names.length > 0) return names.slice(0, 4).join('・');
  return cocktail.steps.slice(0, 2).join('・');
}
