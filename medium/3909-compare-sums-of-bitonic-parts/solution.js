/**
 * @param {number[]} nums
 * @return {number}
 */
var compareBitonicSums = function (nums) {
  let peak = 0;
  while (peak + 1 < nums.length && nums[peak + 1] > nums[peak]) peak++;
  // Sums reach 10^14, still exact in a double.
  let ascending = 0;
  let descending = 0;
  for (let i = 0; i <= peak; i++) ascending += nums[i];
  for (let i = peak; i < nums.length; i++) descending += nums[i];
  if (ascending > descending) return 0;
  if (descending > ascending) return 1;
  return -1;
};

module.exports = { compareBitonicSums };
