/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getPermutation = function (n, k) {
  const digits = [];
  for (let d = 1; d <= n; d++) digits.push(String(d));
  const fact = new Array(n).fill(1); // fact[i] = i!
  for (let i = 1; i < n; i++) fact[i] = fact[i - 1] * i;
  k -= 1; // switch to a 0-based rank
  let result = "";
  for (let pos = n - 1; pos >= 0; pos--) {
    // Each choice of the leading digit covers pos! permutations of the rest.
    const index = Math.floor(k / fact[pos]);
    k %= fact[pos];
    result += digits.splice(index, 1)[0];
  }
  return result;
};

module.exports = { getPermutation };
