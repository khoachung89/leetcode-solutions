/**
 * @param {string} s
 * @return {number}
 */
var minCut = function (s) {
  const n = s.length;
  // cuts[k] = fewest cuts for the prefix s[0..k-1]; cuts[0] = -1 so a whole-prefix
  // palindrome costs cuts[0] + 1 = 0. Worst case: cut between every character.
  const cuts = Array.from({ length: n + 1 }, (_, k) => k - 1);
  for (let center = 0; center < n; center++) {
    // Odd-length (l == r) and even-length (r == l + 1) palindromes around this center.
    for (const [l0, r0] of [[center, center], [center, center + 1]]) {
      let l = l0;
      let r = r0;
      while (l >= 0 && r < n && s[l] === s[r]) {
        // s[l..r] is a palindrome: finish the prefix ending at r with it.
        cuts[r + 1] = Math.min(cuts[r + 1], cuts[l] + 1);
        l--;
        r++;
      }
    }
  }
  return cuts[n];
};

module.exports = { minCut };
