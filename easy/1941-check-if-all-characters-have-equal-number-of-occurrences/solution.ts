export function areOccurrencesEqual(s: string): boolean {
  const counts: number[] = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) counts[s.charCodeAt(i) - 97]++;
  return new Set(counts.filter((c) => c > 0)).size === 1;
}
