import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp } from "../../context/AppContext";
import toast from "react-hot-toast";

// ─── Payment Modal (Razorpay-ready structure) ──────────────────────────────
export default function PaymentModal({ open, onClose }) {
  const { cartTotal, clearCart, user } = useApp();
  const [step, setStep] = useState("details"); // details | processing | success | failed
  const [form, setForm] = useState({ name: user?.name || "", phone: "", address: "" });
  const [errors, setErrors] = useState({});
  const [method, setMethod] = useState("razorpay");

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!/^\d{10}$/.test(form.phone)) e.phone = "Enter a valid 10-digit phone number";
    if (!form.address.trim()) e.address = "Delivery address is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Mock Razorpay integration
  // In production replace with: window.Razorpay({key_id: 'YOUR_KEY', amount: cartTotal*100, ...}).open()
  const handlePay = async () => {
    if (!validate()) return;
    setStep("processing");

    // Simulate API call
    await new Promise((r) => setTimeout(r, 2500));

    // 90% success for demo
    if (Math.random() > 0.1) {
      setStep("success");
      clearCart();
    } else {
      setStep("failed");
    }
  };

  const handleClose = () => {
    setStep("details");
    setErrors({});
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleClose}
        className="fixed inset-0 z-60 bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
        style={{ zIndex: 60 }}
      >
        <motion.div
          initial={{ y: 60, opacity: 0, scale: 0.96 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 60, opacity: 0 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div
            className="px-6 py-5 text-white flex items-center justify-between"
            style={{ background: "linear-gradient(135deg, #ff7e07, #e85f02)" }}
          >
            <div>
              <h2 className="font-display font-bold text-xl">Checkout</h2>
              <p className="text-orange-100 text-sm">Total: ₹{cartTotal}</p>
            </div>
            <button onClick={handleClose} className="text-white text-2xl opacity-80 hover:opacity-100">×</button>
          </div>

          <div className="p-6">
            {/* Step: Details */}
            {step === "details" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                {/* Delivery form */}
                {[
                  { id: "name", label: "Full Name", placeholder: "e.g. Ravi Kumar", type: "text" },
                  { id: "phone", label: "Phone Number", placeholder: "10-digit mobile number", type: "tel" },
                  { id: "address", label: "Delivery Address", placeholder: "House no., street, area...", type: "text" },
                ].map((field) => (
                  <div key={field.id}>
                    <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.id]}
                      onChange={(e) => setForm({ ...form, [field.id]: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border-2 text-sm dark:bg-gray-800 dark:text-white focus:outline-none transition-colors ${
                        errors[field.id]
                          ? "border-red-400 focus:border-red-400"
                          : "border-gray-200 dark:border-gray-700 focus:border-orange-400"
                      }`}
                    />
                    {errors[field.id] && (
                      <p className="text-xs text-red-500 mt-1">{errors[field.id]}</p>
                    )}
                  </div>
                ))}

                {/* Payment method */}
                <div>
                  <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { id: "razorpay", label: "Razorpay 💳", desc: "Cards / UPI / Net Banking" },
                      { id: "cod", label: "Cash on Delivery 💵", desc: "Pay when delivered" },
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        className={`p-3 rounded-xl border-2 text-left transition-all ${
                          method === m.id
                            ? "border-orange-400 bg-orange-50 dark:bg-orange-900/20"
                            : "border-gray-200 dark:border-gray-700"
                        }`}
                      >
                        <p className="font-semibold text-sm dark:text-white">{m.label}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{m.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Delivery note */}
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm" style={{ background: "#fff3e0", color: "#c14306" }}>
                  <span>🛵</span>
                  <span>Free delivery within 2km of our location</span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handlePay}
                  className="w-full py-4 rounded-2xl text-white font-bold text-lg shadow-lg"
                  style={{ background: "linear-gradient(135deg, #ff7e07, #e85f02)" }}
                >
                  {method === "cod" ? "Place Order 🍽️" : `Pay ₹${cartTotal} →`}
                </motion.button>
              </motion.div>
            )}

            {/* Step: Processing */}
            {step === "processing" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center py-12 gap-5"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 rounded-full border-4 border-orange-200 border-t-orange-500"
                />
                <p className="font-display font-bold text-xl dark:text-white">Processing Payment...</p>
                <p className="text-gray-400 text-sm">Please don't close this window</p>
              </motion.div>
            )}

            {/* Step: Success */}
            {step === "success" && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center py-10 gap-4 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                  className="text-7xl"
                >
                  🎉
                </motion.div>
                <h3 className="font-display font-bold text-2xl dark:text-white text-green-600">
                  Order Placed!
                </h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs">
                  Your delicious food is being prepared. Estimated delivery: 20–30 minutes 🛵
                </p>
                <div className="w-full px-4 py-3 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm font-medium">
                  Order ID: SS{Math.floor(Math.random() * 90000 + 10000)}
                </div>
                <button
                  onClick={handleClose}
                  className="w-full py-3 rounded-2xl text-white font-semibold"
                  style={{ background: "#ff7e07" }}
                >
                  Continue Shopping
                </button>
              </motion.div>
            )}

            {/* Step: Failed */}
            {step === "failed" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center py-10 gap-4 text-center"
              >
                <span className="text-7xl">😞</span>
                <h3 className="font-display font-bold text-2xl text-red-500">Payment Failed</h3>
                <p className="text-gray-500 text-sm">Something went wrong. Please try again.</p>
                <div className="flex gap-3 w-full">
                  <button
                    onClick={() => setStep("details")}
                    className="flex-1 py-3 rounded-2xl text-white font-semibold"
                    style={{ background: "#ff7e07" }}
                  >
                    Retry
                  </button>
                  <button
                    onClick={handleClose}
                    className="flex-1 py-3 rounded-2xl border border-gray-200 dark:border-gray-700 dark:text-white font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
