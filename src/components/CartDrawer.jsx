import React, { useEffect } from "react";

export default function CartDrawer({ open, onClose, children }) {
  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose?.();
    }
    if (open) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <>
      <div
        className={[
          "fixed inset-0 z-50 transition",
          open ? "pointer-events-auto" : "pointer-events-none"
        ].join(" ")}
      >
        <div
          className={[
            "absolute inset-0 bg-black/40 transition-opacity",
            open ? "opacity-100" : "opacity-0"
          ].join(" ")}
          onClick={onClose}
        />

        <aside
          className={[
            "absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-soft transition-transform",
            open ? "translate-x-0" : "translate-x-full"
          ].join(" ")}
        >
          {children}
        </aside>
      </div>
    </>
  );
}