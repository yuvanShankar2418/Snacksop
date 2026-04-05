import React from "react";
import { motion } from "framer-motion";
import { CATEGORIES } from "../../data/products";
import { useApp } from "../../context/AppContext";

const CATEGORY_DETAILS = {
  all:      { desc: "Everything on the menu",       bg: "#fff3e0", color: "#ff7e07" },
  juice:    { desc: "Fresh & cold pressed",          bg: "#fce4ec", color: "#e91e63" },
  momos:    { desc: "Steamed, fried & tandoori",     bg: "#fff8e1", color: "#ff8f00" },
  sandwich: { desc: "Grilled to perfection",         bg: "#e8f5e9", color: "#388e3c" },
  snacks:   { desc: "Crispy bites & chaats",         bg: "#e3f2fd", color: "#1565c0" },
};

// ─── Categories Section ────────────────────────────────────────────────────
export default function Categories() {
  const { activeCategory, setActiveCategory } = useApp();

  return (
    <section id="categories" className="py-20 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium text-white mb-4"
            style={{ background: "#ff7e07" }}
          >
            Browse by Category
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl dark:text-white">
            What are you <span style={{ color: "#ff7e07" }}>craving?</span>
          </h2>
        </motion.div>

        {/* Category cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, i) => {
            const details = CATEGORY_DETAILS[cat.id];
            const isActive = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8, scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setActiveCategory(cat.id);
                  document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative flex flex-col items-center gap-3 p-6 rounded-2xl border-2 transition-all duration-300"
                style={{
                  background: isActive ? details.color : details.bg,
                  borderColor: isActive ? details.color : "transparent",
                  boxShadow: isActive ? `0 12px 40px ${details.color}33` : "none",
                }}
              >
                {isActive && (
                  <motion.div
                    layoutId="category-active"
                    className="absolute inset-0 rounded-2xl"
                    style={{ background: details.color, opacity: 0.12 }}
                  />
                )}
                <motion.span
                  animate={{ rotate: isActive ? [0, -10, 10, 0] : 0 }}
                  transition={{ duration: 0.5 }}
                  className="text-5xl"
                >
                  {cat.emoji}
                </motion.span>
                <div className="text-center">
                  <p
                    className="font-display font-bold text-base"
                    style={{ color: isActive ? "white" : details.color }}
                  >
                    {cat.label}
                  </p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: isActive ? "rgba(255,255,255,0.8)" : "#888" }}
                  >
                    {details.desc}
                  </p>
                </div>
                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-2 h-2 rounded-full bg-white"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
