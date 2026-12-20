/**
 * @param {number[]} rungs
 * @param {number} dist
 * @return {number}
 */
var addRungs = function (rungs, dist) {
  let added = 0;
  let prev = 0; // start on the floor at height 0
  for (const h of rungs) {
    // A gap of g needs ceil(g / dist) - 1 = floor((g - 1) / dist) extra rungs.
    added += Math.floor((h - prev - 1) / dist);
    prev = h;
  }
  return added;
};

module.exports = { addRungs };
