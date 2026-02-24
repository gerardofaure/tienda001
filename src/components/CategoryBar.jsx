import React from "react";

export default function CategoryBar({ categories, active, onSelect }) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="container-page py-3">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => {
            const isActive = c.key === active;
            return (
              <button
                key={c.key}
                onClick={() => onSelect(c.key)}
                className={[
                  "badge transition",
                  isActive
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "hover:bg-slate-50"
                ].join(" ")}
              >
                {c.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}