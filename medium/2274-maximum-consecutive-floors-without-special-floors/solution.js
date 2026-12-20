/**
 * @param {number} bottom
 * @param {number} top
 * @param {number[]} special
 * @return {number}
 */
var maxConsecutive = function (bottom, top, special) {
  const floors = [...special].sort((a, b) => a - b);
  // Gaps below the first special floor and above the last one.
  let best = Math.max(floors[0] - bottom, top - floors[floors.length - 1]);
  // Gaps strictly between two neighbouring special floors.
  for (let i = 1; i < floors.length; i++) {
    best = Math.max(best, floors[i] - floors[i - 1] - 1);
  }
  return best;
};

module.exports = { maxConsecutive };
