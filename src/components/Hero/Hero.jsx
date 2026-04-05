import React from "react";
import { motion } from "framer-motion";
import { useApp } from "../../context/AppContext";

// Floating food emoji for decoration
function FloatingEmoji({ emoji, style }) {
  return (
    <motion.span
      animate={{ y: [0, -16, 0], rotate: [0, 10, -10, 0] }}
      transition={{ duration: 4 + Math.random() * 2, repeat: Infinity, ease: "easeInOut" }}
      className="absolute text-5xl select-none pointer-events-none opacity-80"
      style={style}
    >
      {emoji}
    </motion.span>
  );
}

const floatingItems = [
  { emoji: "🥟", style: { top: "18%", left: "8%", fontSize: "3rem" } },
  { emoji: "🥤", style: { top: "60%", left: "5%", fontSize: "2.5rem" } },
  { emoji: "🍟", style: { top: "22%", right: "10%", fontSize: "3.5rem" } },
  { emoji: "🥪", style: { bottom: "20%", right: "7%", fontSize: "2.8rem" } },
  { emoji: "🌮", style: { top: "75%", left: "15%", fontSize: "2.2rem" } },
  { emoji: "🍉", style: { top: "10%", right: "25%", fontSize: "2rem" } },
];

// ─── Hero Section ──────────────────────────────────────────────────────────
export default function Hero() {
  const { setCartOpen } = useApp();

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #fff8ed 0%, #ffecd6 50%, #ffe0b8 100%)",
      }}
    >
      {/* Dark mode overlay */}
      <div className="dark:block hidden absolute inset-0" style={{ background: "linear-gradient(135deg, #1a1208 0%, #261a0a 100%)" }} />

      {/* Decorative circles */}
      <motion.div
        animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #ff7e07, transparent)" }}
      />
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute -bottom-32 -left-20 w-80 h-80 rounded-full opacity-15"
        style={{ background: "radial-gradient(circle, #ffb347, transparent)" }}
      />

      {/* Floating food emojis */}
      {floatingItems.map((f, i) => (
        <FloatingEmoji key={i} emoji={f.emoji} style={f.style} />
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-24 pb-12 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left – Text */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            {/* Badge */}
            <motion.div variants={item} className="inline-flex items-center gap-2 mb-6">
              <span
                className="px-4 py-1.5 rounded-full text-sm font-medium text-white"
                style={{ background: "#ff7e07" }}
              >
                📍 Free Delivery within 2km
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="font-display font-black text-5xl md:text-6xl lg:text-7xl leading-tight dark:text-white"
            >
              Taste the{" "}
              <span style={{ color: "#ff7e07" }}>Homemade</span>
              <br />
              Love in Every
              <br />
              <span
                style={{
                  background: "linear-gradient(90deg, #ff7e07, #ff4757)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Bite 🤤
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={item}
              className="mt-6 text-lg text-gray-600 dark:text-gray-300 max-w-md mx-auto lg:mx-0 leading-relaxed"
            >
              Fresh momos, juices, sandwiches & snacks — made with love at home
              and delivered right to your door. 100% natural, 100% delicious.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={item}
              className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#products"
                whileHover={{ scale: 1.05, boxShadow: "0 12px 40px rgba(255,126,7,0.4)" }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-full text-white font-semibold text-lg shadow-lg transition-all"
                style={{ background: "linear-gradient(135deg, #ff7e07, #e85f02)" }}
              >
                Order Now 🍽️
              </motion.a>
              <motion.a
                href="#categories"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-full font-semibold text-lg border-2 dark:text-white dark:border-gray-400 transition-all"
                style={{ borderColor: "#ff7e07", color: "#ff7e07" }}
              >
                Browse Menu
              </motion.a>
            </motion.div>

            {/* Stats */}
            <motion.div
              variants={item}
              className="mt-12 flex items-center gap-8 justify-center lg:justify-start"
            >
              {[
                { num: "500+", label: "Happy Customers" },
                { num: "12+", label: "Menu Items" },
                { num: "4.9★", label: "Avg Rating" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <div className="font-display font-bold text-2xl" style={{ color: "#ff7e07" }}>
                    {s.num}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right – Hero illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.3 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative">
              {/* Main plate */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-80 h-80 rounded-full flex items-center justify-center"
                style={{
                  background: "linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,200,100,0.3))",
                  border: "3px solid rgba(255,126,7,0.3)",
                  backdropFilter: "blur(10px)",
                  boxShadow: "0 30px 80px rgba(255,126,7,0.25)",
                }}
              >
                <span style={{ fontSize: "9rem" }}>🍱</span>
              </motion.div>

              {/* Orbiting badges */}
              {[
                { emoji: "🥟", angle: 0, label: "Momos" },
                { emoji: "🥤", angle: 120, label: "Juice" },
                { emoji: "🥪", angle: 240, label: "Sandwich" },
              ].map((o, i) => {
                const rad = (o.angle * Math.PI) / 180;
                const r = 175;
                return (
                  <motion.div
                    key={o.label}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.15 }}
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: `translate(calc(-50% + ${r * Math.cos(rad - Math.PI / 2)}px), calc(-50% + ${r * Math.sin(rad - Math.PI / 2)}px))`,
                    }}
                  >
                    <motion.div
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
                      className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center gap-1 shadow-lg"
                      style={{ background: "rgba(255,255,255,0.9)", border: "2px solid rgba(255,126,7,0.2)" }}
                    >
                      <span className="text-2xl">{o.emoji}</span>
                      <span className="text-xs font-medium text-gray-700">{o.label}</span>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-gray-400 dark:text-gray-500">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 rounded-full border-2 border-gray-300 dark:border-gray-600 flex justify-center pt-2"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
