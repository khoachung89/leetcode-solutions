/**
 * @param {number[][]} tires
 * @param {number} changeTime
 * @param {number} numLaps
 * @return {number}
 */
var minimumFinishTime = function (tires, changeTime, numLaps) {
  const best = new Array(numLaps + 1).fill(Infinity);
  for (const [f, r] of tires) {
    let lap = f;
    let total = 0;
    for (let k = 1; k <= numLaps; k++) {
      total += lap;
      if (total < best[k]) best[k] = total;
      lap *= r;
      if (lap >= changeTime + f) break;
    }
  }
  const dp = new Array(numLaps + 1).fill(Infinity);
  dp[0] = -changeTime;
  for (let i = 1; i <= numLaps; i++) {
    for (let k = 1; k <= i && best[k] !== Infinity; k++) {
      const cand = dp[i - k] + changeTime + best[k];
      if (cand < dp[i]) dp[i] = cand;
    }
  }
  return dp[numLaps];
};

module.exports = { minimumFinishTime };
