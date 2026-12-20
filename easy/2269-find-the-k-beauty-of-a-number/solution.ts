export function divisorSubstrings(num: number, k: number): number {
  const s = String(num);
  let count = 0;
  // Slide a window of k digits over the decimal string.
  for (let i = 0; i + k <= s.length; i++) {
    const part = parseInt(s.substring(i, i + k), 10);
    if (part !== 0 && num % part === 0) count++;
  }
  return count;
}
