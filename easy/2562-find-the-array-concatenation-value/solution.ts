export function findTheArrayConcVal(nums: number[]): number {
  let total = 0;
  let i = 0, j = nums.length - 1;
  while (i < j) {
    total += Number(String(nums[i]) + String(nums[j])); // concatenate first and last
    i++;
    j--;
  }
  if (i === j) total += nums[i]; // the middle element stands alone
  return total;
}
