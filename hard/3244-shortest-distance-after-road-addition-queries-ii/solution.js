/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var shortestDistanceAfterQueries = function (n, queries) {
  // nxt[i]: the city the current shortest path goes to after i; 0 marks a skipped city.
  const nxt = Array.from({ length: n - 1 }, (_, i) => i + 1);
  let edges = n - 1;
  const answer = [];
  for (const [u, v] of queries) {
    if (nxt[u] && nxt[u] < v) {
      let i = nxt[u];
      while (i < v) {
        edges--;
        const j = nxt[i];
        nxt[i] = 0;
        i = j;
      }
      nxt[u] = v;
    }
    answer.push(edges);
  }
  return answer;
};

module.exports = { shortestDistanceAfterQueries };
