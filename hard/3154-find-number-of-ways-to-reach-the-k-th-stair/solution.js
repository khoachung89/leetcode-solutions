/**
 * @param {number} k
 * @return {number}
 */
var waysToReachStair = function (k) {
  // binomial coefficients C(n, r) for n up to 32 (all below 2^53)
  const C = [];
  for (let n = 0; n <= 32; n++) {
    C.push(new Array(n + 1).fill(1));
    for (let r = 1; r < n; r++) C[n][r] = C[n - 1][r - 1] + C[n - 1][r];
  }
  let total = 0;
  for (let j = 0; j < 32; j++) {
    const d = 2 ** j - k;
    if (d >= 0 && d <= j + 1) total += C[j + 1][d];
  }
  return total;
};

module.exports = { waysToReachStair };
