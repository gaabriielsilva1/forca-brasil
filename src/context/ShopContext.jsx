import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileLoading, setProfileLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem('forcaBrasil_cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const [searchTerm, setSearchTerm] = useState('');

  // Handle Auth Session
  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) fetchProfile(session.user.id);
    });

    // Listen for changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId) => {
    try {
      setProfileLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      setProfile(data);
    } catch (error) {
      console.error('Error fetching profile:', error.message);
    } finally {
      setProfileLoading(false);
    }
  };

  // Fetch products from Supabase
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('name', { ascending: true });

        if (error) throw error;

        // Transform snake_case from DB to camelCase for the app
        const mappedProducts = (data || []).map(p => ({
          ...p,
          subCategory: p.sub_category,
          isControlled: p.is_controlled,
          image: p.images && p.images.length > 0 ? p.images[0] : null,
          isNew: new Date(p.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Ex: Novos nos últimos 7 dias
        }));

        setProducts(mappedProducts);
      } catch (error) {
        console.error('Error fetching products:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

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

  const updateProfile = async (updates) => {
    try {
      if (!user) return;
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id);

      if (error) throw error;
      await fetchProfile(user.id);
    } catch (error) {
      console.error('Error updating profile:', error.message);
    }
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <ShopContext.Provider value={{ 
      products,
      loading,
      profileLoading,
      user,
      profile,
      updateProfile,
      cartItems, 
      adicionarAoCarrinho, 
      removerDoCarrinho, 
      updateQuantity, 
      clearCart,
      cartTotal,
      cartCount,
      searchTerm,
      setSearchTerm,
      logout: () => supabase.auth.signOut()
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopProvider;
