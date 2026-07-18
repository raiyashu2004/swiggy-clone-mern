/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext) || {};

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [restaurant, setRestaurant] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [conflictModal, setConflictModal] = useState({ open: false, pendingItem: null, pendingRestaurant: null });
  const [appliedCoupon, setAppliedCoupon] = useState(null);

  useEffect(() => {
    const savedCart = localStorage.getItem('swiggy_cart') || localStorage.getItem('foodexpress_cart');
    const savedRest = localStorage.getItem('swiggy_cart_rest') || localStorage.getItem('foodexpress_cart_rest');
    if (savedCart && savedRest) {
      try {
        setItems(JSON.parse(savedCart));
        setRestaurant(JSON.parse(savedRest));
      } catch (e) {
        clearStorage();
      }
    }
  }, []);

  const clearStorage = () => {
    ['swiggy_cart', 'swiggy_cart_rest', 'foodexpress_cart', 'foodexpress_cart_rest'].forEach(k => localStorage.removeItem(k));
  };

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem('swiggy_cart', JSON.stringify(items));
      localStorage.setItem('swiggy_cart_rest', JSON.stringify(restaurant));
    } else {
      clearStorage();
      setRestaurant(null);
      setAppliedCoupon(null);
    }
  }, [items, restaurant]);

  const addToCart = (item, currentRestaurant) => {
    if (items.length > 0 && restaurant && restaurant._id !== currentRestaurant._id) {
      return setConflictModal({ open: true, pendingItem: item, pendingRestaurant: currentRestaurant });
    }
    if (!restaurant) setRestaurant(currentRestaurant);
    setItems(prev => {
      const idx = prev.findIndex(i => i.menuItemId === item._id);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx].quantity += 1;
        return updated;
      }
      return [...prev, { menuItemId: item._id, name: item.name, price: item.price, quantity: 1, isVeg: item.isVeg, imageUrl: item.imageUrl }];
    });
  };

  const confirmReplaceCart = () => {
    const { pendingItem, pendingRestaurant } = conflictModal;
    setRestaurant(pendingRestaurant);
    setItems([{ menuItemId: pendingItem._id, name: pendingItem.name, price: pendingItem.price, quantity: 1, isVeg: pendingItem.isVeg, imageUrl: pendingItem.imageUrl }]);
    setConflictModal({ open: false, pendingItem: null, pendingRestaurant: null });
  };

  const cancelReplaceCart = () => setConflictModal({ open: false, pendingItem: null, pendingRestaurant: null });

  const updateQuantity = (id, delta) => {
    setItems(prev => prev.map(i => i.menuItemId === id ? (i.quantity + delta > 0 ? { ...i, quantity: i.quantity + delta } : null) : i).filter(Boolean));
  };

  const clearCart = () => {
    setItems([]);
    setRestaurant(null);
    setAppliedCoupon(null);
    clearStorage();
  };

  const itemTotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const applyPromoCode = (code) => {
    if (!code) return { success: false, message: 'Please enter a coupon code' };
    const cleanCode = code.toUpperCase().trim();
    if (cleanCode === 'SWIGGYIT') {
      if (itemTotal < 349) return { success: false, message: 'Minimum order value ₹349 required for SWIGGYIT coupon.' };
      const discount = Math.min(125, Math.round(itemTotal * 0.25));
      setAppliedCoupon({ code: cleanCode, discount });
      return { success: true, message: `Coupon applied! ₹${discount} savings added.` };
    }
    if (cleanCode === 'WELCOME50') {
      setAppliedCoupon({ code: cleanCode, discount: 50 });
      return { success: true, message: 'Flat ₹50 welcome discount applied!' };
    }
    return { success: false, message: 'Invalid coupon code.' };
  };

  const deliveryFee = itemTotal === 0 ? 0 : itemTotal >= 399 ? 0 : 40;
  const taxes = Math.round(itemTotal * 0.05);
  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const totalAmount = Math.max(0, itemTotal + deliveryFee + taxes - discountAmount);
  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items, restaurant, addToCart, updateQuantity, clearCart, itemTotal, deliveryFee, taxes, discountAmount,
        totalAmount, totalQuantity, isCartOpen, openCart: () => setIsCartOpen(true), closeCart: () => setIsCartOpen(false),
        toggleCart: () => setIsCartOpen(prev => !prev), conflictModal, confirmReplaceCart, cancelReplaceCart, appliedCoupon, applyPromoCode
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
