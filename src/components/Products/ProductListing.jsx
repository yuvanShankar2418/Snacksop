import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import { PRODUCTS, CATEGORIES } from "../../data/products";
import ProductCard from "./ProductCard";

// ─── Product Listing with Search & Filter ─────────────────────────────────
export default function ProductListing() {
  const { searchQuery, setSearchQuery, activeCategory, setActiveCategory } = useApp();

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchCat = activeCategory === "all" || p.category === activeCategory;
      const matchSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [searchQuery, activeCategory]);

  return (
    <section id="products" className="py-20 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium text-white mb-4"
            style={{ background: "#ff7e07" }}
          >
            Fresh Daily
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl dark:text-white">
            Our <span style={{ color: "#ff7e07" }}>Menu</span>
          </h2>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row gap-4 mb-10"
        >
          {/* Search */}
          <div className="relative flex-1">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl">🔍</span>
            <input
              type="text"
              placeholder="Search momos, juice, sandwich..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl border-2 border-orange-100 dark:border-gray-700 bg-white dark:bg-gray-800 dark:text-white focus:outline-none focus:border-brand-400 transition-colors text-sm"
              style={{ "--tw-border-opacity": 1 }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg"
              >
                ×
              </button>
            )}
          </div>

          {/* Category filter pills */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat.id)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border-2 transition-all duration-200"
                style={
                  activeCategory === cat.id
                    ? { background: "#ff7e07", color: "white", borderColor: "#ff7e07" }
                    : { background: "transparent", borderColor: "#fed7aa", color: "#9a3412" }
                }
              >
                <span className="text-base">{cat.emoji}</span>
                {cat.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Result count */}
        <motion.p
          key={filtered.length}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-gray-400 mb-6"
        >
          {filtered.length > 0
            ? `Showing ${filtered.length} item${filtered.length > 1 ? "s" : ""}`
            : "No items found"}
          {searchQuery && ` for "${searchQuery}"`}
        </motion.p>

        {/* Product grid */}
        <AnimatePresence mode="wait">
          {filtered.length > 0 ? (
            <motion.div
              key={`${activeCategory}-${searchQuery}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-20 gap-4"
            >
              <span className="text-6xl">🤷</span>
              <p className="text-xl font-display font-bold dark:text-white">
                Nothing found!
              </p>
              <p className="text-gray-400 text-sm">Try a different search or category</p>
              <button
                onClick={() => { setSearchQuery(""); setActiveCategory("all"); }}
                className="mt-2 px-6 py-2 rounded-full text-white text-sm"
                style={{ background: "#ff7e07" }}
              >
                Clear filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
