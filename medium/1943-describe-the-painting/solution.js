/**
 * @param {number[][]} segments
 * @return {number[][]}
 */
var splitPainting = function (segments) {
  const delta = new Map(); // point -> change of the colour sum; every endpoint is a boundary
  for (const [start, stop, color] of segments) {
    delta.set(start, (delta.get(start) || 0) + color);
    delta.set(stop, (delta.get(stop) || 0) - color);
  }
  const points = [...delta.keys()].sort((a, b) => a - b);
  const result = [];
  let prev = 0, total = 0;
  for (const point of points) {
    if (total > 0) result.push([prev, point, total]);
    total += delta.get(point);
    prev = point;
  }
  return result;
};

module.exports = { splitPainting };
