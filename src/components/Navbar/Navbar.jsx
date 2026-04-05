import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import Badge from "@mui/material/Badge";

// ─── Navbar Component ──────────────────────────────────────────────────────
export default function Navbar() {
  const { cartCount, setCartOpen, setAuthOpen, user, logout, darkMode, setDarkMode } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Menu", href: "#products" },
    { label: "Categories", href: "#categories" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#footer" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass shadow-lg py-2"
            : "bg-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#hero"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-2"
          >
            <span className="text-2xl">🍟</span>
            <span
              className="font-display font-bold text-xl"
              style={{ color: "#ff7e07" }}
            >
              SnackShop
            </span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                whileHover={{ y: -2, color: "#ff7e07" }}
                className="font-body font-medium text-sm dark:text-gray-200 transition-colors duration-200 hover:text-brand-500"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Dark mode toggle */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setDarkMode(!darkMode)}
              className="w-9 h-9 rounded-full flex items-center justify-center glass text-lg"
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </motion.button>

            {/* Auth */}
            {user ? (
              <div className="flex items-center gap-2">
                <span className="hidden md:block text-sm font-medium dark:text-gray-200">
                  Hi, {user.name}
                </span>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={logout}
                  className="text-sm px-3 py-1 rounded-full border border-gray-300 dark:border-gray-600 dark:text-gray-200 hover:border-brand-500 transition"
                >
                  Logout
                </motion.button>
              </div>
            ) : (
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setAuthOpen(true)}
                className="text-sm px-4 py-2 rounded-full text-white font-medium"
                style={{ background: "#ff7e07" }}
              >
                Login
              </motion.button>
            )}

            {/* Cart */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setCartOpen(true)}
              className="w-10 h-10 rounded-full flex items-center justify-center glass relative"
              aria-label="Open cart"
            >
              <Badge
                badgeContent={cartCount}
                color="error"
                sx={{ "& .MuiBadge-badge": { fontSize: "10px", minWidth: "18px", height: "18px" } }}
              >
                <span className="text-xl">🛒</span>
              </Badge>
            </motion.button>

            {/* Hamburger */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
            >
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  animate={{
                    rotate: menuOpen ? (i === 0 ? 45 : i === 2 ? -45 : 0) : 0,
                    y: menuOpen ? (i === 0 ? 8 : i === 2 ? -8 : 0) : 0,
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                  className="block h-0.5 w-6 rounded-full"
                  style={{ background: "#ff7e07" }}
                />
              ))}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed inset-y-0 right-0 w-72 z-40 glass shadow-2xl flex flex-col pt-24 px-8 gap-6"
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setMenuOpen(false)}
                className="text-xl font-display font-bold dark:text-white hover:text-brand-500 transition-colors"
              >
                {link.label}
              </motion.a>
            ))}
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              {!user && (
                <button
                  onClick={() => { setAuthOpen(true); setMenuOpen(false); }}
                  className="w-full py-3 rounded-full text-white font-medium"
                  style={{ background: "#ff7e07" }}
                >
                  Login / Sign Up
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-30 bg-black/40 md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
