export function formatMoney(priceCents: number, currency: string) {
  const amount = (Number.isFinite(priceCents) ? priceCents : 0) / 100;
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount.toFixed(2)}`;
  }
}

