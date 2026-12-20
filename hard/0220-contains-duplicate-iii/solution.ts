export function containsNearbyAlmostDuplicate(nums: number[], indexDiff: number, valueDiff: number): boolean {
  const width = valueDiff + 1; // two values in the same bucket differ by at most valueDiff
  const buckets = new Map<number, number>(); // bucket id -> the one value of the window that falls in it
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i];
    const b = Math.floor(x / width); // floor, also correct for negative x
    if (buckets.has(b)) return true;
    const left = buckets.get(b - 1);
    if (left !== undefined && x - left <= valueDiff) return true;
    const right = buckets.get(b + 1);
    if (right !== undefined && right - x <= valueDiff) return true;
    buckets.set(b, x);
    if (i >= indexDiff) buckets.delete(Math.floor(nums[i - indexDiff] / width)); // keep the last indexDiff values
  }
  return false;
}
