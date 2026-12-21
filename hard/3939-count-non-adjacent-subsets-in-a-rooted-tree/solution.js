/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countValidSubsets = function (parent, nums, k) {
  const MOD = 1000000007n;
  const n = parent.length;
  // out[v][r] / inn[v][r]: subsets of v's subtree with sum % k == r,
  // with v left out / taken (the empty set counts in out[v][0])
  const out = [], inn = [];
  for (let v = 0; v < n; v++) {
    out.push(new Array(k).fill(0));
    out[v][0] = 1;
    inn.push(new Array(k).fill(0));
    inn[v][nums[v] % k] = 1;
  }
  const M = 1000000007;
  // products of two values below 1e9+7 overflow doubles, so multiply via BigInt
  const mul = (a, b) => Number((BigInt(a) * BigInt(b)) % MOD);
  const combine = (a, b) => { // cyclic convolution modulo k
    const res = new Array(k).fill(0);
    for (let r = 0; r < k; r++) {
      if (a[r] === 0) continue;
      for (let s = 0; s < k; s++) {
        if (b[s] === 0) continue;
        const t = (r + s) % k;
        res[t] = (res[t] + mul(a[r], b[s])) % M;
      }
    }
    return res;
  };
  // parent[i] < i, so going from n - 1 down finishes every child before its parent
  for (let c = n - 1; c >= 1; c--) {
    const p = parent[c];
    const either = out[c].map((x, i) => (x + inn[c][i]) % M);
    out[p] = combine(out[p], either); // p left out: child free
    inn[p] = combine(inn[p], out[c]); // p taken: child must be left out
  }
  return (out[0][0] + inn[0][0] - 1 + M) % M; // drop the empty set
};

module.exports = { countValidSubsets };
