/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var smallestDivisor = function (nums, threshold) {
  // sum of ceil(x / d), written with integer arithmetic
  const total = (d) => {
    let s = 0;
    for (const x of nums) s += Math.floor((x + d - 1) / d);
    return s;
  };

  let lo = 1;
  let hi = Math.max(...nums); // d = max(nums) gives nums.length <= threshold
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (total(mid) <= threshold) hi = mid; // mid works; a smaller one might too
    else lo = mid + 1; // mid is too small
  }
  return lo;
};

module.exports = { smallestDivisor };
