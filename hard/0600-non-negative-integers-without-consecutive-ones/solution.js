/**
 * @param {number} n
 * @return {number}
 */
var findIntegers = function (n) {
  // fib[k] = number of k-bit strings (leading zeros allowed) with no "11".
  const fib = [1, 2];
  for (let k = 2; k < 32; k++) fib.push(fib[k - 1] + fib[k - 2]);
  let count = 0, prev = 0;
  for (let k = 30; k >= 0; k--) {
    if ((n >> k) & 1) {
      // Put 0 here instead: the k lower bits are then free (no "11" inside).
      count += fib[k];
      if (prev) return count; // n itself has "11"; every valid number <= n is counted
      prev = 1;
    } else {
      prev = 0;
    }
  }
  return count + 1; // n itself is valid
};

module.exports = { findIntegers };
