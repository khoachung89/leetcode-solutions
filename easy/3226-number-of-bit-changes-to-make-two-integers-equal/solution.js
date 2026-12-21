/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var minChanges = function (n, k) {
  // only 1 -> 0 changes are allowed, so k's ones must already be in n
  if ((n & k) !== k) return -1;
  let x = n ^ k, cnt = 0;
  while (x) {
    x &= x - 1;
    cnt++;
  }
  return cnt;
};

module.exports = { minChanges };
