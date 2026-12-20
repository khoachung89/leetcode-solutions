export function uncommonFromSentences(s1: string, s2: string): string[] {
  // A word is uncommon exactly when it appears once across both sentences together.
  const counts = new Map<string, number>();
  for (const w of `${s1} ${s2}`.split(" ")) {
    if (w) counts.set(w, (counts.get(w) || 0) + 1);
  }
  const out: string[] = [];
  for (const [w, c] of counts) if (c === 1) out.push(w);
  return out;
}
