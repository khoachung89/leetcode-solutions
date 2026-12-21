/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumSum = function (nums) {
  const n = nums.length;
  const suffixMin = new Array(n + 1).fill(Infinity); // suffixMin[i] = min(nums[i..])
  for (let i = n - 1; i >= 0; i--) suffixMin[i] = Math.min(nums[i], suffixMin[i + 1]);
  let best = Infinity;
  let prefixMin = nums[0]; // min(nums[0..j-1])
  for (let j = 1; j < n - 1; j++) {
    const right = suffixMin[j + 1];
    if (prefixMin < nums[j] && right < nums[j]) best = Math.min(best, prefixMin + nums[j] + right);
    prefixMin = Math.min(prefixMin, nums[j]);
  }
  return best === Infinity ? -1 : best;
};

module.exports = { minimumSum };
