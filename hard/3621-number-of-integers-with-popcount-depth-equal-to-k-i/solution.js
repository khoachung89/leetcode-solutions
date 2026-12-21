/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var popcountDepth = function (n, k) {
  if (k === 0) return 1; // only x = 1 has depth 0
  // depth of every small number (a popcount is at most 64)
  const depth = new Array(65).fill(0);
  const ones = (v) => { let c = 0; while (v > 0) { c += v & 1; v >>= 1; } return c; };
  for (let v = 2; v <= 64; v++) depth[v] = depth[ones(v)] + 1;
  // Pascal's triangle; n < 2^50, so only rows below 50 are used and those stay exact in a double
  const C = Array.from({ length: 65 }, () => new Array(65).fill(0));
  for (let i = 0; i <= 64; i++) {
    C[i][0] = 1;
    for (let j = 1; j <= i; j++) C[i][j] = C[i - 1][j - 1] + C[i - 1][j];
  }
  const bits = n.toString(2);
  const L = bits.length;

  // how many x in [1, n] have exactly c set bits
  const countWithOnes = (c) => {
    let total = 0, seen = 0;
    for (let i = 0; i < L; i++) {
      if (bits[i] === "1") {
        const rest = L - i - 1, need = c - seen;
        if (need >= 0 && need <= rest) total += C[rest][need];
        seen++;
      }
    }
    if (seen === c) total += 1; // n itself
    return total;
  };

  let ans = 0;
  for (let c = 1; c <= L; c++) if (depth[c] === k - 1) ans += countWithOnes(c);
  if (k === 1) ans -= 1; // x = 1 has popcount 1 but its own depth is 0
  return ans;
};

module.exports = { popcountDepth };
