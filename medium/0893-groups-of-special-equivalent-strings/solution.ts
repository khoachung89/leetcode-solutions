export function numSpecialEquivGroups(words: string[]): number {
  // Swaps only move letters among even positions or among odd positions,
  // so a group is identified by the sorted even letters and the sorted odd letters.
  const keys = new Set<string>();
  for (const w of words) {
    const even: string[] = [], odd: string[] = [];
    for (let i = 0; i < w.length; i++) (i % 2 === 0 ? even : odd).push(w[i]);
    keys.add(even.sort().join("") + "|" + odd.sort().join(""));
  }
  return keys.size;
}
