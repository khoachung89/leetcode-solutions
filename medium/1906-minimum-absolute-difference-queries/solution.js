/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var minDifference = function (nums, queries) {
  const MAXV = 100, W = MAXV + 1;
  // pre[i * W + v] = how many times value v occurs in nums[0..i-1]
  const pre = new Int32Array((nums.length + 1) * W);
  for (let i = 0; i < nums.length; i++) {
    for (let v = 1; v <= MAXV; v++) pre[(i + 1) * W + v] = pre[i * W + v];
    pre[(i + 1) * W + nums[i]]++;
  }
  const ans = [];
  for (const [l, r] of queries) {
    const hi = (r + 1) * W, lo = l * W;
    let best = Infinity, last = -1; // previous value present in the range
    for (let v = 1; v <= MAXV; v++) {
      if (pre[hi + v] - pre[lo + v] > 0) {
        if (last !== -1 && v - last < best) best = v - last;
        last = v;
      }
    }
    ans.push(best === Infinity ? -1 : best);
  }
  return ans;
};

module.exports = { minDifference };
