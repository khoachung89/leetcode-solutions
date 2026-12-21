/**
 * @param {number} n
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var zigZagArrays = function (n, l, r) {
  const MOD = 1000000007;
  const m = r - l + 1;
  // up[v]: arrays whose last step went up and ended on value l + v.
  // By the mirror v -> m-1-v, the "went down" counts are up reversed,
  // so the next up[v] is the sum of up[w] for w >= m - v.
  let up = Array.from({ length: m }, (_, v) => v);
  for (let step = 0; step < n - 2; step++) {
    const next = new Array(m).fill(0);
    let tail = 0;
    for (let v = 1; v < m; v++) {
      tail = (tail + up[m - v]) % MOD;
      next[v] = tail;
    }
    up = next;
  }
  let total = 0;
  for (const x of up) total = (total + x) % MOD;
  return (2 * total) % MOD;
};

module.exports = { zigZagArrays };
