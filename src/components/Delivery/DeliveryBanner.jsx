import React from "react";
import { motion } from "framer-motion";

const steps = [
  { emoji: "🛒", label: "Choose Your Snacks" },
  { emoji: "💳", label: "Place & Pay" },
  { emoji: "👩‍🍳", label: "We Cook Fresh" },
  { emoji: "🛵", label: "Delivered to You" },
];

// ─── How it Works + Delivery Banner ───────────────────────────────────────
export default function DeliveryBanner() {
  return (
    <section className="py-20 overflow-hidden" style={{ background: "linear-gradient(135deg, #1a0f00, #2d1800)" }}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white">
            How it <span style={{ color: "#ff7e07" }}>Works</span>
          </h2>
          <p className="mt-3 text-orange-200 opacity-70">
            From your craving to your door in just 4 easy steps
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px opacity-30" style={{ background: "linear-gradient(90deg, transparent, #ff7e07, transparent)" }} />

          {steps.map((step, i) => (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="relative flex flex-col items-center gap-4 text-center"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 10 }}
                className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl relative z-10"
                style={{
                  background: "rgba(255,126,7,0.15)",
                  border: "2px solid rgba(255,126,7,0.3)",
                }}
              >
                {step.emoji}
                <div
                  className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                  style={{ background: "#ff7e07" }}
                >
                  {i + 1}
                </div>
              </motion.div>
              <p className="font-semibold text-white text-sm">{step.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Delivery highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mt-16 rounded-3xl p-8 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(255,126,7,0.2), rgba(232,95,2,0.1))",
            border: "1px solid rgba(255,126,7,0.3)",
          }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            🛵
          </motion.div>
          <h3 className="font-display font-bold text-3xl text-white mb-3">
            Free Delivery Within <span style={{ color: "#ff7e07" }}>2km</span>
          </h3>
          <p className="text-orange-200 opacity-70 max-w-lg mx-auto">
            Live near us? Your order arrives free! Orders beyond 2km attract a nominal delivery fee.
            Minimum order ₹99.
          </p>
          <motion.a
            href="#products"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block mt-6 px-8 py-3 rounded-full font-semibold text-white"
            style={{ background: "#ff7e07" }}
          >
            Order Now – Free Delivery!
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
