/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findSmallestSetOfVertices = function (n, edges) {
  const hasIncoming = new Array(n).fill(false);
  for (const [, to] of edges) hasIncoming[to] = true;
  // A node nobody points to can only be reached by starting there.
  const result = [];
  for (let v = 0; v < n; v++) if (!hasIncoming[v]) result.push(v);
  return result;
};

module.exports = { findSmallestSetOfVertices };
