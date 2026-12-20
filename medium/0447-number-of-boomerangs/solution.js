/**
 * @param {number[][]} points
 * @return {number}
 */
var numberOfBoomerangs = function (points) {
  let total = 0;
  for (const [ax, ay] of points) {
    // How many points lie at each squared distance from the anchor (ax, ay).
    const count = new Map();
    for (const [bx, by] of points) {
      const d = (ax - bx) * (ax - bx) + (ay - by) * (ay - by);
      count.set(d, (count.get(d) || 0) + 1);
    }
    // c points at the same distance give c * (c - 1) ordered pairs (j, k).
    for (const c of count.values()) total += c * (c - 1);
  }
  return total;
};

module.exports = { numberOfBoomerangs };
