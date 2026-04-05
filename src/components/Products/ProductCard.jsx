import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

// ─── Product Card ──────────────────────────────────────────────────────────
export default function ProductCard({ product, index }) {
  const { addToCart } = useApp();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    toast.success(`${product.name} added to cart! 🛒`, {
      style: { background: "#1a1a1a", color: "#fff", borderRadius: "12px" },
      iconTheme: { primary: "#ff7e07", secondary: "#fff" },
    });
    setTimeout(() => setAdded(false), 1500);
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -8 }}
      className="food-card group relative bg-white dark:bg-gray-800 rounded-2xl border border-orange-50 dark:border-gray-700 overflow-hidden cursor-pointer transition-all duration-300"
    >
      {/* Badge */}
      {product.badge && (
        <div
          className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full text-xs font-semibold text-white"
          style={{ background: product.color }}
        >
          {product.badge}
        </div>
      )}

      {/* Discount badge */}
      {discount && (
        <div className="absolute top-3 right-3 z-10 px-2 py-1 rounded-full text-xs font-bold text-white bg-red-500">
          -{discount}%
        </div>
      )}

      {/* Emoji / image area */}
      <div
        className="h-44 flex items-center justify-center relative overflow-hidden"
        style={{ background: product.bg }}
      >
        <motion.span
          whileHover={{ scale: 1.2, rotate: 10 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="text-8xl select-none"
        >
          {product.emoji}
        </motion.span>

        {/* Subtle texture rings */}
        <div
          className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full opacity-20"
          style={{ background: product.color }}
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-display font-bold text-base dark:text-white leading-snug">
          {product.name}
        </h3>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mt-2">
          <span className="text-yellow-400 text-sm">★</span>
          <span className="text-sm font-medium dark:text-gray-300">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between mt-3">
          <div>
            <span className="font-bold text-xl" style={{ color: "#ff7e07" }}>
              ₹{product.price}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-gray-400 line-through ml-1.5">
                ₹{product.originalPrice}
              </span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAdd}
            className="relative w-10 h-10 rounded-full flex items-center justify-center text-white font-bold transition-all duration-200 overflow-hidden"
            style={{ background: added ? "#3d9d3d" : "#ff7e07" }}
          >
            <AnimatePresence mode="wait">
              {added ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  className="text-base"
                >
                  ✓
                </motion.span>
              ) : (
                <motion.span
                  key="plus"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="text-xl leading-none"
                >
                  +
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
