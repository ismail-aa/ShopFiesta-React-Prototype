import type { Product } from "./Products";

export interface CartItem {
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  maxQuantity: number;
}

export type CartContextType = {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  checkout: () => void;
  isCartOpen: boolean;
  toggleCart: () => void;
};