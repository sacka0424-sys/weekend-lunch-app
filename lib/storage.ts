'use client';

export type FridgeItem = {
  id: string;
  name: string;
  amount?: string;
};

export type ShoppingItem = {
  id: string;
  name: string;
  checked: boolean;
};

const FRIDGE_KEY = 'weekend-lunch.fridge-items';
const SHOPPING_KEY = 'weekend-lunch.shopping-items';
const SELECTED_MENU_KEY = 'weekend-lunch.selected-menu';

const canUseStorage = () => typeof window !== 'undefined' && Boolean(window.localStorage);

const readJson = <T>(key: string, fallback: T): T => {
  if (!canUseStorage()) return fallback;

  const raw = window.localStorage.getItem(key);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

const writeJson = <T>(key: string, value: T) => {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const getFridgeItems = () => readJson<FridgeItem[]>(FRIDGE_KEY, []);

export const saveFridgeItems = (items: FridgeItem[]) => writeJson(FRIDGE_KEY, items);

export const getShoppingItems = () => readJson<ShoppingItem[]>(SHOPPING_KEY, []);

export const saveShoppingItems = (items: ShoppingItem[]) => writeJson(SHOPPING_KEY, items);

export const saveShoppingList = (names: string[]) => {
  const uniqueNames = Array.from(new Set(names.filter(Boolean)));
  const items = uniqueNames.map((name) => ({ id: crypto.randomUUID(), name, checked: false }));
  saveShoppingItems(items);
};

export const getSelectedMenuName = () => readJson<string>(SELECTED_MENU_KEY, '');

export const saveSelectedMenuName = (name: string) => writeJson(SELECTED_MENU_KEY, name);
