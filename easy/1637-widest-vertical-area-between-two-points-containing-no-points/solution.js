/**
 * @param {number[][]} points
 * @return {number}
 */
var maxWidthOfVerticalArea = function (points) {
  const xs = points.map((p) => p[0]).sort((a, b) => a - b); // y never matters
  let best = 0;
  for (let i = 1; i < xs.length; i++) best = Math.max(best, xs[i] - xs[i - 1]);
  return best;
};

module.exports = { maxWidthOfVerticalArea };
