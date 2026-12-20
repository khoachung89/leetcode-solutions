export function findShortestSubArray(nums: number[]): number {
  const first = new Map<number, number>(); // value -> first index
  const count = new Map<number, number>(); // value -> occurrences so far
  let degree = 0;
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    if (!first.has(x)) first.set(x, i);
    const c = (count.get(x) ?? 0) + 1;
    count.set(x, c);
    const span = i - first.get(x)! + 1; // shortest subarray holding every copy of x seen so far
    if (c > degree || (c === degree && span < best)) {
      degree = c;
      best = span;
    }
  }
  return best;
}
