export function sortArrayByParity(nums: number[]): number[] {
  // nums[0..i) holds only even values; every even value found later is swapped to index i.
  let i = 0;
  for (let j = 0; j < nums.length; j++) {
    if (nums[j] % 2 === 0) {
      [nums[i], nums[j]] = [nums[j], nums[i]];
      i++;
    }
  }
  return nums;
}
