export function minRotations(n: number, s: string): number {
  const dist = (a: number, b: number): number => {
    const d = Math.abs(a - b);
    return Math.min(d, 10 - d);
  };
  const digits = Array.from(s, (c) => c.charCodeAt(0) - 48);
  let total = 0;
  let prev = 0;
  for (const d of digits) {
    total += dist(prev, d);
    prev = d;
  }
  // Reversing s[k..] only changes the step into the suffix: prev -> s[k] becomes prev -> s[n-1].
  const last = digits[n - 1];
  let bestChange = 0;
  prev = 0;
  for (let k = 0; k < n; k++) {
    bestChange = Math.min(bestChange, dist(prev, last) - dist(prev, digits[k]));
    prev = digits[k];
  }
  return total + bestChange;
}
