export function minDeletion(s: string, k: number): number {
  const count = new Map<string, number>();
  for (const ch of s) count.set(ch, (count.get(ch) ?? 0) + 1);
  const freq = [...count.values()].sort((a, b) => a - b);
  let deleted = 0;
  for (let i = 0; i < freq.length - k; i++) deleted += freq[i]; // drop the rarest letters
  return deleted;
}
