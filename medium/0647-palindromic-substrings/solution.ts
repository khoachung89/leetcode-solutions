export function countSubstrings(s: string): number {
  const n = s.length;
  let total = 0;
  for (let center = 0; center < 2 * n - 1; center++) {
    // n odd centers and n - 1 even centers
    let lo = Math.floor(center / 2);
    let hi = lo + (center % 2);
    while (lo >= 0 && hi < n && s[lo] === s[hi]) {
      total++; // s[lo..hi] is a palindrome; try one step wider
      lo--;
      hi++;
    }
  }
  return total;
}
