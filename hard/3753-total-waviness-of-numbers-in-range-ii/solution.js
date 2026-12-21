/**
 * Total waviness of all numbers in 0..limit (digit DP).
 * @param {number} limit
 * @return {number}
 */
function upto(limit) {
  if (limit < 100) return 0;
  const digits = String(limit).split("").map(Number);
  const n = digits.length;
  // memo key: pos, pp, p (10 = not started yet); value [count, total waviness]
  const memo = new Map();
  function go(pos, pp, p, tight) {
    if (pos === n) return [1, 0];
    const key = (pos * 11 + pp) * 11 + p;
    if (!tight && memo.has(key)) return memo.get(key);
    let cnt = 0;
    let tot = 0;
    const top = tight ? digits[pos] : 9;
    for (let d = 0; d <= top; d++) {
      const nt = tight && d === top;
      let c, t;
      if (p === 10 && d === 0) {
        [c, t] = go(pos + 1, 10, 10, nt); // still a leading zero
      } else {
        [c, t] = go(pos + 1, p, d, nt);
        if (pp !== 10 && ((p > pp && p > d) || (p < pp && p < d))) t += c;
      }
      cnt += c;
      tot += t;
    }
    const res = [cnt, tot];
    if (!tight) memo.set(key, res);
    return res;
  }
  return go(0, 10, 10, true)[1];
}

/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var totalWaviness = function (num1, num2) {
  return upto(num2) - upto(num1 - 1);
};

module.exports = { totalWaviness };
