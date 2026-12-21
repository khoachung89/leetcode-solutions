/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var nthSmallest = function (n, k) {
  // C[i][j] = binomial(i, j) for i <= 50 (all values stay below 2^53)
  const C = Array.from({ length: 51 }, () => new Array(51).fill(0));
  for (let i = 0; i <= 50; i++) {
    C[i][0] = 1;
    for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j];
  }
  let ans = 0;
  for (let p = 49; p >= 0 && k > 0; p--) {
    const below = C[p][k];
    if (n > below) {
      ans += Math.pow(2, p); // bit p is new, so adding equals setting it
      n -= below;
      k--;
    }
  }
  return ans;
};

module.exports = { nthSmallest };
