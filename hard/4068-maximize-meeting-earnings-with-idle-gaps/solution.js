/**
 * @param {number[][]} meetings
 * @return {number}
 */
var maxEarnings = function (meetings) {
  const ms = meetings.slice().sort((a, b) => a[1] - b[1]);
  const n = ms.length;
  const ends = ms.map((m) => m[1]);
  // pref[i] = max over the first i meetings (by end) of best[j] - end_j
  const pref = new Array(n + 1).fill(-Infinity);
  let answer = 0;
  for (let i = 0; i < n; i++) {
    const [s, e, r] = ms[i];
    // count meetings whose end is <= s
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] <= s) lo = mid + 1;
      else hi = mid;
    }
    let best = r;
    if (lo > 0) best = Math.max(best, r + s + pref[lo]);
    answer = Math.max(answer, best);
    pref[i + 1] = Math.max(pref[i], best - e);
  }
  return answer; // at most about 1e14, exact as a double
};

module.exports = { maxEarnings };
