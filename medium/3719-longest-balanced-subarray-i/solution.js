/**
 * @param {number[]} nums
 * @return {number}
 */
var longestBalanced = function (nums) {
  const n = nums.length;
  let best = 0;
  for (let i = 0; i < n; i++) {
    const seen = new Set();
    let diff = 0; // distinct evens minus distinct odds in nums[i..j]
    for (let j = i; j < n; j++) {
      const x = nums[j];
      if (!seen.has(x)) {
        seen.add(x);
        diff += x % 2 === 0 ? 1 : -1;
      }
      if (diff === 0) best = Math.max(best, j - i + 1);
    }
  }
  return best;
};

module.exports = { longestBalanced };
