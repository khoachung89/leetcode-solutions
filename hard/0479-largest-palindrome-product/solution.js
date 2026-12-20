/**
 * @param {number} n
 * @return {number}
 */
var largestPalindrome = function (n) {
  if (n === 1) return 9; // 3 * 3; for n >= 2 the best palindrome has 2n digits
  const base = 10 ** n;
  for (let z = 1; z < base; z++) {
    // Candidate palindromes in decreasing order: left half = base - z.
    const left = base - z;
    let right = 0;
    for (let t = left; t > 0; t = Math.floor(t / 10)) right = right * 10 + (t % 10);
    // Factors (base - x)(base - y): x + y = z + k and x * y = right + k * base, k >= 0.
    // All values stay far below 2^53, so plain numbers are exact.
    for (let k = 0; ; k++) {
      const s = z + k;
      const disc = s * s - 4 * (right + k * base);
      if (disc < 0) break; // disc only shrinks as k grows
      let r = Math.floor(Math.sqrt(disc));
      while (r * r > disc) r--;
      while ((r + 1) * (r + 1) <= disc) r++;
      if (r * r === disc) {
        const x = (s - r) / 2;
        const y = (s + r) / 2;
        if (x >= 1 && base - y >= base / 10) {
          return (((left % 1337) * (base % 1337)) + right) % 1337;
        }
      }
    }
  }
  return -1;
};

module.exports = { largestPalindrome };
