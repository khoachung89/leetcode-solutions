/**
 * @param {string} num1
 * @param {string} num2
 * @param {number} min_sum
 * @param {number} max_sum
 * @return {number}
 */
var count = function (num1, num2, min_sum, max_sum) {
  const MOD = 1000000007;
  // numbers in [0, s] whose digit sum lies in [min_sum, max_sum]
  const upto = (s) => {
    let free = new Array(max_sum + 1).fill(0); // prefixes already below s, by digit sum
    let tight = 0; // digit sum of the prefix equal to s
    for (const ch of s) {
      const d = ch.charCodeAt(0) - 48;
      const nxt = new Array(max_sum + 1).fill(0);
      for (let t = 0; t <= max_sum; t++) {
        if (free[t] === 0) continue;
        for (let e = 0; e <= 9 && t + e <= max_sum; e++) nxt[t + e] = (nxt[t + e] + free[t]) % MOD;
      }
      for (let e = 0; e < d; e++) { // leave the tight path with a smaller digit
        if (tight + e <= max_sum) nxt[tight + e] = (nxt[tight + e] + 1) % MOD;
      }
      free = nxt;
      tight += d;
    }
    let result = 0;
    for (let t = min_sum; t <= max_sum; t++) result = (result + free[t]) % MOD;
    if (tight >= min_sum && tight <= max_sum) result = (result + 1) % MOD; // s itself
    return result;
  };
  let own = 0;
  for (const ch of num1) own += ch.charCodeAt(0) - 48;
  const extra = own >= min_sum && own <= max_sum ? 1 : 0;
  return (((upto(num2) - upto(num1) + extra) % MOD) + MOD) % MOD;
};

module.exports = { count };
