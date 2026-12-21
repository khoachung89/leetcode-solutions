export function differenceOfSums(n: number, m: number): number {
  const total = (n * (n + 1)) / 2; // 1 + 2 + ... + n
  const k = Math.floor(n / m); // multiples of m: m, 2m, ..., km
  const divisible = (m * k * (k + 1)) / 2;
  return total - 2 * divisible; // (total - divisible) - divisible
}
