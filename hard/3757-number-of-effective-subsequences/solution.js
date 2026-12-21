const MOD = 1000000007;

/**
 * @param {number[]} nums
 * @return {number}
 */
var countEffective = function (nums) {
  const n = nums.length;
  let total = 0;
  for (const x of nums) total |= x;
  const bits = [];
  for (let b = 0; b < 31; b++) if ((total >> b) & 1) bits.push(b);
  const m = bits.length;
  // Compress every number to the m bits of total.
  const f = new Array(1 << m).fill(0);
  for (const x of nums) {
    let c = 0;
    for (let i = 0; i < m; i++) if ((x >> bits[i]) & 1) c |= 1 << i;
    f[c]++;
  }
  // Sum over subsets: f[mask] = how many numbers fit inside mask.
  for (let i = 0; i < m; i++)
    for (let mask = 0; mask < 1 << m; mask++) if ((mask >> i) & 1) f[mask] += f[mask ^ (1 << i)];
  const pow2 = new Array(n + 1).fill(1);
  for (let i = 0; i < n; i++) pow2[i + 1] = (pow2[i] * 2) % MOD;
  const full = (1 << m) - 1;
  // Inclusion-exclusion: kept sets whose OR is exactly total.
  let keep = 0;
  for (let mask = 0; mask < 1 << m; mask++) {
    let missing = full ^ mask;
    let parity = 0;
    while (missing) {
      missing &= missing - 1;
      parity ^= 1;
    }
    keep = parity ? keep - pow2[f[mask]] : keep + pow2[f[mask]];
    keep %= MOD;
  }
  return (((pow2[n] - keep) % MOD) + MOD) % MOD;
};

module.exports = { countEffective };
