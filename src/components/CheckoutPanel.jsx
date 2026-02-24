import React, { useMemo, useState } from "react";
import { clp } from "../utils/format.js";
import { buildOrderMessage, buildWhatsAppUrl } from "../utils/whatsapp.js";

export default function CheckoutPanel({
  phoneE164 = "+56900000000",
  products,
  cartMap,
  onDec,
  onInc,
  onClear,
  onClose
}) {
  const [customer, setCustomer] = useState({
    name: "",
    address: "",
    reference: "",
    payment: "Transferencia"
  });

  const items = useMemo(() => {
    const mapById = new Map(products.map((p) => [p.id, p]));
    const list = [];
    for (const [id, qty] of Object.entries(cartMap)) {
      if (!qty) continue;
      const p = mapById.get(id);
      if (!p) continue;
      list.push({
        id,
        qty,
        name: p.name,
        price: p.price,
        priceFmt: clp(p.price),
        subtotal: p.price * qty,
        subtotalFmt: clp(p.price * qty)
      });
    }
    return list.sort((a, b) => a.name.localeCompare(b.name));
  }, [products, cartMap]);

  const totals = useMemo(() => {
    const total = items.reduce((acc, it) => acc + it.subtotal, 0);
    return { total, totalFmt: clp(total) };
  }, [items]);

  const canSend = items.length > 0 && customer.name.trim().length > 0 && customer.address.trim().length > 0;

  function onChange(field, value) {
    setCustomer((prev) => ({ ...prev, [field]: value }));
  }

  function onSend() {
    const text = buildOrderMessage({ cartItems: items, totals, customer });
    const url = buildWhatsAppUrl({ phoneE164, text });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-slate-200 p-4">
        <div>
          <div className="text-sm font-extrabold">Carrito</div>
          <div className="text-xs text-slate-500">
            Total: <span className="font-extrabold">{totals.totalFmt}</span>
          </div>
        </div>

        <button className="btn btn-ghost" onClick={onClose}>
          Cerrar
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            Tu carrito está vacío.
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((it) => (
              <div key={it.id} className="rounded-2xl border border-slate-200 bg-white p-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-extrabold leading-snug">{it.name}</div>
                    <div className="mt-1 text-xs text-slate-500">
                      {it.qty} x {it.priceFmt} = <span className="font-extrabold text-slate-800">{it.subtotalFmt}</span>
                    </div>
                  </div>

                  <div className="inline-flex items-center rounded-2xl border border-slate-200 bg-slate-50">
                    <button className="btn px-3 py-2 rounded-2xl hover:bg-slate-100" onClick={() => onDec(it.id)}>
                      −
                    </button>
                    <div className="min-w-10 text-center text-sm font-extrabold text-emerald-700 px-2">
                      {it.qty}
                    </div>
                    <button className="btn px-3 py-2 rounded-2xl hover:bg-slate-100" onClick={() => onInc(it.id)}>
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-4">
          <div className="text-sm font-extrabold">Datos para despacho</div>

          <div className="mt-3 grid gap-3">
            <Field label="Nombre" required>
              <input
                value={customer.name}
                onChange={(e) => onChange("name", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-emerald-100"
                placeholder="Ej: Gerardo"
              />
            </Field>

            <Field label="Dirección" required>
              <input
                value={customer.address}
                onChange={(e) => onChange("address", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-emerald-100"
                placeholder="Calle, número, comuna"
              />
            </Field>

            <Field label="Referencia">
              <input
                value={customer.reference}
                onChange={(e) => onChange("reference", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-emerald-100"
                placeholder="Ej: Casa esquina / Portón negro"
              />
            </Field>

            <Field label="Medio de pago">
              <select
                value={customer.payment}
                onChange={(e) => onChange("payment", e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-4 focus:ring-emerald-100"
              >
                <option>Transferencia</option>
                <option>Efectivo</option>
                <option>Débito/Crédito (si aplica)</option>
              </select>
            </Field>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 p-4">
        <div className="flex gap-2">
          <button className="btn btn-ghost w-full" onClick={onClear} disabled={items.length === 0}>
            Vaciar
          </button>
          <button className="btn btn-primary w-full" onClick={onSend} disabled={!canSend}>
            Enviar a WhatsApp
          </button>
        </div>

        {!canSend && (
          <div className="mt-2 text-xs text-slate-500">
            Para enviar: agrega productos y completa <span className="font-extrabold">nombre</span> y <span className="font-extrabold">dirección</span>.
          </div>
        )}
      </div>
    </div>
  );
}

function Field({ label, required, children }) {
  return (
    <label className="block">
      <div className="mb-1 text-xs font-semibold text-slate-700">
        {label} {required ? <span className="text-emerald-700">*</span> : null}
      </div>
      {children}
    </label>
  );
}