import React, { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('forcaBrasil_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('forcaBrasil_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const adicionarAoCarrinho = (product) => {
    setCartItems(prev => {
      // Cria um identificador único baseado no ID e no Tamanho
      const productCartId = `${product.id}-${product.size || 'uni'}`;
      
      const existingItem = prev.find(item => item.cartId === productCartId);
      
      if (existingItem) {
        return prev.map(item => 
          item.cartId === productCartId 
            ? { ...item, quantity: item.quantity + (product.quantity || 1) } 
            : item
        );
      }
      
      return [...prev, { ...product, cartId: productCartId, quantity: product.quantity || 1 }];
    });
  };

  const removerDoCarrinho = (cartId) => {
    setCartItems(prev => prev.filter(item => item.cartId !== cartId));
  };

  const updateQuantity = (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(prev => 
      prev.map(item => item.cartId === cartId ? { ...item, quantity: newQuantity } : item)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ShopContext.Provider value={{ 
      cartItems, 
      adicionarAoCarrinho, 
      removerDoCarrinho, 
      updateQuantity, 
      clearCart,
      cartTotal,
      cartCount,
      searchTerm,
      setSearchTerm
    }}>
      {children}
    </ShopContext.Provider>
  );
};
