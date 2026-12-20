export function mostCommonWord(paragraph: string, banned: string[]): string {
  const bannedSet = new Set(banned);
  const counts = new Map<string, number>();
  let best = "";
  // Every non-letter separates words; compare in lower case.
  for (const word of paragraph.toLowerCase().split(/[^a-z]+/)) {
    if (!word || bannedSet.has(word)) continue;
    const c = (counts.get(word) ?? 0) + 1;
    counts.set(word, c);
    if (best === "" || c > counts.get(best)!) best = word;
  }
  return best;
}
