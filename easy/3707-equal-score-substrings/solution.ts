export function scoreBalance(s: string): boolean {
  let total = 0;
  for (const c of s) total += c.charCodeAt(0) - 96;
  let left = 0;
  for (let i = 0; i + 1 < s.length; i++) { // both parts must be non-empty
    left += s.charCodeAt(i) - 96;
    if (2 * left === total) return true;
  }
  return false;
}
