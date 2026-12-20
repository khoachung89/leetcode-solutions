export function maxFreq(s: string, maxLetters: number, minSize: number, maxSize: number): number {
  // Any valid longer substring contains a valid substring of length minSize that
  // occurs at least as often, so only windows of length minSize matter.
  const letters = new Array<number>(26).fill(0);
  let distinct = 0, best = 0;
  const seen = new Map<string, number>();
  for (let i = 0; i < s.length; i++) {
    const idx = s.charCodeAt(i) - 97;
    if (letters[idx]++ === 0) distinct++;
    if (i >= minSize) { // drop the character that left the window
      const out = s.charCodeAt(i - minSize) - 97;
      if (--letters[out] === 0) distinct--;
    }
    if (i >= minSize - 1 && distinct <= maxLetters) {
      const sub = s.slice(i - minSize + 1, i + 1);
      const c = (seen.get(sub) ?? 0) + 1;
      seen.set(sub, c);
      best = Math.max(best, c);
    }
  }
  return best;
}
