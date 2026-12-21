/**
 * @param {number[][]} mat
 * @return {number}
 */
var mostFrequentPrime = function (mat) {
  const isPrime = (v) => {
    if (v % 2 === 0) return v === 2;
    for (let f = 3; f * f <= v; f += 2) if (v % f === 0) return false;
    return true;
  };
  const m = mat.length, n = mat[0].length;
  const dirs = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  const freq = new Map();
  const primeCache = new Map();
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      for (const [di, dj] of dirs) {
        let r = i + di, c = j + dj, v = mat[i][j];
        while (r >= 0 && r < m && c >= 0 && c < n) {
          v = v * 10 + mat[r][c]; // each extension has at least 2 digits, so v > 10
          if (!primeCache.has(v)) primeCache.set(v, isPrime(v));
          if (primeCache.get(v)) freq.set(v, (freq.get(v) || 0) + 1);
          r += di;
          c += dj;
        }
      }
    }
  }
  let best = -1, bestCount = 0;
  for (const [v, cnt] of freq) {
    if (cnt > bestCount || (cnt === bestCount && v > best)) {
      best = v;
      bestCount = cnt;
    }
  }
  return best;
};

module.exports = { mostFrequentPrime };
