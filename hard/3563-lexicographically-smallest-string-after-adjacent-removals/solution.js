/**
 * @param {string} s
 * @return {string}
 */
var lexicographicallySmallestString = function (s) {
  const n = s.length;
  const adjacent = (i, j) => {
    const d = Math.abs(s.charCodeAt(i) - s.charCodeAt(j));
    return d === 1 || d === 25;
  };
  // gone[i][j]: s[i..j] can be removed completely; gone[i][i-1] is the empty range.
  const gone = Array.from({ length: n + 1 }, (_, i) => {
    const row = new Uint8Array(n + 1);
    for (let j = 0; j < i; j++) row[j] = 1;
    return row;
  });
  for (let length = 2; length <= n; length += 2) {
    for (let i = 0; i + length - 1 < n; i++) {
      const j = i + length - 1;
      // s[i] is removed together with some s[k]; the inside goes first, the rest on its own.
      for (let k = i + 1; k <= j; k += 2) {
        if (adjacent(i, k) && gone[i + 1][k - 1] && gone[k + 1][j]) {
          gone[i][j] = 1;
          break;
        }
      }
    }
  }
  // best[i]: smallest string reachable from the suffix s[i:].
  const best = new Array(n + 1).fill("");
  for (let i = n - 1; i >= 0; i--) {
    let cand = s[i] + best[i + 1];
    for (let j = i + 1; j < n; j += 2) if (gone[i][j] && best[j + 1] < cand) cand = best[j + 1];
    best[i] = cand;
  }
  return best[0];
};

module.exports = { lexicographicallySmallestString };
