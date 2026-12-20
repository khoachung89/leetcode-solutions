export function removeElement(nums: number[], val: number): number {
  let k = 0; // next slot for a kept value
  for (const x of nums) {
    if (x !== val) nums[k++] = x;
  }
  return k;
}
