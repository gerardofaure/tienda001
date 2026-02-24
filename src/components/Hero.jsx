import React from "react";

export default function Hero({ onGoProducts }) {
  return (
    <section className="bg-gradient-to-b from-white to-slate-50">
      <div className="container-page grid gap-6 py-8 md:grid-cols-2 md:items-center">
        <div className="space-y-4">
          <span className="badge">Despacho rápido • Región Metropolitana</span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
            Compra fácil, rápido y pide por WhatsApp
          </h1>
          <p className="text-slate-600">
            Catálogo tipo “bodega/mini market”: carnes, congelados, despensa y más.
            Esta es una demo en React para replicar el estilo de una tienda con carrito y envío de pedido.
          </p>

          <div className="flex flex-wrap gap-2">
            <button className="btn btn-primary" onClick={onGoProducts}>
              Ver productos
            </button>
            <a className="btn btn-ghost" href="#como-funciona">
              Cómo funciona
            </a>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 text-xs text-slate-500">
            <span className="badge">Boleta / factura (según negocio)</span>
            <span className="badge">Pago: transferencia / efectivo</span>
            <span className="badge">Atención: WhatsApp</span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
          <div className="rounded-2xl bg-slate-900 text-white p-5">
            <div className="text-sm font-semibold text-white/80">Promo destacada</div>
            <div className="mt-2 text-2xl font-extrabold tracking-tight">Ofertas semanales</div>
            <p className="mt-2 text-sm text-white/80">
              Reemplaza este bloque por el banner real (imagen/slider) que uses en tu web.
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-xs text-white/70">Carnes</div>
                <div className="text-sm font-extrabold">Top</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-xs text-white/70">Congelados</div>
                <div className="text-sm font-extrabold">-%</div>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <div className="text-xs text-white/70">Despensa</div>
                <div className="text-sm font-extrabold">Ahorro</div>
              </div>
            </div>
          </div>

          <div id="como-funciona" className="mt-4 grid gap-3 md:grid-cols-3">
            <Step title="1) Elige" desc="Selecciona cantidades en productos." />
            <Step title="2) Revisa" desc="Abre carrito y confirma datos." />
            <Step title="3) Envía" desc="Se arma el pedido a WhatsApp." />
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({ title, desc }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3">
      <div className="text-sm font-extrabold">{title}</div>
      <div className="text-xs text-slate-600 mt-1">{desc}</div>
    </div>
  );
}