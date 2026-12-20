/**
 * @param {string} n
 * @return {string}
 */
var smallestGoodBase = function (n) {
  const num = BigInt(n); // n can exceed 2^53, so use BigInt
  const bits = num.toString(2).length;
  // m = number of digits minus one; more digits means a smaller base
  for (let m = bits - 1; m >= 2; m--) {
    let lo = 2n;
    let hi = BigInt(Math.floor(Math.pow(Number(num), 1 / m))) + 1n;
    while (lo <= hi) {
      const k = (lo + hi) / 2n;
      const cmp = compare(k, m, num);
      if (cmp === 0) return k.toString();
      if (cmp < 0) lo = k + 1n;
      else hi = k - 1n;
    }
  }
  return (num - 1n).toString(); // "11" in base n - 1 always works
};

// Sign of (1 + k + ... + k^m) - num, stopping early once the sum passes num.
function compare(k, m, num) {
  let total = 1n;
  let power = 1n;
  for (let i = 0; i < m; i++) {
    power *= k;
    total += power;
    if (total > num) return 1;
  }
  return total === num ? 0 : -1;
}

module.exports = { smallestGoodBase };
