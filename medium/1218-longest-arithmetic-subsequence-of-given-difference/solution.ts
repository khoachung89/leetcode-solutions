export function longestSubsequence(arr: number[], difference: number): number {
  const bestEnd = new Map<number, number>(); // value -> longest valid subsequence ending with that value
  let best = 0;
  for (const x of arr) {
    const length = (bestEnd.get(x - difference) ?? 0) + 1;
    bestEnd.set(x, length);
    if (length > best) best = length;
  }
  return best;
}
