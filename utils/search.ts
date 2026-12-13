import { Category } from '@/types';

export function filterCocktails(categories: Category[], query: string): Category[] {
  if (!query.trim()) return categories;
  
  const lowerQuery = query.toLowerCase();
  return categories
    .map(cat => ({
      ...cat,
      cocktails: cat.cocktails.filter(
        cocktail => 
          cocktail.name.toLowerCase().includes(lowerQuery) || 
          cocktail.id.toLowerCase().includes(lowerQuery)
      )
    }))
    .filter(cat => cat.cocktails.length > 0);
}



