/**
 * @param {number} k
 * @return {number}
 */
var smallestRepunitDivByK = function (k) {
  if (k % 2 === 0 || k % 5 === 0) return -1; // a number ending in 1 is never divisible by 2 or 5
  let remainder = 0;
  for (let length = 1; length <= k; length++) { // only k remainders exist
    remainder = (remainder * 10 + 1) % k;
    if (remainder === 0) return length;
  }
  return -1;
};

module.exports = { smallestRepunitDivByK };
