import React from "react";

export default function StoreSection() {
  return (
    <section id="ubicaciones" className="container-page pb-10">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold tracking-tight">Ubicaciones</h2>
            <p className="text-sm text-slate-600">
              Reemplaza estos datos por los reales de tu negocio.
            </p>
          </div>
          <span className="badge">Horario referencial</span>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <Card
            title="Sucursal 1"
            lines={[
              "Dirección: (reemplazar)",
              "Comuna: (reemplazar)",
              "Horario: Lun-Sáb (reemplazar)"
            ]}
          />
          <Card
            title="Sucursal 2"
            lines={[
              "Dirección: (reemplazar)",
              "Comuna: (reemplazar)",
              "Horario: Lun-Sáb (reemplazar)"
            ]}
          />
        </div>

        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
          Si tu sitio original tiene mapa embebido (Google Maps), aquí puedes incrustarlo como iframe.
        </div>
      </div>
    </section>
  );
}

function Card({ title, lines }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="text-sm font-extrabold">{title}</div>
      <ul className="mt-2 space-y-1 text-sm text-slate-700">
        {lines.map((l) => (
          <li key={l} className="text-sm text-slate-600">
            {l}
          </li>
        ))}
      </ul>
    </div>
  );
}