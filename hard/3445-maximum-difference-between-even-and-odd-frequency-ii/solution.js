/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxDifference = function (s, k) {
  const n = s.length;
  let ans = -Infinity;
  for (let a = 0; a < 5; a++) {
    for (let b = 0; b < 5; b++) {
      if (a === b) continue;
      // best[pa * 2 + pb]: smallest (countA - countB) over usable left prefixes with those parities
      const best = [Infinity, Infinity, Infinity, Infinity];
      let ca = 0, cb = 0, la = 0, lb = 0, left = -1;
      for (let right = 0; right < n; right++) {
        const d = s.charCodeAt(right) - 48;
        if (d === a) ca++;
        else if (d === b) cb++;
        // a left prefix is usable once the window is long enough and holds b at least twice
        while (right - left >= k && cb - lb >= 2) {
          const key = (la & 1) * 2 + (lb & 1);
          if (la - lb < best[key]) best[key] = la - lb;
          left++;
          const e = s.charCodeAt(left) - 48;
          if (e === a) la++;
          else if (e === b) lb++;
        }
        const cand = best[((ca & 1) ^ 1) * 2 + (cb & 1)];
        if (cand !== Infinity) ans = Math.max(ans, ca - cb - cand);
      }
    }
  }
  return ans;
};

module.exports = { maxDifference };
