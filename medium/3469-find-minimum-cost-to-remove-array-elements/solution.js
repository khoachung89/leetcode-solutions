/**
 * @param {number[]} nums
 * @return {number}
 */
var minCost = function (nums) {
  const n = nums.length;
  // State (i, j): nums[j] is the one element carried over and nums[i..] is untouched.
  // i is always odd: 1, 3, 5, ...  Start from the last such i that is <= n.
  const last = n % 2 === 1 ? n : n - 1;
  let nxt;
  if (last === n) nxt = nums.slice(); // nothing left but the carried element
  else nxt = nums.slice(0, n - 1).map((v) => Math.max(v, nums[n - 1]));
  for (let i = last - 2; i >= 1; i -= 2) {
    const a = nums[i], b = nums[i + 1];
    const cur = new Array(i);
    for (let j = 0; j < i; j++) {
      const c = nums[j];
      cur[j] = Math.min(
        Math.max(a, b) + nxt[j],     // remove nums[i], nums[i+1]; keep nums[j]
        Math.max(c, a) + nxt[i + 1], // keep nums[i+1]
        Math.max(c, b) + nxt[i],     // keep nums[i]
      );
    }
    nxt = cur;
  }
  return nxt[0];
};

module.exports = { minCost };
