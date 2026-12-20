export function countWords(words1: string[], words2: string[]): number {
  const count = (words: string[]): Map<string, number> => {
    const m = new Map<string, number>();
    for (const w of words) m.set(w, (m.get(w) ?? 0) + 1);
    return m;
  };
  const c1 = count(words1), c2 = count(words2);
  let result = 0;
  for (const [w, cnt] of c1) {
    if (cnt === 1 && c2.get(w) === 1) result++;
  }
  return result;
}
