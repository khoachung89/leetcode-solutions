export function removeDuplicates(nums: number[]): number {
  let k = 0; // nums[0..k) is the kept prefix, each value at most twice
  for (let i = 0; i < nums.length; i++) {
    // keep nums[i] unless the two values before the write position both equal it
    if (k < 2 || nums[i] !== nums[k - 2]) nums[k++] = nums[i];
  }
  return k;
}
