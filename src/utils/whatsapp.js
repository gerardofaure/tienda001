export function buildWhatsAppUrl({ phoneE164, text }) {
  const cleaned = (phoneE164 || "").replace(/[^\d+]/g, "");
  const encoded = encodeURIComponent(text || "");
  return `https://wa.me/${cleaned.replace("+", "")}?text=${encoded}`;
}

export function buildOrderMessage({ cartItems, totals, customer }) {
  const lines = [];

  lines.push("🧾 *Pedido web*");
  lines.push("");
  lines.push("*Cliente*");
  lines.push(`- Nombre: ${customer?.name || "-"}`);
  lines.push(`- Dirección: ${customer?.address || "-"}`);
  lines.push(`- Referencia: ${customer?.reference || "-"}`);
  lines.push(`- Pago: ${customer?.payment || "-"}`);
  lines.push("");

  lines.push("*Detalle*");
  for (const item of cartItems) {
    lines.push(`- ${item.qty} x ${item.name} (${item.priceFmt}) = ${item.subtotalFmt}`);
  }

  lines.push("");
  lines.push(`*Total:* ${totals.totalFmt}`);

  return lines.join("\n");
}