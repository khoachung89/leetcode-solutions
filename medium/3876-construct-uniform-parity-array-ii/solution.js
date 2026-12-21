/**
 * @param {number[]} nums1
 * @return {boolean}
 */
var uniformArray = function (nums1) {
  // All even: keep everything. Otherwise we need all odd, which works exactly
  // when the smallest value is odd (every even value can then subtract it).
  let allEven = true;
  let min = Infinity;
  for (const v of nums1) {
    if (v % 2 !== 0) allEven = false;
    if (v < min) min = v;
  }
  return allEven || min % 2 === 1;
};

module.exports = { uniformArray };
