/**
 * @param {number[][]} events
 * @return {number}
 */
var maxTwoEvents = function (events) {
  const sorted = [...events].sort((a, b) => a[0] - b[0]);
  const n = sorted.length;
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) best[i] = Math.max(best[i + 1], sorted[i][2]);
  let answer = 0;
  for (const [, end, value] of sorted) {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid][0] > end) hi = mid;
      else lo = mid + 1;
    }
    answer = Math.max(answer, value + best[lo]);
  }
  return answer;
};

module.exports = { maxTwoEvents };
