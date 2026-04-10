import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const key = `${action.item.id}-${action.item.selectedSize}-${action.item.selectedColor}`;
      const existing = state.cart.find(i => i.key === key);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map(i => i.key === key ? { ...i, qty: i.qty + 1 } : i),
        };
      }
      return { ...state, cart: [...state.cart, { ...action.item, key, qty: 1 }] };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(i => i.key !== action.key) };
    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart.map(i => i.key === action.key ? { ...i, qty: Math.max(1, action.qty) } : i),
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.find(i => i.id === action.item.id);
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter(i => i.id !== action.item.id)
          : [...state.wishlist, action.item],
      };
    }
    case 'SET_TOAST':
      return { ...state, toast: action.message };
    case 'CLEAR_TOAST':
      return { ...state, toast: null };
    default:
      return state;
  }
}

const initialState = { cart: [], wishlist: [], toast: null };

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = (item) => {
    dispatch({ type: 'ADD_TO_CART', item });
    showToast(`"${item.name}" added to cart 🛍️`);
  };
  const removeFromCart = (key) => dispatch({ type: 'REMOVE_FROM_CART', key });
  const updateQty = (key, qty) => dispatch({ type: 'UPDATE_QTY', key, qty });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const toggleWishlist = (item) => {
    const exists = state.wishlist.find(i => i.id === item.id);
    dispatch({ type: 'TOGGLE_WISHLIST', item });
    showToast(exists ? 'Removed from Wishlist' : 'Added to Wishlist 🤍');
  };
  const isWishlisted = (id) => state.wishlist.some(i => i.id === id);

  const showToast = (message) => {
    dispatch({ type: 'SET_TOAST', message });
    setTimeout(() => dispatch({ type: 'CLEAR_TOAST' }), 3000);
  };

  const cartCount = state.cart.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{
      cart: state.cart,
      wishlist: state.wishlist,
      toast: state.toast,
      cartCount,
      cartTotal,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWishlisted,
      showToast,
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
