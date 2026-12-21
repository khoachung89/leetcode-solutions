/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxPartitionsAfterOperations = function (s, k) {
  const n = s.length;
  const chars = Array.from(s, (ch) => ch.charCodeAt(0) - 97);
  const popcount = (m) => {
    let c = 0;
    for (; m; m &= m - 1) c++;
    return c;
  };
  // order[p]: positions of the first occurrence of each letter in s[p..], increasing
  const order = new Array(n + 1);
  order[n] = [];
  for (let p = n - 1; p >= 0; p--) {
    order[p] = [p, ...order[p + 1].filter((q) => chars[q] !== chars[p])];
  }
  // first index j >= p where s[p..j] together with mask exceeds k letters
  const endFrom = (p, mask) => {
    let count = popcount(mask);
    for (const pos of order[p]) {
      if (!((mask >> chars[pos]) & 1) && ++count > k) return pos;
    }
    return n;
  };
  // suf[i]: partitions of s[i..] when a fresh partition starts at i
  const suf = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) suf[i] = 1 + suf[endFrom(i, 0)];

  let best = suf[0]; // no change at all
  let done = 0, mask = 0; // partitions closed before the current one, letters of the current one
  for (let i = 0; i < n; i++) {
    const bit = 1 << chars[i];
    if (!(mask & bit) && popcount(mask) === k) {
      done++;
      mask = 0;
    }
    const size = popcount(mask);
    for (let c = 0; c < 26; c++) {
      const cb = 1 << c;
      const total = (mask & cb) || size < k
        ? done + 1 + suf[endFrom(i + 1, mask | cb)] // the new letter joins the current partition
        : done + 2 + suf[endFrom(i + 1, cb)]; // it closes the current one and opens another at i
      best = Math.max(best, total);
    }
    mask |= bit;
  }
  return best;
};

module.exports = { maxPartitionsAfterOperations };
