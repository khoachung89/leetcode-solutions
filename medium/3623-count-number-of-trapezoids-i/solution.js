/**
 * @param {number[][]} points
 * @return {number}
 */
var countTrapezoids = function (points) {
  const MOD = 1000000007n;
  const rows = new Map();
  for (const [, y] of points) rows.set(y, (rows.get(y) || 0) + 1);
  let ans = 0n;
  let prefix = 0n; // sum of horizontal-segment counts on the rows seen so far
  for (const cnt of rows.values()) {
    const seg = BigInt(cnt) * BigInt(cnt - 1) / 2n % MOD;
    ans = (ans + seg * prefix) % MOD;
    prefix = (prefix + seg) % MOD;
  }
  return Number(ans);
};

module.exports = { countTrapezoids };
