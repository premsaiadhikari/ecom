import { createContext, useState } from "react";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [user, setUser] = useState(null);

  const addToCart = (item) => {
    setCartItems((prev) => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: (cartItem.quantity || 1) + 1 }
            : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
    } else {
      setCartItems((prev) =>
        prev.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        )
      );
    }
  };

  const addToWishlist = (item) => {
    setWishlistItems((prev) => {
      const exists = prev.find(wishItem => wishItem.id === item.id);
      if (exists) {
        return prev.filter(wishItem => wishItem.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const removeFromWishlist = (itemId) => {
    setWishlistItems((prev) => prev.filter(item => item.id !== itemId));
  };

  const isInWishlist = (itemId) => {
    return wishlistItems.some(item => item.id === itemId);
  };

  const placeOrder = (orderData) => {
    const newOrder = {
      id: Date.now(),
      items: cartItems,
      totalPrice: orderData.totalPrice,
      paymentStatus: orderData.paymentStatus || "Completed",
      deliveryAddress: orderData.deliveryAddress,
      paymentMethod: orderData.paymentMethod,
      paymentDetails: orderData.paymentDetails || {},
      deliveryDate: orderData.deliveryDate,
      phoneNumber: orderData.phoneNumber,
      date: new Date().toLocaleDateString(),
    };
    setOrders((prev) => [...prev, newOrder]);
    setCartItems([]);
    return newOrder;
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const loginUser = (username) => {
    setUser(username);
  };

  const logoutUser = () => {
    setUser(null);
    setCartItems([]);
    setWishlistItems([]);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      wishlistItems,
      orders,
      user,
      addToCart,
      removeFromCart,
      updateQuantity,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      placeOrder,
      clearCart,
      loginUser,
      logoutUser
    }}>
      {children}
    </CartContext.Provider>
  );
};
