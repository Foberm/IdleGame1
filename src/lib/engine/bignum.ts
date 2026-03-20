import Decimal from 'break_infinity.js';
export { Decimal };

const SUFFIXES = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];

export function formatDecimal(value: Decimal, decimals = 2): string {
  if (value.lt(1000)) return value.toFixed(decimals);

  const e = Math.floor(value.log10().toNumber());

  if (e < SUFFIXES.length * 3) {
    const suffixIndex = Math.floor(e / 3);
    const divisor = new Decimal(10).pow(suffixIndex * 3);
    const display = value.div(divisor).toFixed(decimals);
    return `${display}${SUFFIXES[suffixIndex]}`;
  }

  // Fall back to scientific notation for very large numbers
  return value.toExponential(decimals);
}

export function formatRate(perSecond: Decimal): string {
  return `${formatDecimal(perSecond)}/s`;
}

export const D = (n: number | string): Decimal => new Decimal(n);
export const ZERO = D(0);
export const ONE = D(1);
