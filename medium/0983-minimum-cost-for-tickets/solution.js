/**
 * @param {number[]} days
 * @param {number[]} costs
 * @return {number}
 */
var mincostTickets = function (days, costs) {
  const last = days[days.length - 1];
  const travel = new Set(days);
  // dp[d] = cheapest way to cover every travel day up to and including day d.
  const dp = new Array(last + 1).fill(0);
  for (let d = 1; d <= last; d++) {
    if (!travel.has(d)) {
      dp[d] = dp[d - 1]; // nothing to cover today
      continue;
    }
    dp[d] = Math.min(
      dp[d - 1] + costs[0], // 1-day pass bought for today
      dp[Math.max(0, d - 7)] + costs[1], // 7-day pass covering d-6..d
      dp[Math.max(0, d - 30)] + costs[2] // 30-day pass covering d-29..d
    );
  }
  return dp[last];
};

module.exports = { mincostTickets };
