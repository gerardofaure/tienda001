
import React, { useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import CategoryBar from "./components/CategoryBar.jsx";
import Hero from "./components/Hero.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import CartDrawer from "./components/CartDrawer.jsx";
import CheckoutPanel from "./components/CheckoutPanel.jsx";
import StoreSection from "./components/StoreSection.jsx";
import Footer from "./components/Footer.jsx";
import FloatingWhatsApp from "./components/FloatingWhatsApp.jsx";

import { CATEGORIES } from "./data/categories.js";
import { PRODUCTS } from "./data/products.js";

export default function App() {
  // Cambia este número al WhatsApp real del negocio (formato E.164)
  const WHATSAPP_PHONE = "+56900000000";

  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0]?.key || "");
  const [cartOpen, setCartOpen] = useState(false);

  // cartMap: { [productId]: qty }
  const [cartMap, setCartMap] = useState({});

  const cartCount = useMemo(() => {
    return Object.values(cartMap).reduce((acc, q) => acc + (q || 0), 0);
  }, [cartMap]);

  function inc(id) {
    setCartMap((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function dec(id) {
    setCartMap((prev) => {
      const nextQty = (prev[id] || 0) - 1;
      const next = { ...prev, [id]: Math.max(0, nextQty) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  }

  function clearCart() {
    setCartMap({});
  }

  function goProducts() {
    const el = document.getElementById("productos");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen">
      <Header onOpenCart={() => setCartOpen(true)} cartCount={cartCount} />
      <CategoryBar
        categories={CATEGORIES}
        active={activeCategory}
        onSelect={(k) => setActiveCategory(k)}
      />
      <Hero onGoProducts={goProducts} />

      <ProductGrid
        products={PRODUCTS}
        activeCategory={activeCategory}
        cartMap={cartMap}
        onDec={dec}
        onInc={(id) => {
          inc(id);
        }}
      />

      <StoreSection />
      <Footer />

      <FloatingWhatsApp phoneE164={WHATSAPP_PHONE} />

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)}>
        <CheckoutPanel
          phoneE164={WHATSAPP_PHONE}
          products={PRODUCTS}
          cartMap={cartMap}
          onDec={dec}
          onInc={inc}
          onClear={clearCart}
          onClose={() => setCartOpen(false)}
        />
      </CartDrawer>
    </div>
  );
}