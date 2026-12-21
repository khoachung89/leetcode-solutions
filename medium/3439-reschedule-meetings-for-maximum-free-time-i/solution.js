/**
 * @param {number} eventTime
 * @param {number} k
 * @param {number[]} startTime
 * @param {number[]} endTime
 * @return {number}
 */
var maxFreeTime = function (eventTime, k, startTime, endTime) {
  const n = startTime.length;
  // gaps[i] = free time before meeting i; gaps[n] = free time after the last one
  const gaps = new Array(n + 1);
  gaps[0] = startTime[0];
  for (let i = 1; i < n; i++) gaps[i] = startTime[i] - endTime[i - 1];
  gaps[n] = eventTime - endTime[n - 1];
  const w = Math.min(k + 1, n + 1); // moving k meetings merges k + 1 neighbouring gaps
  let cur = 0;
  for (let i = 0; i < w; i++) cur += gaps[i];
  let best = cur;
  for (let i = w; i <= n; i++) {
    cur += gaps[i] - gaps[i - w];
    best = Math.max(best, cur);
  }
  return best;
};

module.exports = { maxFreeTime };
