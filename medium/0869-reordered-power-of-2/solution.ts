export function reorderedPowerOf2(n: number): boolean {
  // Two numbers are digit rearrangements of each other exactly when their sorted digits match.
  const signature = (x: number): string => String(x).split("").sort().join("");
  const target = signature(n);
  // n <= 10^9 has at most 10 digits, and 2^30 is the last power of two with that many.
  for (let e = 0; e <= 30; e++) if (signature(2 ** e) === target) return true;
  return false;
}
