/**
 * @param {number} n
 * @return {number}
 */
var countVowelPermutation = function (n) {
  const MOD = 1000000007;
  // number of valid strings of the current length ending in each vowel
  let a = 1, e = 1, i = 1, o = 1, u = 1;
  for (let step = 1; step < n; step++) {
    const na = (e + i + u) % MOD; // 'a' may follow 'e', 'i', 'u'
    const ne = (a + i) % MOD; // 'e' may follow 'a', 'i'
    const ni = (e + o) % MOD; // 'i' may follow 'e', 'o'
    const no = i; // 'o' may follow 'i'
    const nu = (i + o) % MOD; // 'u' may follow 'i', 'o'
    a = na; e = ne; i = ni; o = no; u = nu;
  }
  return (a + e + i + o + u) % MOD;
};

module.exports = { countVowelPermutation };
