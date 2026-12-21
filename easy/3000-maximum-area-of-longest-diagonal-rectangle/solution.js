/**
 * @param {number[][]} dimensions
 * @return {number}
 */
var areaOfMaxDiagonal = function (dimensions) {
  let bestDiag = 0, bestArea = 0;
  for (const [l, w] of dimensions) {
    const diag = l * l + w * w; // compare squared diagonals, no square roots
    const area = l * w;
    if (diag > bestDiag || (diag === bestDiag && area > bestArea)) {
      bestDiag = diag;
      bestArea = area;
    }
  }
  return bestArea;
};

module.exports = { areaOfMaxDiagonal };
