/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumPrimeDifference = function (nums) {
  const isPrime = (x) => {
    if (x < 2) return false;
    for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
    return true;
  };
  let first = 0;
  while (!isPrime(nums[first])) first++;
  let last = nums.length - 1;
  while (!isPrime(nums[last])) last--;
  return last - first;
};

module.exports = { maximumPrimeDifference };
