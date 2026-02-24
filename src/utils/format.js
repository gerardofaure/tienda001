export function clp(value) {
  try {
    return new Intl.NumberFormat("es-CL", {
      style: "currency",
      currency: "CLP",
      maximumFractionDigits: 0
    }).format(value);
  } catch {
    return `$${Math.round(value).toString()}`;
  }
}