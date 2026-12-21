/**
 * @param {string} l
 * @param {string} r
 * @param {number} b
 * @return {number}
 */
var countNumbers = function (l, r, b) {
  const MOD = 1000000007;

  // repeated long division of the decimal digit list by b
  const toBase = (s) => {
    let num = Array.from(s, (c) => c.charCodeAt(0) - 48);
    const out = [];
    while (num.length > 0) {
      const rest = [];
      let rem = 0;
      for (const d of num) {
        rem = rem * 10 + d;
        const q = Math.floor(rem / b);
        if (rest.length > 0 || q > 0) rest.push(q);
        rem %= b;
      }
      out.push(rem);
      num = rest;
    }
    if (out.length === 0) out.push(0);
    return out.reverse();
  };

  const nonDecreasing = (ds) => {
    for (let i = 0; i + 1 < ds.length; i++) if (ds[i] > ds[i + 1]) return false;
    return true;
  };

  // binomials up to (digits + b) choose (b - 1)
  const size = r.length * 4 + b + 2;
  const comb = [];
  for (let i = 0; i < size; i++) {
    comb.push(new Array(b).fill(0));
    comb[i][0] = 1;
    for (let j = 1; j <= Math.min(i, b - 1); j++) comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD;
  }

  // numbers in [0, X] whose base-b digits never decrease (leading zeros allowed)
  const countUpTo = (ds) => {
    const n = ds.length;
    let total = 0;
    let prev = 0;
    for (let i = 0; i < n; i++) {
      const x = ds[i];
      const rem = n - i - 1;
      for (let d = prev; d < x; d++) total = (total + comb[rem + b - 1 - d][b - 1 - d]) % MOD;
      if (x < prev) return total;
      prev = x;
    }
    return (total + 1) % MOD;
  };

  const lo = toBase(l);
  const ans = countUpTo(toBase(r)) - countUpTo(lo) + (nonDecreasing(lo) ? 1 : 0);
  return ((ans % MOD) + MOD) % MOD;
};

module.exports = { countNumbers };
