export function uniqueOccurrences(arr: number[]): boolean {
  const freq = new Map<number, number>(); // value -> occurrences
  for (const x of arr) freq.set(x, (freq.get(x) ?? 0) + 1);
  return new Set(freq.values()).size === freq.size;
}
