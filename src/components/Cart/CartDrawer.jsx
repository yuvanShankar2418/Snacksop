import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import PaymentModal from "../Payment/PaymentModal";

function CartItem({ item }) {
  const { incQty, decQty, removeFromCart } = useApp();
  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      className="flex items-center gap-3 py-4 border-b border-gray-100 dark:border-gray-700"
    >
      {/* Emoji */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 text-3xl"
        style={{ background: item.bg }}
      >
        {item.emoji}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm dark:text-white truncate">{item.name}</p>
        <p className="text-xs text-gray-400 mt-0.5">₹{item.price} each</p>
      </div>

      {/* Qty controls */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => decQty(item.id)}
          className="w-7 h-7 rounded-full border border-gray-200 dark:border-gray-600 flex items-center justify-center text-sm font-bold hover:bg-gray-100 dark:hover:bg-gray-700 dark:text-white transition"
        >
          −
        </button>
        <motion.span
          key={item.qty}
          initial={{ scale: 1.4 }}
          animate={{ scale: 1 }}
          className="w-6 text-center font-bold text-sm dark:text-white"
        >
          {item.qty}
        </motion.span>
        <button
          onClick={() => incQty(item.id)}
          className="w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold text-white transition"
          style={{ background: "#ff7e07" }}
        >
          +
        </button>
      </div>

      {/* Subtotal */}
      <div className="text-right ml-2">
        <p className="font-bold text-sm" style={{ color: "#ff7e07" }}>
          ₹{item.price * item.qty}
        </p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-xs text-red-400 hover:text-red-600 transition mt-0.5"
        >
          Remove
        </button>
      </div>
    </motion.div>
  );
}

// ─── Cart Drawer ───────────────────────────────────────────────────────────
export default function CartDrawer() {
  const { cart, cartTotal, cartCount, cartOpen, setCartOpen, clearCart } = useApp();
  const [payOpen, setPayOpen] = useState(false);

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 dark:border-gray-800">
              <div>
                <h2 className="font-display font-bold text-xl dark:text-white">
                  Your Cart 🛒
                </h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  {cartCount} item{cartCount !== 1 ? "s" : ""}
                </p>
              </div>
              <div className="flex items-center gap-3">
                {cart.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-red-400 hover:text-red-600 transition"
                  >
                    Clear all
                  </button>
                )}
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-9 h-9 rounded-full border border-gray-200 dark:border-gray-700 flex items-center justify-center text-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6">
              <AnimatePresence mode="popLayout">
                {cart.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full gap-4 py-20"
                  >
                    <span className="text-6xl">🥺</span>
                    <p className="font-display font-bold text-lg dark:text-white">
                      Your cart is empty
                    </p>
                    <p className="text-gray-400 text-sm">Add some delicious snacks!</p>
                    <button
                      onClick={() => setCartOpen(false)}
                      className="px-6 py-2 rounded-full text-white text-sm"
                      style={{ background: "#ff7e07" }}
                    >
                      Browse Menu
                    </button>
                  </motion.div>
                ) : (
                  cart.map((item) => <CartItem key={item.id} item={item} />)
                )}
              </AnimatePresence>
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-6 py-5 border-t border-gray-100 dark:border-gray-800"
              >
                {/* Delivery notice */}
                <div
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm mb-4"
                  style={{ background: "#fff3e0", color: "#c14306" }}
                >
                  <span>🛵</span>
                  <span className="font-medium">Free delivery within 2km!</span>
                </div>

                {/* Totals */}
                <div className="space-y-1.5 mb-4">
                  <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span>Delivery</span>
                    <span className="text-green-500 font-medium">FREE</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg dark:text-white pt-2 border-t border-gray-100 dark:border-gray-800">
                    <span>Total</span>
                    <span style={{ color: "#ff7e07" }}>₹{cartTotal}</span>
                  </div>
                </div>

                {/* Checkout btn */}
                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(255,126,7,0.35)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => { setCartOpen(false); setPayOpen(true); }}
                  className="w-full py-4 rounded-2xl text-white font-semibold text-lg shadow-lg"
                  style={{ background: "linear-gradient(135deg, #ff7e07, #e85f02)" }}
                >
                  Proceed to Pay ₹{cartTotal} →
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <PaymentModal open={payOpen} onClose={() => setPayOpen(false)} />
    </>
  );
}
