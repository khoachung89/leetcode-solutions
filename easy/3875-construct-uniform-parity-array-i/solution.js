/**
 * @param {number[]} nums1
 * @return {boolean}
 */
var uniformArray = function (nums1) {
  // All even: keep everything. Otherwise subtract one odd value from every even
  // value, which turns it odd, and keep the odd values: always possible.
  return true;
};

module.exports = { uniformArray };
