/**
 * Format money with European-style separators as in the reference.
 * e.g. -26,81 $   $82 567,6
 */
export function formatMoney(
  value: number,
  options: {
    currency?: string;
    showSign?: boolean;
    decimals?: number;
    spaced?: boolean; // narrow no-break space for thousands
  } = {}
): string {
  const {
    currency = "$",
    showSign = false,
    decimals = 2,
    spaced = true,
  } = options;

  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : showSign && value > 0 ? "+" : "";

  const fixed = abs.toFixed(decimals);
  const [intPart, decPart] = fixed.split(".");

  // European: space for thousands, comma for decimal
  const spacedInt = spaced
    ? intPart.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202F")
    : intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  const formatted = decimals > 0 ? `${spacedInt},${decPart}` : spacedInt;

  // Placement depends on currency style in reference
  if (currency === "$" || currency === "lei") {
    return `${sign}${formatted} ${currency}`.trim();
  }
  return `${sign}${currency}${formatted}`;
}

/** Split balance for the special spacing after decimal point on Home/Crypto */
export function splitBalance(value: number): { whole: string; decimal: string } {
  const fixed = value.toFixed(2);
  const [w, d] = fixed.split(".");
  const whole = w.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return { whole, decimal: d };
}

export function formatPercent(value: number, decimals = 2): string {
  const sign = value >= 0 ? "+" : "";
  return `${sign}${value.toFixed(decimals)}%`;
}
