/**
 * @param {number} k
 * @return {number}
 */
var minAllOneMultiple = function (k) {
  // a number ending in 1 is never divisible by 2 or 5
  if (k % 2 === 0 || k % 5 === 0) return -1;
  let rem = 0;
  // among k remainders one must repeat, and for such k the first repeat is 0
  for (let length = 1; length <= k; length++) {
    rem = (rem * 10 + 1) % k;
    if (rem === 0) return length;
  }
  return -1;
};

module.exports = { minAllOneMultiple };
