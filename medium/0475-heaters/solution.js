/**
 * @param {number[]} houses
 * @param {number[]} heaters
 * @return {number}
 */
var findRadius = function (houses, heaters) {
  const hs = [...houses].sort((a, b) => a - b);
  const ht = [...heaters].sort((a, b) => a - b);
  let radius = 0;
  let h = 0; // nearest heater for the current house; it never moves left
  for (const x of hs) {
    while (h + 1 < ht.length && Math.abs(ht[h + 1] - x) <= Math.abs(ht[h] - x)) h++;
    radius = Math.max(radius, Math.abs(ht[h] - x));
  }
  return radius;
};

module.exports = { findRadius };
