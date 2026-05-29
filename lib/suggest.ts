import { Menu, menus } from './menus';
import type { FridgeItem } from './storage';

export type SuggestedMenu = Menu & {
  availableIngredients: string[];
  missingIngredients: string[];
  matchCount: number;
  totalScore: number;
};

const normalize = (value: string) => value.trim().toLowerCase().replace(/\s+/g, '');

const hasIngredient = (ingredient: string, fridgeNames: string[]) => {
  const normalizedIngredient = normalize(ingredient);
  return fridgeNames.some((fridgeName) => {
    const normalizedFridgeName = normalize(fridgeName);
    return (
      normalizedFridgeName === normalizedIngredient ||
      normalizedFridgeName.includes(normalizedIngredient) ||
      normalizedIngredient.includes(normalizedFridgeName)
    );
  });
};

export const suggestMenus = (fridgeItems: FridgeItem[], limit = 3): SuggestedMenu[] => {
  const fridgeNames = fridgeItems.map((item) => item.name).filter(Boolean);

  return menus
    .map((menu) => {
      const availableIngredients = menu.ingredients.filter((ingredient) => hasIngredient(ingredient, fridgeNames));
      const missingIngredients = menu.ingredients.filter((ingredient) => !hasIngredient(ingredient, fridgeNames));
      const matchCount = availableIngredients.length;
      const timeBonus = menu.timeMinutes <= 30 ? 4 : 0;
      const totalScore =
        matchCount * 12 -
        missingIngredients.length * 7 +
        timeBonus +
        menu.cheapness * 3 +
        menu.fullness * 3 +
        menu.kidFriendly * 3;

      return {
        ...menu,
        availableIngredients,
        missingIngredients,
        matchCount,
        totalScore,
      };
    })
    .sort((a, b) => {
      if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
      if (b.matchCount !== a.matchCount) return b.matchCount - a.matchCount;
      if (a.missingIngredients.length !== b.missingIngredients.length) {
        return a.missingIngredients.length - b.missingIngredients.length;
      }
      return a.timeMinutes - b.timeMinutes;
    })
    .slice(0, limit);
};
