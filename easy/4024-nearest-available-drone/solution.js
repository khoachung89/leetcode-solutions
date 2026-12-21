/**
 * @param {number[][]} drones
 * @param {number[]} target
 * @return {number}
 */
var nearestDrone = function (drones, target) {
  const [tx, ty] = target;
  let best = -1, bestDist = Infinity;
  drones.forEach(([x, y, reach], i) => {
    const dist = Math.abs(x - tx) + Math.abs(y - ty);
    if (dist <= reach && dist < bestDist) {
      // strict: ties keep the smaller index
      best = i;
      bestDist = dist;
    }
  });
  return best;
};

module.exports = { nearestDrone };
