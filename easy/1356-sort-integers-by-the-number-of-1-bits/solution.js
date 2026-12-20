function popcount(x) {
  let c = 0;
  while (x) {
    x &= x - 1; // clear the lowest set bit
    c++;
  }
  return c;
}

/**
 * @param {number[]} arr
 * @return {number[]}
 */
var sortByBits = function (arr) {
  // Sort by (number of set bits, value).
  return arr.slice().sort((a, b) => popcount(a) - popcount(b) || a - b);
};

module.exports = { sortByBits };
