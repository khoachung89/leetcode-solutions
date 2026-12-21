/**
 * @param {number} n
 * @return {number}
 */
var countDistinct = function (n) {
  // removing zeros maps 1..n onto exactly the zero-free numbers <= n,
  // so count numbers in [1, n] whose digits are all 1..9
  const s = String(n);
  const L = s.length;
  const pow9 = [1];
  for (let i = 1; i <= L; i++) pow9.push(pow9[i - 1] * 9);
  let total = 0;
  for (let d = 1; d < L; d++) total += pow9[d]; // shorter lengths
  for (let i = 0; i < L; i++) {
    const c = s.charCodeAt(i) - 48;
    if (c === 0) return total; // no zero-free number can match this prefix
    total += (c - 1) * pow9[L - 1 - i];
  }
  return total + 1; // n itself is zero-free
};

module.exports = { countDistinct };
