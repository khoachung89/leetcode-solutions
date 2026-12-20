/**
 * @param {number} n
 * @return {number}
 */
var numDupDigitsAtMostN = function (n) {
  // ways to fill k positions with distinct digits picked from m choices
  const perm = (m, k) => {
    let result = 1;
    for (let i = 0; i < k; i++) result *= m - i;
    return result;
  };

  const digits = String(n + 1).split("").map(Number); // count distinct-digit numbers < n + 1
  const length = digits.length;
  let unique = 0;

  // shorter numbers: first digit 1-9, the rest distinct from 9 remaining digits
  for (let k = 1; k < length; k++) unique += 9 * perm(9, k - 1);

  // same length, below n + 1: fix a prefix, put a smaller unused digit at i
  const seen = new Set();
  for (let i = 0; i < length; i++) {
    const d = digits[i];
    for (let x = i === 0 ? 1 : 0; x < d; x++) {
      if (!seen.has(x)) unique += perm(9 - i, length - i - 1);
    }
    if (seen.has(d)) break;
    seen.add(d);
  }

  return n - unique;
};

module.exports = { numDupDigitsAtMostN };
