/**
 * @param {number} start
 * @param {number} goal
 * @return {number}
 */
var minBitFlips = function (start, goal) {
  let diff = start ^ goal; // 1 exactly where the two numbers disagree
  let count = 0;
  while (diff !== 0) {
    diff &= diff - 1; // clear the lowest set bit
    count++;
  }
  return count;
};

module.exports = { minBitFlips };
