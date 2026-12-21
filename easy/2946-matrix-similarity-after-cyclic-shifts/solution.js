/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {boolean}
 */
var areSimilar = function (mat, k) {
  const n = mat[0].length;
  k %= n;
  for (const row of mat) {
    for (let j = 0; j < n; j++) {
      if (row[j] !== row[(j + k) % n]) return false;
    }
  }
  return true;
};

module.exports = { areSimilar };
