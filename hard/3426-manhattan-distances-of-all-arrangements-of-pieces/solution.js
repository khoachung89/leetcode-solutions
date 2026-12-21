const MOD = 1000000007;

// (a * b) % MOD without leaving the safe integer range.
const mulMod = (a, b) => ((a * Math.floor(b / 65536)) % MOD * 65536 + a * (b % 65536)) % MOD;

const powMod = (base, exp) => {
  let result = 1;
  base %= MOD;
  while (exp > 0) {
    if (exp & 1) result = mulMod(result, base);
    base = mulMod(base, base);
    exp = Math.floor(exp / 2);
  }
  return result;
};

/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var distanceSum = function (m, n, k) {
  const cells = m * n;
  // Sum of Manhattan distances over all unordered pairs of cells.
  let pairSum = 0;
  for (let d = 1; d < m; d++) pairSum = (pairSum + mulMod(mulMod((d * (m - d)) % MOD, n), n)) % MOD;
  for (let d = 1; d < n; d++) pairSum = (pairSum + mulMod(mulMod((d * (n - d)) % MOD, m), m)) % MOD;

  // Each pair appears in C(cells - 2, k - 2) arrangements.
  const top = cells - 2, bottom = k - 2;
  const fact = new Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mulMod(fact[i - 1], i);
  const ways = mulMod(fact[top], powMod(mulMod(fact[bottom], fact[top - bottom]), MOD - 2));
  return mulMod(pairSum, ways);
};

module.exports = { distanceSum };
