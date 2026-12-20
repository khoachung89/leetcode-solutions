/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function (arr, k) {
  const count = new Map();
  for (const s of arr) count.set(s, (count.get(s) || 0) + 1);
  for (const s of arr) {
    if (count.get(s) === 1) {
      k--;
      if (k === 0) return s;
    }
  }
  return "";
};

module.exports = { kthDistinct };
