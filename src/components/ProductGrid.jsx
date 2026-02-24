import React, { useMemo } from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, activeCategory, cartMap, onDec, onInc }) {
  const filtered = useMemo(() => {
    if (!activeCategory) return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  return (
    <section id="productos" className="container-page py-8">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">Productos</h2>
          <p className="text-sm text-slate-600">Selecciona cantidades y envía el pedido por WhatsApp.</p>
        </div>
        <div className="text-xs text-slate-500">
          Mostrando <span className="font-extrabold">{filtered.length}</span>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            qty={cartMap[p.id] || 0}
            onDec={() => onDec(p.id)}
            onInc={() => onInc(p.id)}
          />
        ))}
      </div>
    </section>
  );
}