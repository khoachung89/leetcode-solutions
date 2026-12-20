export function generateTheString(n: number): string {
  // Odd n: one letter n times. Even n: n - 1 (odd) of one letter and 1 of another.
  if (n % 2 === 1) return "a".repeat(n);
  return "a".repeat(n - 1) + "b";
}
