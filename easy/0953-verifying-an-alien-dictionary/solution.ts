export function isAlienSorted(words: string[], order: string): boolean {
  const rank = new Map<string, number>();
  for (let i = 0; i < order.length; i++) rank.set(order[i], i);
  const inOrder = (a: string, b: string): boolean => {
    const len = Math.min(a.length, b.length);
    for (let i = 0; i < len; i++) {
      // The first differing letter decides the pair.
      if (a[i] !== b[i]) return rank.get(a[i])! < rank.get(b[i])!;
    }
    // No difference within the shorter word: the shorter one must come first.
    return a.length <= b.length;
  };
  for (let i = 0; i + 1 < words.length; i++) {
    if (!inOrder(words[i], words[i + 1])) return false;
  }
  return true;
}
