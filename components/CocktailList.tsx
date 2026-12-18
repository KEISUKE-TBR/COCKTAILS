'use client';

import { Category, Cocktail, Method } from '@/types';
import { summarize } from '@/utils/recipe';

// 一覧でひと目で見分けるための略号
const METHOD: Record<Method, { short: string; full: string }> = {
  build: { short: 'ビ', full: 'ビルド' },
  shake: { short: 'シェ', full: 'シェーク' },
  stir: { short: 'ス', full: 'ステア' },
  throw: { short: 'スロ', full: 'スローイング' },
};

interface CocktailListProps {
  categories: Category[];
  onCocktailClick: (cocktail: Cocktail, category: Category) => void;
}

export function CocktailList({ categories, onCocktailClick }: CocktailListProps) {
  return (
    <>
      {categories.map((category) => (
        <section
          key={category.id}
          id={`cat-${category.id}`}
          className="sec"
          aria-labelledby={`cat-title-${category.id}`}
        >
          <div className="sec__head">
            {category.en && (
              <span className="sec__en" aria-hidden="true">
                {category.en}
              </span>
            )}
            <h2 className="sec__title" id={`cat-title-${category.id}`}>
              {category.name}
            </h2>
            <span className="sec__count">{category.cocktails.length}品</span>
          </div>
          {category.note && <p className="sec__note">{category.note}</p>}
          <ul className="card">
            {category.cocktails.map((cocktail) => (
              <li key={cocktail.id}>
                <button
                  type="button"
                  className="row"
                  onClick={() => onCocktailClick(cocktail, category)}
                >
                  <span className="row__thumb">
                    {cocktail.image ? (
                      <img
                        src={`/images/list/${cocktail.image}`}
                        alt=""
                        width={44}
                        height={44}
                        loading="lazy"
                      />
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M4.5 4h15L12 12.5 4.5 4zM12 12.5V20M8 20h8" />
                      </svg>
                    )}
                  </span>
                  <span className="row__body">
                    <span className="row__name">{cocktail.name}</span>
                    {summarize(cocktail) && (
                      <span className="row__sub">{summarize(cocktail)}</span>
                    )}
                  </span>
                  {cocktail.method && (
                    <span className={`row__method row__method--${cocktail.method}`}>
                      <span aria-hidden="true">{METHOD[cocktail.method].short}</span>
                      <span className="sr-only">{METHOD[cocktail.method].full}</span>
                    </span>
                  )}
                  <svg className="row__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
