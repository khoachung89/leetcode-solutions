export function maximumNumberOfStringPairs(words: string[]): number {
  const seen = new Set<string>();
  let pairs = 0;
  for (const w of words) {
    if (seen.has(w.split("").reverse().join(""))) pairs++;
    seen.add(w);
  }
  return pairs;
}
