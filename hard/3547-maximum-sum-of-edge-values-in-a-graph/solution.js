/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var maxScore = function (n, edges) {
  // The graph is connected with degrees <= 2: a path (n - 1 edges) or a cycle (n edges).
  // Best order: n in the middle, then n-1 and n-2 on its two sides, n-3 next to n-1, ...
  const left = [], right = [];
  for (let v = n - 1; v >= 1; v--) ((n - 1 - v) % 2 === 0 ? right : left).push(v);
  const order = [...left.reverse(), n, ...right];
  let score = 0;
  for (let i = 0; i + 1 < n; i++) score += order[i] * order[i + 1];
  if (edges.length === n) score += order[0] * order[n - 1];
  return score;
};

module.exports = { maxScore };
