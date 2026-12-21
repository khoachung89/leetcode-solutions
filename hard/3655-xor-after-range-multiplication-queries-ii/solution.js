const MOD = 1000000007;

// (a * b) % MOD without leaving the exact range of doubles
function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function powMod(b, e) {
  let r = 1;
  b %= MOD;
  while (e > 0) {
    if (e & 1) r = mulMod(r, b);
    b = mulMod(b, b);
    e = Math.floor(e / 2);
  }
  return r;
}

/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var xorAfterQueries = function (nums, queries) {
  const n = nums.length;
  const a = nums.map((x) => x % MOD);
  const block = Math.max(1, Math.floor(Math.sqrt(n)));
  const small = new Map(); // step k -> queries with that small step
  for (const [l, r, k, v] of queries) {
    if (k >= block) {
      for (let idx = l; idx <= r; idx += k) a[idx] = mulMod(a[idx], v);
    } else {
      if (!small.has(k)) small.set(k, []);
      small.get(k).push([l, r, v]);
    }
  }
  for (const [k, qs] of small) {
    // multiplicative difference array along each residue chain of step k
    const diff = new Array(n).fill(1);
    for (const [l, r, v] of qs) {
      diff[l] = mulMod(diff[l], v);
      const stop = l + Math.floor((r - l) / k) * k + k;
      if (stop < n) diff[stop] = mulMod(diff[stop], powMod(v, MOD - 2));
    }
    for (let i = 0; i < n; i++) {
      if (i >= k) diff[i] = mulMod(diff[i], diff[i - k]);
      if (diff[i] !== 1) a[i] = mulMod(a[i], diff[i]);
    }
  }
  let ans = 0;
  for (const x of a) ans ^= x;
  return ans;
};

module.exports = { xorAfterQueries };
