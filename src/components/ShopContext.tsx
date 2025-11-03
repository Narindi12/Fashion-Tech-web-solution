import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import type { CartItem, Product } from '../types';
import { products as seed } from '../data/products';

type Ctx = {
  products: Product[];
  wishlist: string[];
  cart: CartItem[];
  addToWishlist: (id: string) => void;
  removeFromWishlist: (id: string) => void;
  addToCart: (id: string, qty?: number, size?: string) => void;
  updateQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
};

const ShopContext = createContext<Ctx | null>(null);

const WISHLIST_KEY = 'mes_wishlist_v1';
const CART_KEY = 'mes_cart_v1';

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(seed);
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]'); } catch { return []; }
  });
  const [cart, setCart] = useState<CartItem[]>(() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
  });

  useEffect(() => { localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }, [cart]);

  const addToWishlist = (id: string) => setWishlist(prev => prev.includes(id) ? prev : [...prev, id]);
  const removeFromWishlist = (id: string) => setWishlist(prev => prev.filter(x => x !== id));

  const addToCart = (id: string, qty = 1, size?: string) => {
    setCart(prev => {
      const exists = prev.find(ci => ci.productId === id && (!size || ci.size === size));
      if (exists) {
        return prev.map(ci => (ci.productId === id && ci.size === size) ? { ...ci, qty: ci.qty + qty } : ci);
      }
      return [...prev, { productId: id, qty, size }];
    });
  };
  const updateQty = (id: string, qty: number) => setCart(prev => prev.map(ci => ci.productId === id ? { ...ci, qty } : ci));
  const removeFromCart = (id: string) => setCart(prev => prev.filter(ci => ci.productId !== id));
  const clearCart = () => setCart([]);

  const value = useMemo(() => ({
    products, wishlist, cart,
    addToWishlist, removeFromWishlist,
    addToCart, updateQty, removeFromCart, clearCart
  }), [products, wishlist, cart]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>
};

export const useShop = () => {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
};
