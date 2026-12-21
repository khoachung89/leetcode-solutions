export function maximumPrimeDifference(nums: number[]): number {
  const isPrime = (x: number): boolean => {
    if (x < 2) return false;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return true;
  };
  let first = 0;
  while (!isPrime(nums[first])) first++;
  let last = nums.length - 1;
  while (!isPrime(nums[last])) last--;
  return last - first;
}
