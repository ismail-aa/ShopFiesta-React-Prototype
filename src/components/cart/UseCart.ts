import { useState } from 'react';
import type { Product } from '../../types/Products';

type CartItem = {
  id: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  maxQuantity: number;
};

export default function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.name);
      const available = product.quantity;

      if (existing) {
        return prev.map(item =>
          item.id === product.name
            ? { ...item, 
                quantity: Math.min(item.quantity + quantity, available),
                maxQuantity: available
              }
            : item
        );
      }

      return [
        ...prev,
        {
          id: product.name,
          name: product.name,
          image: product.image,
          price: product.price,
          quantity: Math.min(quantity, available),
          maxQuantity: available
        }
      ];
    });
    setIsOpen(true);
  };

  const updateQuantity = (id: string, newQuantity: number) => {
    setCart(prev => 
      prev.map(item =>
        item.id === id
          ? { ...item, quantity: Math.min(newQuantity, item.maxQuantity) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const checkout = () => {
    // In real app: API call to update stock
    const purchasedItems = cart.map(item => ({
      name: item.name,
      quantity: item.quantity
    }));
    console.log('Purchased:', purchasedItems);
    setCart([]);
    return purchasedItems;
  };

  return {
    cart,
    isOpen,
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    toggleCart: () => setIsOpen(prev => !prev),
    addToCart,
    updateQuantity,
    removeItem,
    checkout
  };
}