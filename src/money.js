// Store amounts in centimes so decimal additions and comparisons stay exact.
export function parseAmount(value) {
  const amount = value.trim().replace(',', '.');
  if (!/^\d+(\.\d{1,2})?$/.test(amount)) return null;

  const [dirhams, decimals = ''] = amount.split('.');
  const centimes = Number(dirhams + decimals.padEnd(2, '0'));
  return Number.isSafeInteger(centimes) && centimes > 0 ? centimes : null;
}

const formatter = new Intl.NumberFormat('fr-MA', {
  useGrouping: false,
  maximumFractionDigits: 2,
});

export function formatAmount(centimes) {
  return `${formatter.format(centimes / 100)} DH`;
}
