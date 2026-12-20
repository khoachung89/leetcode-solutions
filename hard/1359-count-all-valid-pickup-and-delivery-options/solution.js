/**
 * @param {number} n
 * @return {number}
 */
var countOrders = function (n) {
  // Order i can be inserted into the 2(i-1) earlier events in i(2i-1) ways.
  const MOD = 1000000007;
  let ans = 1;
  for (let i = 2; i <= n; i++) {
    ans = (ans * ((i * (2 * i - 1)) % MOD)) % MOD; // < 1e9 * 5e5 < 2^53, exact
  }
  return ans;
};

module.exports = { countOrders };
