/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var constructArray = function (n, k) {
  // 1, 2, ..., n-k-1 only uses the difference 1.
  const result = [];
  for (let v = 1; v < n - k; v++) result.push(v);
  // Then zigzag over n-k..n: lo, hi, lo+1, hi-1, ... gives differences k, k-1, ..., 1.
  let lo = n - k;
  let hi = n;
  while (lo <= hi) {
    result.push(lo++);
    if (lo <= hi) result.push(hi--);
  }
  return result;
};

module.exports = { constructArray };
