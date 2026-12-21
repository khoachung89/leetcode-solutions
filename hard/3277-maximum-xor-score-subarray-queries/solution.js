/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var maximumSubarrayXor = function (nums, queries) {
  const n = nums.length;
  // queries grouped by their left end
  const byLeft = Array.from({ length: n }, () => []);
  queries.forEach(([l, r], qi) => byLeft[l].push([r, qi]));

  // f[j]    = score of nums[i..j]   (score(i, j) = score(i, j-1) ^ score(i+1, j))
  // best[j] = max score over all subarrays inside nums[i..j]
  const f = new Int32Array(n);
  const best = new Int32Array(n);
  const answer = new Array(queries.length).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    f[i] = nums[i];
    best[i] = nums[i];
    for (let j = i + 1; j < n; j++) {
      f[j] = f[j - 1] ^ f[j]; // f[j] still holds row i+1 before the update
      best[j] = Math.max(f[j], best[j - 1], best[j]);
    }
    for (const [r, qi] of byLeft[i]) answer[qi] = best[r];
  }
  return answer;
};

module.exports = { maximumSubarrayXor };
