/**
 * @param {number} n
 * @return {number}
 */
var countBinaryPalindromes = function (n) {
  // values reach 1e15, beyond 32-bit operators, so work with BigInt
  const N = BigInt(n);
  if (N === 0n) return 1;
  const L = N.toString(2).length;
  let ans = 1n; // the number 0
  // palindromes with fewer bits: the first half (leading bit 1) decides them
  for (let length = 1; length < L; length++) ans += 1n << BigInt(Math.floor((length + 1) / 2) - 1);
  // palindromes with exactly L bits: count first halves below n's first half
  const half = Math.floor((L + 1) / 2);
  const prefix = N >> BigInt(L - half);
  ans += prefix - (1n << BigInt(half - 1));
  // n's own first half: mirror it and compare
  let pal = prefix;
  let rest = prefix >> BigInt(L % 2); // the middle bit is not mirrored for odd L
  for (let i = 0; i < Math.floor(L / 2); i++) {
    pal = (pal << 1n) | (rest & 1n);
    rest >>= 1n;
  }
  if (pal <= N) ans += 1n;
  return Number(ans);
};

module.exports = { countBinaryPalindromes };
