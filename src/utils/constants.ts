// import type { Category } from "../types";
export const CATEGORIES = ["food", "clothing", "electronics"] as const;
export const CATEGORIES_LABELS = { food: "Еда", clothing: "Одежда", electronics: "Электроника" } as const;
export const API_URL = "http://localhost:3001";
export const ITEMS_PER_PAGE = 10;
export const STORAGE_KEYS = { AUTH: "auth_user", CART: "cart_items"} as const;
