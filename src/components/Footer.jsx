import React from "react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-page py-8">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="text-sm font-extrabold">Comercializadora (Demo)</div>
            <p className="mt-2 text-sm text-slate-600">
              Proyecto React listo para personalizar con tu catálogo real.
            </p>
          </div>

          <div>
            <div className="text-sm font-extrabold">Contacto</div>
            <div className="mt-2 space-y-1 text-sm text-slate-600">
              <div>Email: contacto@tudominio.cl</div>
              <div>WhatsApp: +56 9 XXXXXXXX</div>
            </div>
          </div>

          <div>
            <div className="text-sm font-extrabold">Legal</div>
            <p className="mt-2 text-sm text-slate-600">
              Textos legales referenciales. Ajusta políticas, despacho, devoluciones y condiciones.
            </p>
          </div>
        </div>

        <div className="mt-6 text-xs text-slate-500">
          © {new Date().getFullYear()} Comercializadora (Demo). Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}