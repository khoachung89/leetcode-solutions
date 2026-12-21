/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var countGoodIntegers = function (n, k) {
  const fact = [1];
  for (let i = 1; i <= n; i++) fact.push(fact[i - 1] * i);

  // every k-palindromic n-digit number is built from its first half
  const half = Math.floor((n + 1) / 2);
  const seen = new Set();
  for (let left = 10 ** (half - 1); left < 10 ** half; left++) {
    const s = String(left);
    const pal = s + s.split("").reverse().join("").slice(n % 2);
    if (Number(pal) % k === 0) {
      // the digit multiset is what matters
      seen.add(pal.split("").sort().join(""));
    }
  }

  let total = 0;
  for (const key of seen) {
    const counts = new Array(10).fill(0);
    for (const ch of key) counts[ch.charCodeAt(0) - 48]++;
    // arrangements of this multiset whose first digit is not zero
    let denom = 1;
    for (const c of counts) denom *= fact[c];
    total += ((n - counts[0]) * fact[n - 1]) / denom;
  }
  return total;
};

module.exports = { countGoodIntegers };
