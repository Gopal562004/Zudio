import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { getCart, addItemToCart, updateCartItem, removeItemFromCart } from "../../mongo/cartServices";
import { toast } from "react-toastify";

const CartDrawerContext = createContext();

export const CartDrawerProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    const token = localStorage.getItem("zudioToken");
    if (!token) {
      setCart({ items: [], totalPrice: 0 });
      return;
    }
    try {
      const data = await getCart();
      const validItems = (data?.items || []).filter((i) => i?.product);
      const totalPrice = validItems.reduce(
        (sum, i) => sum + (i.product?.price || 0) * (i.quantity || 1),
        0
      );
      setCart({ ...data, items: validItems, totalPrice });
    } catch {
      // Keep current cart state on silent refresh error
    }
  }, []);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const openDrawer = () => {
    refreshCart();
    setIsOpen(true);
  };

  const closeDrawer = () => setIsOpen(false);

  const addQuickItem = async (productId, quantity = 1, label = "Item") => {
    const token = localStorage.getItem("zudioToken");
    if (!token) {
      toast.info("Please log in to add items to your cart.");
      return false;
    }
    setLoading(true);
    try {
      await addItemToCart(productId, quantity);
      await refreshCart();
      toast.success(`${label} added to cart`);
      setIsOpen(true);
      return true;
    } catch (error) {
      toast.error(error?.message || "Could not add item to cart.");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;
    try {
      await updateCartItem(itemId, quantity);
      await refreshCart();
    } catch {
      toast.error("Could not update quantity.");
    }
  };

  const removeItem = async (itemId) => {
    try {
      await removeItemFromCart(itemId);
      await refreshCart();
    } catch {
      toast.error("Could not remove item.");
    }
  };

  const itemCount = cart.items.reduce((sum, i) => sum + (i.quantity || 1), 0);

  return (
    <CartDrawerContext.Provider
      value={{
        isOpen,
        openDrawer,
        closeDrawer,
        cart,
        itemCount,
        loading,
        refreshCart,
        addQuickItem,
        updateQuantity,
        removeItem,
      }}
    >
      {children}
    </CartDrawerContext.Provider>
  );
};

export const useCartDrawer = () => useContext(CartDrawerContext);
