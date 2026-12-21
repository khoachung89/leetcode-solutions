/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} m
 * @return {number}
 */
var maximumAND = function (nums, k, m) {
  let answer = 0;
  const costs = new Array(nums.length);
  for (let bit = 30; bit >= 0; bit--) {
    const want = answer | (1 << bit);
    for (let i = 0; i < nums.length; i++) {
      const x = nums[i];
      const missing = want & ~x;
      if (missing === 0) {
        costs[i] = 0;
        continue;
      }
      const h = 31 - Math.clz32(missing);
      const y = ((x >> (h + 1)) << (h + 1)) | (1 << h) | (want & ((1 << h) - 1));
      costs[i] = y - x;
    }
    costs.sort((a, b) => a - b);
    let total = 0;
    for (let i = 0; i < m && total <= k; i++) total += costs[i];
    if (total <= k) answer = want;
  }
  return answer;
};

module.exports = { maximumAND };
