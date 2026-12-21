/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumK = function (nums) {
  const ok = (k) => {
    let ops = 0;
    for (const x of nums) ops += Math.floor((x + k - 1) / k); // ceil(x / k)
    return ops <= k * k;
  };
  // ops(k) shrinks and k*k grows as k grows, so ok() is monotone
  let lo = 1, hi = 100000;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ok(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
};

module.exports = { minimumK };
