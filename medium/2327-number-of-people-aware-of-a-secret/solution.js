/**
 * @param {number} n
 * @param {number} delay
 * @param {number} forget
 * @return {number}
 */
var peopleAwareOfSecret = function (n, delay, forget) {
  const MOD = 1_000_000_007;
  const learned = new Array(n + 1).fill(0); // learned[d]: people who first hear it on day d
  learned[1] = 1;
  let sharing = 0; // people allowed to share today
  for (let day = 2; day <= n; day++) {
    if (day - delay >= 1) sharing += learned[day - delay]; // start sharing today
    if (day - forget >= 1) sharing -= learned[day - forget]; // forget today
    sharing = ((sharing % MOD) + MOD) % MOD;
    learned[day] = sharing;
  }
  let total = 0;
  for (let day = Math.max(1, n - forget + 1); day <= n; day++) total = (total + learned[day]) % MOD;
  return total;
};

module.exports = { peopleAwareOfSecret };
