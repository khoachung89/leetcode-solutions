/**
 * @param {number[][]} conversions
 * @return {number[]}
 */
var baseUnitConversion = function (conversions) {
  const MOD = 1000000007n;
  const n = conversions.length + 1;
  const adj = Array.from({ length: n }, () => []);
  for (const [s, t, f] of conversions) adj[s].push([t, f]);
  // one unit of type 0 equals ans[i] units of type i
  const ans = new Array(n).fill(0);
  ans[0] = 1;
  const queue = [0];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    for (const [v, f] of adj[u]) {
      ans[v] = Number((BigInt(ans[u]) * BigInt(f)) % MOD);
      queue.push(v);
    }
  }
  return ans;
};

module.exports = { baseUnitConversion };
