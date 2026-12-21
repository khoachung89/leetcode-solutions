export function minDistinctFreqPair(nums: number[]): number[] {
  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  const values = [...freq.keys()].sort((a, b) => a - b);
  for (let i = 0; i < values.length; i++) {
    for (let j = i + 1; j < values.length; j++) {
      if (freq.get(values[i]) !== freq.get(values[j])) return [values[i], values[j]];
    }
  }
  return [-1, -1];
}
