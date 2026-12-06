import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { cartApi, purchaseApi } from "../services/api";
import { useAuth } from "./AuthContext";

const TAX_RATE = 0.12;

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated, username, openAuthModal } = useAuth();
  const [items, setItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [checkingOut, setCheckingOut] = useState(false);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (product) => {
      setItems((prev) => {
        const existing = prev.find((entry) => entry.name === product.name);
        if (existing) {
          return prev.map((entry) =>
            entry.name === product.name
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });

      // Optionally sync cart additions with UserCartController when signed in.
      if (isAuthenticated && username) {
        cartApi.addItem({ username, item: product.name }).catch(() => {
          // Non-blocking: local cart state remains usable even if backend sync is skipped.
        });
      }

      toast.success(`Added ${product.name} to cart`);
    },
    [isAuthenticated, username]
  );

  const updateQuantity = useCallback((productName, nextQty) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((entry) => entry.name !== productName));
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        entry.name === productName ? { ...entry, quantity: nextQty } : entry
      )
    );
  }, []);

  const removeItem = useCallback((productName) => {
    setItems((prev) => prev.filter((entry) => entry.name !== productName));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const getItemQuantity = useCallback(
    (productName) => {
      const found = items.find((entry) => entry.name === productName);
      return found ? found.quantity : 0;
    },
    [items]
  );

  const itemCount = useMemo(
    () => items.reduce((sum, entry) => sum + entry.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, entry) => sum + Number(entry.price) * entry.quantity, 0),
    [items]
  );

  const tax = useMemo(() => subtotal * TAX_RATE, [subtotal]);
  const total = useMemo(() => Number((subtotal + tax).toFixed(2)), [subtotal, tax]);

  const checkout = useCallback(async () => {
    if (items.length === 0) return false;

    if (!isAuthenticated) {
      setIsOpen(false);
      openAuthModal("login");
      toast.info("Please sign in to complete your checkout.");
      return false;
    }

    setCheckingOut(true);
    try {
      await purchaseApi.checkout({
        username,
        price: total,
      });
      setItems([]);
      setIsOpen(false);
      toast.success(`Order placed! Total: $${total.toFixed(2)}`);
      return true;
    } catch (error) {
      toast.error(error.message || "Checkout failed. Please try again.");
      return false;
    } finally {
      setCheckingOut(false);
    }
  }, [items.length, isAuthenticated, openAuthModal, username, total]);

  const value = useMemo(
    () => ({
      items,
      isOpen,
      checkingOut,
      itemCount,
      subtotal,
      tax,
      taxRate: TAX_RATE,
      total,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
      checkout,
    }),
    [
      items,
      isOpen,
      checkingOut,
      itemCount,
      subtotal,
      tax,
      total,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      getItemQuantity,
      checkout,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
