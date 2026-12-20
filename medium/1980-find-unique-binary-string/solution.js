/**
 * @param {string[]} nums
 * @return {string}
 */
var findDifferentBinaryString = function (nums) {
  // Cantor's diagonal: differ from the i-th string at position i
  return nums.map((s, i) => (s[i] === "0" ? "1" : "0")).join("");
};

module.exports = { findDifferentBinaryString };
