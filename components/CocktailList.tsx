'use client';

import { Category, Cocktail } from '@/types';

interface CocktailListProps {
  categories: Category[];
  onCocktailClick: (cocktail: Cocktail, category: Category) => void;
}

export function CocktailList({ categories, onCocktailClick }: CocktailListProps) {
  return (
    <>
      {categories.map((category) => (
        <section key={category.id} className="mb-6">
          <div className="section-header">{category.name}</div>
          {category.note && (
            <p
              className="text-[13px] px-4"
              style={{ color: 'var(--text-tertiary)', marginTop: -4, paddingBottom: 8 }}
            >
              {category.note}
            </p>
          )}
          <div className="list-section">
            {category.cocktails.map((cocktail, index) => (
              <div key={cocktail.id}>
                <button
                  onClick={() => onCocktailClick(cocktail, category)}
                  className="list-item w-full text-left"
                >
                  <div
                    className="w-11 h-11 rounded-lg overflow-hidden flex-shrink-0 mr-3"
                    style={{ backgroundColor: 'var(--bg-tertiary)' }}
                  >
                    {cocktail.image ? (
                      <img
                        src={`/images/list/${cocktail.image}`}
                        alt={cocktail.name}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div
                        className="w-full h-full flex items-center justify-center text-[17px] font-semibold"
                        style={{ color: 'var(--text-tertiary)' }}
                        aria-hidden="true"
                      >
                        {cocktail.name.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-[17px] font-normal truncate"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cocktail.name}
                    </p>
                    <p
                      className="text-[15px] truncate"
                      style={{ color: 'var(--text-tertiary)' }}
                    >
                      {category.name}
                    </p>
                  </div>
                  <svg
                    className="w-4 h-4 flex-shrink-0 ml-2"
                    style={{ color: 'var(--text-tertiary)' }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
                {index < category.cocktails.length - 1 && (
                  <div className="list-separator" />
                )}
              </div>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}



