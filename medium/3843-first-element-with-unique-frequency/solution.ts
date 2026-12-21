export function firstUniqueFreq(nums: number[]): number {
  const freq = new Map<number, number>();
  for (const x of nums) freq.set(x, (freq.get(x) ?? 0) + 1);
  const freqOfFreq = new Map<number, number>();
  for (const f of freq.values()) freqOfFreq.set(f, (freqOfFreq.get(f) ?? 0) + 1);
  for (const x of nums) if (freqOfFreq.get(freq.get(x)!) === 1) return x;
  return -1;
}
