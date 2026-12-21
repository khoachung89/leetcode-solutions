export function countSubstrings(s: string, c: string): number {
  let m = 0;
  for (const ch of s) if (ch === c) m++;
  // choose a start and an end among the m positions (possibly the same one)
  return (m * (m + 1)) / 2;
}
