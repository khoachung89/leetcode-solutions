export function frequencySort(s: string): string {
  const count = new Map<string, number>();
  for (const ch of s) count.set(ch, (count.get(ch) ?? 0) + 1);
  // buckets[f] = characters that occur exactly f times (f is at most s.length).
  const buckets: string[][] = Array.from({ length: s.length + 1 }, () => []);
  for (const [ch, f] of count) buckets[f].push(ch);
  const parts: string[] = [];
  for (let f = s.length; f > 0; f--) {
    for (const ch of buckets[f]) parts.push(ch.repeat(f));
  }
  return parts.join("");
}
