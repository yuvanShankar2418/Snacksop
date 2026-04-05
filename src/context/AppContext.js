import React, { createContext, useContext, useReducer, useState, useEffect } from "react";

// ─── Context ───────────────────────────────────────────────────────────────
const AppContext = createContext(null);

// ─── Cart Reducer ──────────────────────────────────────────────────────────
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const existing = state.find((i) => i.id === action.item.id);
      if (existing) {
        return state.map((i) =>
          i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...state, { ...action.item, qty: 1 }];
    }
    case "REMOVE":
      return state.filter((i) => i.id !== action.id);
    case "INC":
      return state.map((i) =>
        i.id === action.id ? { ...i, qty: i.qty + 1 } : i
      );
    case "DEC":
      return state.map((i) =>
        i.id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i
      );
    case "CLEAR":
      return [];
    default:
      return state;
  }
}

// ─── Provider ─────────────────────────────────────────────────────────────
export function AppProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  // Persist dark mode
  useEffect(() => {
    const saved = localStorage.getItem("snackshop-dark");
    if (saved === "true") setDarkMode(true);
  }, []);

  useEffect(() => {
    localStorage.setItem("snackshop-dark", darkMode);
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const cartTotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const addToCart = (item) => dispatch({ type: "ADD", item });
  const removeFromCart = (id) => dispatch({ type: "REMOVE", id });
  const incQty = (id) => dispatch({ type: "INC", id });
  const decQty = (id) => dispatch({ type: "DEC", id });
  const clearCart = () => dispatch({ type: "CLEAR" });

  // Mock login
  const login = (email, password) => {
    if (!email || !password) throw new Error("Please fill all fields");
    if (password.length < 6) throw new Error("Password must be at least 6 characters");
    setUser({ email, name: email.split("@")[0] });
  };
  const logout = () => setUser(null);

  return (
    <AppContext.Provider
      value={{
        cart, cartTotal, cartCount,
        addToCart, removeFromCart, incQty, decQty, clearCart,
        cartOpen, setCartOpen,
        authOpen, setAuthOpen,
        user, login, logout,
        darkMode, setDarkMode,
        searchQuery, setSearchQuery,
        activeCategory, setActiveCategory,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
};
