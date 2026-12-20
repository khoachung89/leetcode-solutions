export function canConvertString(s: string, t: string, k: number): boolean {
  if (s.length !== t.length) return false;
  const used: number[] = new Array(26).fill(0); // positions already using each shift amount
  for (let i = 0; i < s.length; i++) {
    const shift = (t.charCodeAt(i) - s.charCodeAt(i) + 26) % 26;
    if (shift === 0) continue;
    // The m-th position with this shift needs move number shift + 26 * (m - 1).
    if (shift + 26 * used[shift] > k) return false;
    used[shift]++;
  }
  return true;
}
