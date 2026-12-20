/**
 * @param {number} n
 * @return {number}
 */
var numOfWays = function (n) {
  const MOD = 1000000007;
  let aba = 6; // rows whose two ends share a colour
  let abc = 6; // rows with three distinct colours
  for (let i = 1; i < n; i++) {
    const nextAba = (3 * aba + 2 * abc) % MOD;
    const nextAbc = (2 * aba + 2 * abc) % MOD;
    aba = nextAba;
    abc = nextAbc;
  }
  return (aba + abc) % MOD;
};

module.exports = { numOfWays };
