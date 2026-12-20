/**
 * @param {number[]} nums
 * @return {number}
 */
var getMaxLen = function (nums) {
  let pos = 0; // longest subarray ending here with a positive product
  let neg = 0; // ... with a negative product
  let best = 0;
  for (const x of nums) {
    if (x === 0) {
      pos = 0;
      neg = 0;
    } else if (x > 0) {
      pos = pos + 1;
      neg = neg > 0 ? neg + 1 : 0;
    } else {
      const newPos = neg > 0 ? neg + 1 : 0;
      neg = pos + 1;
      pos = newPos;
    }
    best = Math.max(best, pos);
  }
  return best;
};

module.exports = { getMaxLen };
