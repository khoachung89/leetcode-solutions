/**
 * @param {number} n
 * @return {number}
 */
var primePalindrome = function (n) {
  // Every even-length palindrome is divisible by 11, so apart from 11 itself only
  // odd-length palindromes can be prime.
  if (n >= 8 && n <= 11) return 11;
  const isPrime = (x) => {
    if (x < 2) return false;
    if (x % 2 === 0) return x === 2;
    for (let d = 3; d * d <= x; d += 2) if (x % d === 0) return false;
    return true;
  };
  // Mirroring the root 1, 2, 3, ... (without repeating its last digit) yields the
  // odd-length palindromes in increasing order.
  for (let root = 1; ; root++) {
    const s = String(root);
    const p = Number(s + s.slice(0, -1).split("").reverse().join(""));
    if (p >= n && isPrime(p)) return p;
  }
};

module.exports = { primePalindrome };
