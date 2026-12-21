/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var longestSubarray = function (nums, k) {
  const n = nums.length;
  const mod = (x) => ((x % k) + k) % k;
  let best = 0;
  for (let left = 0; left < n; left++) {
    let total = 0;
    const doubled = new Set(); // residues of 2 * x inside the window
    for (let right = left; right < n; right++) {
      total += nums[right];
      doubled.add(mod(2 * nums[right]));
      const r = mod(total);
      if (r === 0 || doubled.has(r)) best = Math.max(best, right - left + 1);
    }
  }
  return best;
};

module.exports = { longestSubarray };
