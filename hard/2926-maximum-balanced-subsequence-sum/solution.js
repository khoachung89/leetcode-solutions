/**
 * @param {number[]} nums
 * @return {number}
 */
var maxBalancedSubsequenceSum = function (nums) {
  const n = nums.length;
  // Balanced: consecutive picks i < j need nums[i] - i <= nums[j] - j.
  const keys = Array.from(new Set(nums.map((x, i) => x - i))).sort((a, b) => a - b);
  const m = keys.length;
  const tree = new Array(m + 1).fill(-Infinity); // Fenwick tree of prefix maxima
  const indexOf = (key) => {
    let lo = 0, hi = m - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (keys[mid] < key) lo = mid + 1;
      else hi = mid;
    }
    return lo + 1;
  };
  let answer = -Infinity;
  for (let i = 0; i < n; i++) {
    const pos = indexOf(nums[i] - i);
    let best = -Infinity;
    for (let p = pos; p > 0; p -= p & -p) best = Math.max(best, tree[p]);
    // Best sum ending here: nums[i] alone, or after the best compatible chain.
    const cur = nums[i] + Math.max(0, best);
    for (let p = pos; p <= m; p += p & -p) if (tree[p] < cur) tree[p] = cur;
    answer = Math.max(answer, cur);
  }
  return answer;
};

module.exports = { maxBalancedSubsequenceSum };
