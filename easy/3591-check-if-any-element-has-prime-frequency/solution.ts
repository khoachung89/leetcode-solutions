export function checkPrimeFrequency(nums: number[]): boolean {
  const isPrime = (x: number): boolean => {
    if (x < 2) return false;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return true;
  };
  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  for (const f of freq.values()) if (isPrime(f)) return true;
  return false;
}
