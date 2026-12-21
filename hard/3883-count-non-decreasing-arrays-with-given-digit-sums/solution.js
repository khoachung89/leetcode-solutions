/**
 * @param {number[]} digitSum
 * @return {number}
 */
var countArrays = function (digitSum) {
  const MOD = 1000000007;
  const MAXV = 5000;
  const dsum = new Int32Array(MAXV + 1);
  for (let v = 1; v <= MAXV; v++) dsum[v] = dsum[Math.floor(v / 10)] + (v % 10);
  // ways[v]: valid prefixes whose last element is v
  let ways = new Array(MAXV + 1);
  for (let v = 0; v <= MAXV; v++) ways[v] = dsum[v] === digitSum[0] ? 1 : 0;
  for (let i = 1; i < digitSum.length; i++) {
    const next = new Array(MAXV + 1).fill(0);
    let running = 0; // sum of ways[u] for u <= v
    for (let v = 0; v <= MAXV; v++) {
      running = (running + ways[v]) % MOD;
      if (dsum[v] === digitSum[i]) next[v] = running;
    }
    ways = next;
  }
  let total = 0;
  for (const w of ways) total = (total + w) % MOD;
  return total;
};

module.exports = { countArrays };
