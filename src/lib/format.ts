const currency = new Intl.NumberFormat("ko-KR", {
  maximumFractionDigits: 0,
});

const number = new Intl.NumberFormat("ko-KR", {
  maximumFractionDigits: 2,
});

const percent = new Intl.NumberFormat("ko-KR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatCurrency(value: number) {
  if (!Number.isFinite(value)) return "-";
  return `${currency.format(Math.round(value))}원`;
}

export function formatNumber(value: number) {
  if (!Number.isFinite(value)) return "-";
  return number.format(value);
}

export function formatSignedCurrency(value: number) {
  if (!Number.isFinite(value)) return "-";
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${formatCurrency(value)}`;
}

export function formatPercent(value: number) {
  if (!Number.isFinite(value)) return "-";
  const prefix = value > 0 ? "+" : "";
  return `${prefix}${percent.format(value)}%`;
}
