/**
 * @param {number[][]} ranges
 * @return {number}
 */
var countWays = function (ranges) {
  const MOD = 1_000_000_007;
  const sorted = ranges.slice().sort((a, b) => a[0] - b[0]);
  let ways = 1;
  let reach = -1; // largest end seen in the current connected block
  for (const [start, end] of sorted) {
    if (start > reach) ways = (ways * 2) % MOD; // a new block that overlaps nothing before it
    reach = Math.max(reach, end);
  }
  return ways;
};

module.exports = { countWays };
