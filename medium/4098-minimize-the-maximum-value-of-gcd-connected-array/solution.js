/**
 * @param {number} n
 * @param {number} index
 * @param {number} value
 * @return {number}
 */
var minimumMaxValue = function (n, index, value) {
  if (value === 1) return -1; // gcd(1, x) = 1, so 1 can have no neighbour
  const smallestPrimeFactor = (v) => {
    if (v % 2 === 0) return 2;
    for (let f = 3; f * f <= v; f += 2) if (v % f === 0) return f;
    return v;
  };
  const p = smallestPrimeFactor(value);
  // Longest chain below value: an even value steps down by 2; an odd value first drops by p.
  const longestBelow = value % 2 === 0 ? value / 2 - 1 : (value - p) / 2;
  if (longestBelow < index) return -1;
  const after = n - 1 - index;
  if (after === 0) return value;
  if (value % 2 === 0) return value + 2 * after;
  return value + p + 2 * (after - 1);
};

module.exports = { minimumMaxValue };
