/**
 * @param {number[]} scores
 * @param {number[]} ages
 * @return {number}
 */
var bestTeamScore = function (scores, ages) {
  const n = scores.length;
  const order = [...Array(n).keys()].sort((x, y) => ages[x] - ages[y] || scores[x] - scores[y]);
  const s = order.map((i) => scores[i]); // scores sorted by age, then by score
  // dp[i]: best total of a team whose last (oldest, highest-scoring) member is player i
  const dp = new Array(n).fill(0);
  let answer = 0;
  for (let i = 0; i < n; i++) {
    let best = 0;
    for (let j = 0; j < i; j++) {
      if (s[j] <= s[i] && dp[j] > best) best = dp[j];
    }
    dp[i] = best + s[i];
    answer = Math.max(answer, dp[i]);
  }
  return answer;
};

module.exports = { bestTeamScore };
