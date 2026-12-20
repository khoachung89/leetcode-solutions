/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var cycleLengthQueries = function (n, queries) {
  const answer = [];
  for (let [a, b] of queries) {
    let edges = 0;
    while (a !== b) {
      // the larger label is never shallower, so lift it to its parent
      if (a > b) a >>= 1;
      else b >>= 1;
      edges++;
    }
    answer.push(edges + 1); // the added edge closes the cycle
  }
  return answer;
};

module.exports = { cycleLengthQueries };
