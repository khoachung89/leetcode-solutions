/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function (edges) {
  const [a, b] = edges[0];
  // The center lies on every edge, so it is the endpoint shared by the first two.
  return a === edges[1][0] || a === edges[1][1] ? a : b;
};

module.exports = { findCenter };
