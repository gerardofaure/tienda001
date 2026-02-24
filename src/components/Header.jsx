import React from "react";

export default function Header({ onOpenCart, cartCount }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="container-page flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white font-extrabold shadow-soft">
            HB
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight">Comercializadora (Demo)</div>
            <div className="text-xs text-slate-500">Pedidos rápidos • RM</div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            className="btn btn-ghost"
            href="#ubicaciones"
            title="Ver ubicaciones"
          >
            Ubicaciones
          </a>

          <button className="btn btn-primary relative" onClick={onOpenCart}>
            Carrito
            {cartCount > 0 && (
              <span className="ml-2 inline-flex min-w-6 justify-center rounded-full bg-white/20 px-2 py-0.5 text-xs font-extrabold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}