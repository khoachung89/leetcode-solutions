/**
 * @param {number} low
 * @param {number} high
 * @param {number} k
 * @return {number}
 */
var numberOfBeautifulIntegers = function (low, high, k) {
  // Beautiful integers in 1..n.
  const count = (n) => {
    if (n <= 0) return 0;
    const digits = String(n).split("").map(Number);
    const size = digits.length;
    // memo for non-tight states, key = ((pos * 21 + diff + 10) * k + rem) * 2 + started
    const memo = new Map();
    const go = (pos, diff, rem, started, tight) => {
      // diff = (#even digits) - (#odd digits); rem = value mod k so far.
      if (pos === size) return started && diff === 0 && rem === 0 ? 1 : 0;
      const key = ((pos * 21 + diff + 10) * k + rem) * 2 + (started ? 1 : 0);
      if (!tight && memo.has(key)) return memo.get(key);
      const limit = tight ? digits[pos] : 9;
      let total = 0;
      for (let d = 0; d <= limit; d++) {
        const nowStarted = started || d !== 0;
        let nd = diff;
        if (nowStarted) nd += d % 2 === 0 ? 1 : -1;
        total += go(pos + 1, nd, (rem * 10 + d) % k, nowStarted, tight && d === limit);
      }
      if (!tight) memo.set(key, total);
      return total;
    };
    return go(0, 0, 0, false, true);
  };
  return count(high) - count(low - 1);
};

module.exports = { numberOfBeautifulIntegers };
