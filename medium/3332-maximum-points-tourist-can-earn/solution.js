/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} stayScore
 * @param {number[][]} travelScore
 * @return {number}
 */
var maxScore = function (n, k, stayScore, travelScore) {
  // best[c] = most points with the days so far done and the tourist now in city c.
  let best = new Array(n).fill(0); // any start city, nothing earned yet
  for (let day = 0; day < k; day++) {
    const stay = stayScore[day];
    const next = best.map((b, c) => b + stay[c]);
    for (let src = 0; src < n; src++) {
      const b = best[src], row = travelScore[src];
      for (let dst = 0; dst < n; dst++) {
        const v = b + row[dst];
        if (v > next[dst]) next[dst] = v;
      }
    }
    best = next;
  }
  return Math.max(...best);
};

module.exports = { maxScore };
