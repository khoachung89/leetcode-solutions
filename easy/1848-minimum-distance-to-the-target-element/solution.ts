export function getMinDistance(nums: number[], target: number, start: number): number {
  // Walk outwards from start: the first match found is the closest.
  const n = nums.length;
  for (let d = 0; d < n; d++) {
    if (start - d >= 0 && nums[start - d] === target) return d;
    if (start + d < n && nums[start + d] === target) return d;
  }
  return -1;
}
