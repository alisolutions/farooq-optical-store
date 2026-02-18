import { useState, useEffect, useCallback } from "react";
import type { CartItem, WooProduct } from "./types";

const CART_KEY = "farooq_optical_cart";

function getStoredCart(): CartItem[] {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart-updated"));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(getStoredCart);

  useEffect(() => {
    const handler = () => setItems(getStoredCart());
    window.addEventListener("cart-updated", handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener("cart-updated", handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const addItem = useCallback((product: WooProduct, quantity = 1) => {
    const cart = getStoredCart();
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ product, quantity });
    }
    saveCart(cart);
  }, []);

  const removeItem = useCallback((productId: number) => {
    const cart = getStoredCart().filter((item) => item.product.id !== productId);
    saveCart(cart);
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    const cart = getStoredCart();
    const item = cart.find((i) => i.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        saveCart(cart.filter((i) => i.product.id !== productId));
      } else {
        item.quantity = quantity;
        saveCart(cart);
      }
    }
  }, []);

  const clearCart = useCallback(() => {
    saveCart([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + parseFloat(item.product.price || "0") * item.quantity,
    0
  );

  return { items, addItem, removeItem, updateQuantity, clearCart, totalItems, totalPrice };
}
