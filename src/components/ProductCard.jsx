import React from "react";
import { clp } from "../utils/format.js";

export default function ProductCard({ product, qty, onDec, onInc }) {
  const priceFmt = clp(product.price);

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 w-full object-cover"
          loading="lazy"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1">
          {(product.tags || []).slice(0, 2).map((t) => (
            <span key={t} className="rounded-full bg-white/90 px-2 py-1 text-[11px] font-extrabold text-slate-800">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-extrabold leading-snug">{product.name}</h3>
            <p className="mt-1 text-xs text-slate-600 line-clamp-2">{product.description}</p>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500">Precio</div>
            <div className="text-sm font-extrabold">{priceFmt}</div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50">
            <button
              className="btn px-3 py-2 rounded-2xl hover:bg-slate-100"
              onClick={onDec}
              aria-label="Disminuir"
              title="Disminuir"
            >
              −
            </button>
            <div className={["min-w-10 text-center text-sm font-extrabold px-2", qty > 0 ? "text-emerald-700" : "text-slate-700"].join(" ")}>
              {qty}
            </div>
            <button
              className="btn px-3 py-2 rounded-2xl hover:bg-slate-100"
              onClick={onInc}
              aria-label="Aumentar"
              title="Aumentar"
            >
              +
            </button>
          </div>

          <div className="text-xs text-slate-500">
            {qty > 0 ? "Agregado" : "Cantidad 0"}
          </div>
        </div>
      </div>
    </article>
  );
}