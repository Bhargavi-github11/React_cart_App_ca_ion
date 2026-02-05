import React, { createContext, useState } from 'react';

const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartList, setCartList] = useState([]);

  const addToCart = (item) => {
    setCartList((prevCartList) => [...prevCartList, item]);
  };

  const removeFromCart = (id) => {
    setCartList((prevCartList) => prevCartList.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    setCartList([]);
  };

  return (
    <CartContext.Provider value={{ cartList, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export { CartContext, CartProvider };