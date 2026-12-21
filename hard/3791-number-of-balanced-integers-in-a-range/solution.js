/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var countBalanced = function (low, high) {
  // balanced numbers in [1, x]
  const countUpto = (x) => {
    if (x < 10) return 0;
    const digits = String(x).split("").map(Number);
    const n = digits.length;
    const OFF = 9 * n; // shift so the alternating sum is a valid index
    // memo[pos][diff] for the non-tight states
    const memo = Array.from({ length: n }, () => new Array(2 * OFF + 1).fill(-1));
    const go = (pos, diff, tight) => {
      if (pos === n) return diff === 0 ? 1 : 0;
      if (!tight && memo[pos][diff + OFF] >= 0) return memo[pos][diff + OFF];
      const limit = tight ? digits[pos] : 9;
      const sign = pos % 2 === 0 ? 1 : -1;
      let total = 0;
      for (let d = 0; d <= limit; d++) total += go(pos + 1, diff + sign * d, tight && d === limit);
      if (!tight) memo[pos][diff + OFF] = total;
      return total;
    };
    // the count includes 0 (all digits zero); 1..9 never balance
    return go(0, 0, true) - 1;
  };
  return countUpto(high) - countUpto(low - 1);
};

module.exports = { countBalanced };
