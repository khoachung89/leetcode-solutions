/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var largestPalindrome = function (n, k) {
  const half = (n + 1) >> 1;
  const pw = new Array(n).fill(1); // pw[p] = 10^p mod k
  for (let p = 1; p < n; p++) pw[p] = (pw[p - 1] * 10) % k;
  // w[i]: what one unit of digit at mirrored positions i and n-1-i adds, mod k
  const w = new Array(half);
  for (let i = 0; i < half; i++) w[i] = i !== n - 1 - i ? (pw[i] + pw[n - 1 - i]) % k : pw[i];
  // can[i * k + r]: pairs i..half-1 can add exactly r (mod k)
  const can = new Uint8Array((half + 1) * k);
  can[half * k] = 1;
  for (let i = half - 1; i >= 0; i--) {
    for (let r = 0; r < k; r++) {
      if (!can[(i + 1) * k + r]) continue;
      for (let d = 0; d < 10; d++) can[i * k + ((r + d * w[i]) % k)] = 1;
    }
  }
  // greedy from the outside in: largest digit that keeps a total of 0 reachable
  const digits = new Array(half);
  let need = 0; // what pairs i..half-1 must still add
  for (let i = 0; i < half; i++) {
    for (let d = 9; d >= 0; d--) {
      const rest = (((need - d * w[i]) % k) + k) % k;
      if (can[(i + 1) * k + rest]) {
        digits[i] = d;
        need = rest;
        break;
      }
    }
  }
  const left = digits.join("");
  return left + left.slice(0, n >> 1).split("").reverse().join("");
};

module.exports = { largestPalindrome };
