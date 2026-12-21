/**
 * @param {string} s
 * @return {number}
 */
var longestBalanced = function (s) {
  const n = s.length;
  let best = 0;
  for (let i = 0; i < n; i++) {
    const cnt = new Array(26).fill(0);
    let distinct = 0, top = 0;
    for (let j = i; j < n; j++) {
      const c = s.charCodeAt(j) - 97;
      if (cnt[c] === 0) distinct++;
      cnt[c]++;
      top = Math.max(top, cnt[c]);
      // balanced: every present letter has the top count
      if (top * distinct === j - i + 1) best = Math.max(best, j - i + 1);
    }
  }
  return best;
};

module.exports = { longestBalanced };
