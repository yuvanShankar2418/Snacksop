import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

// ─── Auth Modal (Login / Signup) ───────────────────────────────────────────
export default function AuthModal() {
  const { authOpen, setAuthOpen, login } = useApp();
  const [mode, setMode] = useState("login"); // login | signup
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (mode === "signup" && !form.name.trim()) e.name = "Name is required";
    if (!form.email.includes("@")) e.email = "Enter a valid email";
    if (form.password.length < 6) e.password = "Minimum 6 characters";
    if (mode === "signup" && form.password !== form.confirm) e.confirm = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    try {
      login(form.email, form.password);
      toast.success(`Welcome${mode === "signup" ? ", " + form.name : " back"}! 🎉`, {
        style: { background: "#1a1a1a", color: "#fff", borderRadius: "12px" },
      });
      setAuthOpen(false);
      setForm({ name: "", email: "", password: "", confirm: "" });
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  return (
    <AnimatePresence>
      {authOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setAuthOpen(false)}
          className="fixed inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          style={{ zIndex: 70 }}
        >
          <motion.div
            initial={{ scale: 0.85, opacity: 0, y: 40 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div
              className="px-8 pt-8 pb-6 text-center"
              style={{ background: "linear-gradient(135deg, #fff8ed, #ffecd6)" }}
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                className="text-5xl mb-3"
              >
                🍟
              </motion.div>
              <h2 className="font-display font-bold text-2xl" style={{ color: "#c14306" }}>
                {mode === "login" ? "Welcome Back!" : "Join SnackShop"}
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                {mode === "login" ? "Sign in to your account" : "Create your free account"}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex mx-6 mt-5 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden">
              {["login", "signup"].map((m) => (
                <button
                  key={m}
                  onClick={() => { setMode(m); setErrors({}); }}
                  className="flex-1 py-2.5 text-sm font-semibold capitalize transition-all duration-200"
                  style={
                    mode === m
                      ? { background: "#ff7e07", color: "white" }
                      : { color: "#888" }
                  }
                >
                  {m === "login" ? "Login" : "Sign Up"}
                </button>
              ))}
            </div>

            {/* Form */}
            <div className="px-6 pb-6 pt-4 space-y-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={mode}
                  initial={{ opacity: 0, x: mode === "login" ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  {mode === "signup" && (
                    <Field
                      label="Full Name" placeholder="Your name" type="text"
                      value={form.name} error={errors.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                    />
                  )}
                  <Field
                    label="Email" placeholder="you@example.com" type="email"
                    value={form.email} error={errors.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                  />
                  <Field
                    label="Password" placeholder="Min 6 characters" type="password"
                    value={form.password} error={errors.password}
                    onChange={(v) => setForm({ ...form, password: v })}
                  />
                  {mode === "signup" && (
                    <Field
                      label="Confirm Password" placeholder="Repeat password" type="password"
                      value={form.confirm} error={errors.confirm}
                      onChange={(v) => setForm({ ...form, confirm: v })}
                    />
                  )}
                </motion.div>
              </AnimatePresence>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                disabled={loading}
                className="w-full py-3.5 rounded-2xl text-white font-bold text-base transition-all"
                style={{ background: loading ? "#ccc" : "linear-gradient(135deg, #ff7e07, #e85f02)" }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                      className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                    Please wait...
                  </span>
                ) : mode === "login" ? "Login →" : "Create Account →"}
              </motion.button>

              {mode === "login" && (
                <p className="text-center text-xs text-gray-400">
                  Forgot password?{" "}
                  <span className="text-orange-500 cursor-pointer hover:underline">Reset here</span>
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, placeholder, type, value, error, onChange }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-1.5">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full px-4 py-3 rounded-xl border-2 text-sm dark:bg-gray-800 dark:text-white focus:outline-none transition-colors ${
          error
            ? "border-red-400"
            : "border-gray-200 dark:border-gray-700 focus:border-orange-400"
        }`}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
