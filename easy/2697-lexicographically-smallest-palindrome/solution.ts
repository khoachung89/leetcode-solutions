export function makeSmallestPalindrome(s: string): string {
  const chars = s.split("");
  for (let i = 0, j = chars.length - 1; i < j; i++, j--) {
    // One change fixes a mismatched pair; keep the smaller letter.
    const smaller = chars[i] < chars[j] ? chars[i] : chars[j];
    chars[i] = smaller;
    chars[j] = smaller;
  }
  return chars.join("");
}
