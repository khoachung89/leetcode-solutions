/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarraySum = function (nums) {
  const top = Math.max(...nums);
  if (top < 0) return top; // removing never beats the single largest element
  const n = nums.length;
  let size = 1;
  while (size < n) size *= 2;
  // each node: total, best prefix, best suffix, best subarray (prefix/suffix may be empty;
  // best is >= 0 here, which is safe because some element is >= 0)
  const tot = new Float64Array(2 * size);
  const pre = new Float64Array(2 * size);
  const suf = new Float64Array(2 * size);
  const best = new Float64Array(2 * size);
  const setLeaf = (i, v) => {
    let p = size + i;
    tot[p] = v;
    pre[p] = suf[p] = best[p] = Math.max(v, 0);
    p >>= 1;
    while (p) {
      const l = 2 * p, r = l + 1;
      tot[p] = tot[l] + tot[r];
      pre[p] = Math.max(pre[l], tot[l] + pre[r]);
      suf[p] = Math.max(suf[r], tot[r] + suf[l]);
      best[p] = Math.max(best[l], best[r], suf[l] + pre[r]);
      p >>= 1;
    }
  };
  for (let i = 0; i < n; i++) setLeaf(i, nums[i]);
  let ans = best[1];
  const positions = new Map();
  for (let i = 0; i < n; i++) {
    if (nums[i] < 0) {
      if (!positions.has(nums[i])) positions.set(nums[i], []);
      positions.get(nums[i]).push(i);
    }
  }
  for (const [v, idx] of positions) {
    for (const i of idx) setLeaf(i, 0); // deleting v is the same as turning it into 0
    ans = Math.max(ans, best[1]);
    for (const i of idx) setLeaf(i, v);
  }
  return ans;
};

module.exports = { maxSubarraySum };
