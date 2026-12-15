export function formatCentsToEuro(cents: number): string {
  const euro = (cents / 100).toFixed(2);
  return `€ ${euro}`;
}
