/**
 * @param {number[][]} towers
 * @param {number[]} center
 * @param {number} radius
 * @return {number[]}
 */
var bestTower = function (towers, center, radius) {
  const [cx, cy] = center;
  let bq = -1, bx = -1, by = -1;
  for (const [x, y, q] of towers) {
    if (Math.abs(x - cx) + Math.abs(y - cy) > radius) continue;
    if (q > bq || (q === bq && (x < bx || (x === bx && y < by)))) {
      bq = q;
      bx = x;
      by = y;
    }
  }
  return [bx, by];
};

module.exports = { bestTower };
