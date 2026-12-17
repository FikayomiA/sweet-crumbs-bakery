import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { PRODUCTS } from '@/data/bakery';
import type { Product } from '@/data/bakery';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  detailedItems: Array<{ product: Product; quantity: number }>;
  totalItems: number;
  subtotal: number;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'sweet-crumbs-cart-v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(PRODUCTS.map((p) => p.id));
    return parsed
      .filter(
        (item): item is CartItem =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as CartItem).productId === 'string' &&
          validIds.has((item as CartItem).productId) &&
          typeof (item as CartItem).quantity === 'number' &&
          Number.isFinite((item as CartItem).quantity)
      )
      .map((item) => ({
        productId: item.productId,
        quantity: Math.max(1, Math.min(99, Math.floor(item.quantity))),
      }));
  } catch {
    return [];
  }
}

interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>(loadInitialCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable (e.g. private browsing) — cart stays in memory.
    }
  }, [items]);

  const addToCart = useCallback((productId: string) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.productId === productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.min(99, item.quantity + 1) }
            : item
        );
      }
      return [...prev, { productId, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setItems((prev) => {
      if (!Number.isFinite(quantity) || quantity < 1) {
        return prev.filter((item) => item.productId !== productId);
      }
      return prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(99, Math.floor(quantity)) }
          : item
      );
    });
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(() => {
    const detailedItems = items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        return product ? { product, quantity: item.quantity } : null;
      })
      .filter((entry): entry is { product: Product; quantity: number } => entry !== null);

    return {
      items,
      detailedItems,
      totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
      subtotal: detailedItems.reduce(
        (sum, entry) => sum + entry.product.price * entry.quantity,
        0
      ),
      addToCart,
      removeFromCart,
      setQuantity,
      clearCart,
    };
  }, [items, addToCart, removeFromCart, setQuantity, clearCart]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
