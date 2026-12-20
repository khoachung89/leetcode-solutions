/**
 * @param {string[]} digits
 * @param {number} n
 * @return {number}
 */
var atMostNGivenDigitSet = function (digits, n) {
  const s = String(n);
  const L = s.length;
  const k = digits.length;
  let total = 0;
  // every number with fewer digits than n
  for (let len = 1; len < L; len++) total += k ** len;
  // numbers with exactly L digits, built from the left
  for (let i = 0; i < L; i++) {
    const c = s[i];
    let smaller = 0;
    for (const d of digits) if (d < c) smaller++;
    total += smaller * k ** (L - i - 1); // any digit may follow a smaller one
    if (!digits.includes(c)) return total; // no tie continues
  }
  return total + 1; // n itself is made of allowed digits
};

module.exports = { atMostNGivenDigitSet };
