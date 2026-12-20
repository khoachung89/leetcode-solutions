/**
 * @param {number} k
 * @param {number} n
 * @return {number}
 */
var kMirror = function (k, n) {
  const digits = [];
  const isBaseKPalindrome = (v) => {
    digits.length = 0;
    while (v > 0) {
      digits.push(v % k);
      v = Math.floor(v / k);
    }
    for (let i = 0, j = digits.length - 1; i < j; i++, j--) {
      if (digits[i] !== digits[j]) return false;
    }
    return true;
  };

  let total = 0, found = 0;
  for (let length = 1; ; length++) {
    // Every decimal palindrome of this length, in increasing order, comes from its left half.
    const half = Math.floor((length + 1) / 2);
    const lo = 10 ** (half - 1), hi = 10 ** half;
    for (let left = lo; left < hi; left++) {
      let rest = length % 2 ? Math.floor(left / 10) : left; // odd length: the middle digit is not mirrored
      let v = left;
      while (rest > 0) {
        v = v * 10 + (rest % 10);
        rest = Math.floor(rest / 10);
      }
      if (isBaseKPalindrome(v)) {
        total += v;
        if (++found === n) return total;
      }
    }
  }
};

module.exports = { kMirror };
