/**
 * @param {number} n
 * @return {number}
 */
var minDays = function (n) {
  const memo = new Map();
  const go = (x) => {
    if (x <= 1) return x;
    if (memo.has(x)) return memo.get(x);
    // eat single oranges until x is divisible, then take the big step
    const res = 1 + Math.min((x % 2) + go(Math.floor(x / 2)), (x % 3) + go(Math.floor(x / 3)));
    memo.set(x, res);
    return res;
  };
  return go(n);
};

module.exports = { minDays };
