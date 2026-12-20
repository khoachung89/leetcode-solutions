/**
 * @param {number[]} nums
 * @param {number} p
 * @return {number}
 */
var minSubarray = function (nums, p) {
  let need = 0;
  for (const x of nums) need = (need + x) % p; // the removed part must have this remainder
  if (need === 0) return 0;
  const last = new Map([[0, -1]]); // prefix remainder -> latest index where it occurred
  const n = nums.length;
  let best = n;
  let prefix = 0;
  for (let i = 0; i < n; i++) {
    prefix = (prefix + nums[i]) % p;
    const want = (prefix - need + p) % p;
    const j = last.get(want);
    if (j !== undefined) best = Math.min(best, i - j);
    last.set(prefix, i);
  }
  return best < n ? best : -1;
};

module.exports = { minSubarray };
