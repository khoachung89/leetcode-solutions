/**
 * @param {string} s
 * @return {number}
 */
var numDecodings = function (s) {
  const MOD = 1000000007;
  // ways to read c alone as a letter
  const one = (c) => (c === "*" ? 9 : c === "0" ? 0 : 1);
  // ways to read the pair ab as one letter 10..26
  const two = (a, b) => {
    if (a === "*" && b === "*") return 15; // 11-19 and 21-26
    if (a === "*") return b <= "6" ? 2 : 1; // 1b and maybe 2b
    if (b === "*") return a === "1" ? 9 : a === "2" ? 6 : 0;
    const v = Number(a + b);
    return v >= 10 && v <= 26 ? 1 : 0;
  };
  let prev2 = 1; // f(i-2)
  let prev1 = one(s[0]); // f(i-1)
  for (let i = 1; i < s.length; i++) {
    const cur = (one(s[i]) * prev1 + two(s[i - 1], s[i]) * prev2) % MOD; // < 2^53, safe
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
};

module.exports = { numDecodings };
