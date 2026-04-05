import React from "react";
import { Toaster } from "react-hot-toast";
import { AppProvider } from "./context/AppContext";

// Components
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import ShopDetails from "./components/Shop/ShopDetails";
import Categories from "./components/Categories/Categories";
import ProductListing from "./components/Products/ProductListing";
import DeliveryBanner from "./components/Delivery/DeliveryBanner";
import Footer from "./components/Footer/Footer";
import CartDrawer from "./components/Cart/CartDrawer";
import AuthModal from "./components/Auth/AuthModal";

// ─── App Root ──────────────────────────────────────────────────────────────
function AppInner() {
  return (
    <div className="grain min-h-screen">
      {/* Global toast notifications */}
      <Toaster position="top-right" reverseOrder={false} />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Page sections */}
      <main>
        <Hero />
        <ShopDetails />
        <Categories />
        <ProductListing />
        <DeliveryBanner />
      </main>

      <Footer />

      {/* Overlays */}
      <CartDrawer />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppInner />
    </AppProvider>
  );
}
