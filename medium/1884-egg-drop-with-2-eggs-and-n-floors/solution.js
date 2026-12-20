/**
 * @param {number} n
 * @return {number}
 */
var twoEggDrop = function (n) {
  // With k drops the first egg can split the building into steps of
  // k, k-1, ..., 1 floors, covering k(k+1)/2 floors. Find the smallest such k.
  let k = 0, covered = 0;
  while (covered < n) {
    k++;
    covered += k;
  }
  return k;
};

module.exports = { twoEggDrop };
