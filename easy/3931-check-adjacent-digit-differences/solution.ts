export function isAdjacentDiffAtMostTwo(s: string): boolean {
  for (let i = 0; i + 1 < s.length; i++) {
    if (Math.abs(s.charCodeAt(i) - s.charCodeAt(i + 1)) > 2) return false;
  }
  return true;
}
