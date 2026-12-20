/**
 * @param {number[]} dist
 * @param {number[]} speed
 * @return {number}
 */
var eliminateMaximum = function (dist, speed) {
  const n = dist.length;
  const arrive = new Array(n + 1).fill(0); // monsters reaching the city at minute t
  for (let i = 0; i < n; i++) {
    const t = Math.ceil(dist[i] / speed[i]);
    if (t < n) arrive[t]++;
  }
  let arrived = 0;
  for (let t = 0; t < n; t++) {
    arrived += arrive[t];
    if (arrived > t) return t;
  }
  return n;
};

module.exports = { eliminateMaximum };
