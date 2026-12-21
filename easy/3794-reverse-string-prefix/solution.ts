export function reversePrefix(s: string, k: number): string {
  const chars = s.split("");
  // swap from both ends of the prefix toward the middle
  for (let i = 0, j = k - 1; i < j; i++, j--) {
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join("");
}
