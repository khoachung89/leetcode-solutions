/**
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @param {number[]} profit
 * @return {number}
 */
var jobScheduling = function (startTime, endTime, profit) {
  const n = startTime.length;
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => endTime[a] - endTime[b]);
  const ends = order.map((i) => endTime[i]);
  // best[i] = best profit using only the first i jobs (by end time)
  const best = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    const start = startTime[order[i]];
    // count jobs among the first i that end no later than this job starts
    let lo = 0;
    let hi = i;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] <= start) lo = mid + 1;
      else hi = mid;
    }
    best[i + 1] = Math.max(best[i], best[lo] + profit[order[i]]);
  }
  return best[n];
};

module.exports = { jobScheduling };
