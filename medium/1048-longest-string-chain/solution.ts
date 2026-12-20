export function longestStrChain(words: string[]): number {
  // chain[w]: length of the longest chain that ends with word w.
  const chain = new Map<string, number>();
  let best = 0;
  const sorted = [...words].sort((a, b) => a.length - b.length); // predecessors are one letter shorter
  for (const w of sorted) {
    let length = 1;
    for (let i = 0; i < w.length; i++) {
      const prev = w.slice(0, i) + w.slice(i + 1); // drop one letter
      const got = chain.get(prev);
      if (got !== undefined) length = Math.max(length, got + 1);
    }
    chain.set(w, length);
    best = Math.max(best, length);
  }
  return best;
}
