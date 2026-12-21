/**
 * @param {string} num
 * @return {number}
 */
var minimumOperations = function (num) {
  const n = num.length;
  // Fallback: delete everything (n) or keep a single '0' (n - 1).
  let best = num.includes("0") ? n - 1 : n;
  for (const [a, b] of ["00", "25", "50", "75"]) {
    const j = num.lastIndexOf(b);
    if (j <= 0) continue;
    const i = num.lastIndexOf(a, j - 1);
    // keep num[0..i] and num[j]; delete the rest
    if (i >= 0) best = Math.min(best, n - i - 2);
  }
  return best;
};

module.exports = { minimumOperations };
