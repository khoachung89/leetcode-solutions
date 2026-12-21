/**
 * @param {number[]} value
 * @param {number[]} decay
 * @param {number} m
 * @return {number}
 */
var maxTotalValue = function (value, decay, m) {
  const MOD = 1000000007n;
  const n = value.length;

  // how many gains are >= t (stops early once it exceeds m)
  const countAtLeast = (t) => {
    let c = 0;
    for (let i = 0; i < n; i++) {
      if (value[i] >= t) {
        c += Math.floor((value[i] - t) / decay[i]) + 1;
        if (c > m) return c;
      }
    }
    return c;
  };

  // [sum mod MOD, count] of all gains >= t
  const sumAtLeast = (t) => {
    let s = 0n, c = 0;
    for (let i = 0; i < n; i++) {
      if (value[i] >= t) {
        const cnt = Math.floor((value[i] - t) / decay[i]) + 1;
        c += cnt;
        const bc = BigInt(cnt);
        s += bc * BigInt(value[i]) - (BigInt(decay[i]) * bc * (bc - 1n)) / 2n;
      }
    }
    return [s % MOD, c];
  };

  if (countAtLeast(1) <= m) return Number(sumAtLeast(1)[0]); // every positive gain fits
  // largest threshold t with at least m gains >= t
  let lo = 1, hi = Math.max(...value);
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (countAtLeast(mid) >= m) lo = mid;
    else hi = mid - 1;
  }
  const [s, c] = sumAtLeast(lo + 1); // everything strictly above the threshold
  return Number((s + BigInt(m - c) * BigInt(lo)) % MOD); // fill the rest with gains equal to lo
};

module.exports = { maxTotalValue };
