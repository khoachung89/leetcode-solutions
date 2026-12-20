/**
 * @param {number[]} rods
 * @return {number}
 */
var tallestBillboard = function (rods) {
  // dp[d] = the greatest height of the SHORTER support among all ways to
  // build two supports whose heights differ by d (-1 = not reachable).
  const total = rods.reduce((a, b) => a + b, 0);
  let dp = new Int32Array(total + 1).fill(-1);
  dp[0] = 0;
  for (const r of rods) {
    const cur = dp.slice(); // each rod is used at most once: read old, write new
    for (let d = 0; d <= total; d++) {
      if (dp[d] < 0) continue;
      const short = dp[d];
      // 1) Put r on the taller support: difference grows, shorter side unchanged.
      if (d + r <= total) cur[d + r] = Math.max(cur[d + r], short);
      // 2) Put r on the shorter support.
      if (r <= d) cur[d - r] = Math.max(cur[d - r], short + r); // it stays shorter or ties
      else cur[r - d] = Math.max(cur[r - d], short + d); // it overtakes the other side
    }
    dp = cur;
  }
  return dp[0];
};

module.exports = { tallestBillboard };
