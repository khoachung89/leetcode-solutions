/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minOperations = function (s, k) {
  const n = s.length;
  let z = 0;
  for (const ch of s) if (ch === "0") z++;
  if (z === 0) return 0;
  // if any number of operations works, one at most n + 2 does
  for (let m = 1; m <= n + 2; m++) {
    const total = m * k; // flips spent
    if (total < z || (total - z) % 2 !== 0) continue;
    // zeros need an odd count, ones an even count, each at most m
    const cap = m % 2 === 1 ? z * m + (n - z) * (m - 1) : z * (m - 1) + (n - z) * m;
    if (total <= cap) return m;
  }
  return -1;
};

module.exports = { minOperations };
