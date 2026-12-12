export function formatUsdPrice(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Number.isInteger(num) ? 0 : 2,
  }).format(num);
}

export function getPropertyTypeLabel(type) {
  if (type === "sale") return "For Sale";
  if (type === "rent") return "For Rent";
  if (type === "commercial") return "Commercial";
  return type || "Property";
}

export function getStatusLabel(status) {
  if (status === "sold") return "Sold";
  if (status === "rented") return "Rented";
  return "Available";
}
