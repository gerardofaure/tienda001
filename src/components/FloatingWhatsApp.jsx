import React from "react";
import { buildWhatsAppUrl } from "../utils/whatsapp.js";

export default function FloatingWhatsApp({ phoneE164 = "+56900000000" }) {
  const url = buildWhatsAppUrl({
    phoneE164,
    text: "Hola! Quiero hacer una consulta 🙂"
  });

  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-4 py-3 text-sm font-extrabold text-white shadow-soft hover:bg-emerald-700 active:bg-emerald-800"
      title="Hablar por WhatsApp"
    >
      WhatsApp
      <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs font-extrabold">Chat</span>
    </a>
  );
}