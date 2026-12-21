/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var countKReducibleNumbers = function (s, k) {
  const MOD = 1000000007;
  const n = s.length;
  const popcount = (x) => {
    let c = 0;
    while (x) { c += x & 1; x >>= 1; }
    return c;
  };
  // steps[c] = operations needed to bring c down to 1
  const steps = new Array(n + 1).fill(0);
  for (let c = 2; c <= n; c++) steps[c] = 1 + steps[popcount(c)];
  const comb = [];
  for (let i = 0; i <= n; i++) {
    comb.push(new Array(n + 1).fill(0));
    comb[i][0] = 1;
    for (let j = 1; j <= i; j++) comb[i][j] = (comb[i - 1][j - 1] + comb[i - 1][j]) % MOD;
  }
  // withOnes[c] = how many numbers below n have exactly c set bits
  const withOnes = new Array(n + 1).fill(0);
  let ones = 0;
  for (let i = 0; i < n; i++) {
    if (s[i] === "1") {
      const free = n - i - 1;
      for (let j = 0; j <= free; j++) withOnes[ones + j] = (withOnes[ones + j] + comb[free][j]) % MOD;
      ones++;
    }
  }
  let ans = 0;
  for (let c = 1; c <= n; c++) if (1 + steps[c] <= k) ans = (ans + withOnes[c]) % MOD;
  return ans;
};

module.exports = { countKReducibleNumbers };
