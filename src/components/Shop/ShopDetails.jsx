import React from "react";
import { motion } from "framer-motion";

function InfoCard({ icon, title, body, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(255,126,7,0.12)" }}
      className="p-6 rounded-2xl bg-white dark:bg-gray-800 border border-orange-100 dark:border-gray-700 transition-all duration-300"
    >
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="font-display font-bold text-lg dark:text-white mb-1">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{body}</p>
    </motion.div>
  );
}

// ─── Shop Details Section ──────────────────────────────────────────────────
export default function ShopDetails() {
  return (
    <section id="about" className="py-20 bg-orange-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span
            className="inline-block px-4 py-1 rounded-full text-sm font-medium text-white mb-4"
            style={{ background: "#ff7e07" }}
          >
            About Us
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl dark:text-white">
            Our Little <span style={{ color: "#ff7e07" }}>Snack Corner</span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Lovingly crafted homemade snacks made fresh every day — no preservatives, no shortcuts. Just good food made with heart.
          </p>
        </motion.div>

        {/* Free delivery badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <motion.div
            animate={{ boxShadow: ["0 0 0 0 rgba(255,126,7,0.4)", "0 0 0 20px rgba(255,126,7,0)", "0 0 0 0 rgba(255,126,7,0)"] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-3 px-6 py-3 rounded-full text-white font-semibold text-lg shadow-lg"
            style={{ background: "linear-gradient(135deg, #ff7e07, #e85f02)" }}
          >
            <span className="text-2xl">🛵</span>
            <span>Free Delivery Available Within 2km!</span>
            <span className="text-2xl">📍</span>
          </motion.div>
        </motion.div>

        {/* Info cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <InfoCard
            icon="📍"
            title="Our Location"
            body="Near City Park, Main Bazaar Road, Madurai – 625001, Tamil Nadu"
            delay={0}
          />
          <InfoCard
            icon="🕐"
            title="Open Hours"
            body="Mon – Sat: 10 AM – 9 PM
Sunday: 11 AM – 8 PM
Closed on public holidays"
            delay={0.1}
          />
          <InfoCard
            icon="📞"
            title="Contact Us"
            body="+91 98765 43210
snackshop@gmail.com
WhatsApp orders welcome!"
            delay={0.2}
          />
          <InfoCard
            icon="✨"
            title="Why Choose Us?"
            body="100% homemade • Fresh ingredients • No preservatives • Affordable prices"
            delay={0.3}
          />
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-10 rounded-2xl overflow-hidden border-2 border-orange-100 dark:border-gray-700"
          style={{ height: "200px", background: "linear-gradient(135deg, #fff3e0, #ffe0b2)" }}
        >
          <div className="h-full flex flex-col items-center justify-center gap-3">
            <span className="text-5xl">🗺️</span>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Near City Park, Madurai — We deliver within 2km for FREE!
            </p>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold px-4 py-1.5 rounded-full text-white"
              style={{ background: "#ff7e07" }}
            >
              Open in Maps ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
