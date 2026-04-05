import React from "react";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: "📘", label: "Facebook", href: "#" },
  { icon: "📸", label: "Instagram", href: "#" },
  { icon: "🐦", label: "Twitter", href: "#" },
  { icon: "💬", label: "WhatsApp", href: "#" },
];

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "Menu", href: "#products" },
  { label: "Categories", href: "#categories" },
  { label: "About Us", href: "#about" },
];

// ─── Footer ────────────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer
      id="footer"
      className="pt-16 pb-8"
      style={{ background: "linear-gradient(180deg, #1a0f00 0%, #0d0800 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🍟</span>
              <span className="font-display font-bold text-2xl" style={{ color: "#ff7e07" }}>
                SnackShop
              </span>
            </div>
            <p className="text-orange-200 opacity-60 text-sm leading-relaxed">
              Homemade snacks made with love. Fresh ingredients, real flavors — delivered right to your door.
            </p>
            {/* Socials */}
            <div className="flex gap-3 mt-5">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label={s.label}
                  className="w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all"
                  style={{
                    background: "rgba(255,126,7,0.12)",
                    border: "1px solid rgba(255,126,7,0.25)",
                  }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-display font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="text-orange-200 opacity-60 hover:opacity-100 text-sm transition-opacity hover:text-orange-400"
                  >
                    → {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-display font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              {[
                { icon: "📍", text: "Near City Park, Main Bazaar Road, Madurai – 625001" },
                { icon: "📞", text: "+91 98765 43210" },
                { icon: "✉️", text: "snackshop@gmail.com" },
                { icon: "🕐", text: "Mon–Sat: 10 AM – 9 PM" },
              ].map((c) => (
                <li key={c.icon} className="flex items-start gap-2 text-orange-200 opacity-60">
                  <span className="mt-0.5">{c.icon}</span>
                  <span>{c.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Newsletter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-display font-bold text-white mb-4">Stay Updated 🔔</h4>
            <p className="text-orange-200 opacity-60 text-sm mb-4">
              Get notified about new items and special offers!
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="px-4 py-2.5 rounded-xl text-sm bg-white/10 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-orange-400 transition"
              />
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="py-2.5 rounded-xl text-white font-semibold text-sm"
                style={{ background: "#ff7e07" }}
              >
                Subscribe 🎉
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-orange-200 opacity-40">
          <p>© {new Date().getFullYear()} SnackShop. Made with ❤️ in Madurai.</p>
          <p>All rights reserved · Privacy Policy · Terms of Service</p>
        </div>
      </div>
    </footer>
  );
}
