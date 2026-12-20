/**
 * @param {number} n
 * @return {number}
 */
var clumsy = function (n) {
  // Groups of four numbers k, k-1, k-2, k-3 read as (k * (k-1) / (k-2)) + (k-3);
  // the first group's product-quotient is added, every later one subtracted.
  const head = (k) => {
    let v = k;
    if (k >= 2) v *= k - 1;
    if (k >= 3) v = Math.floor(v / (k - 2)); // positive values: floor == truncation
    return v;
  };
  let result = head(n) + (n >= 4 ? n - 3 : 0);
  for (let k = n - 4; k >= 1; k -= 4) {
    result -= head(k);
    if (k >= 4) result += k - 3;
  }
  return result;
};

module.exports = { clumsy };
