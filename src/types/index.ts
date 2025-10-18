export interface Product {
    id: number;
    name: string;
    price: number;
    category: "food" | "clothing" | "electronics";
    description?: string;
    image?: string;
}

export interface User {
    id: number;
    email: string;
    name: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface CartState {
    items: CartItem[];
    isOpen: boolean;
}

export type Category = "food" | "clothing" | "electronics";
export type SortField = "name" | "price";
export type SortOrder = "asc" | "desc";