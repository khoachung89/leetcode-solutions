/**
 * @param {number[][]} stockPrices
 * @return {number}
 */
var minimumLines = function (stockPrices) {
  const pts = stockPrices.slice().sort((a, b) => a[0] - b[0]); // by day
  if (pts.length < 2) return 0;
  let lines = 1;
  for (let i = 2; i < pts.length; i++) {
    const [x0, y0] = pts[i - 2], [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
    // slopes differ <=> cross products differ; they reach 1e18, so use BigInt
    if (BigInt(y1 - y0) * BigInt(x2 - x1) !== BigInt(y2 - y1) * BigInt(x1 - x0)) lines++;
  }
  return lines;
};

module.exports = { minimumLines };
