/**
 * @param {number[]} nums
 * @param {number[]} moveFrom
 * @param {number[]} moveTo
 * @return {number[]}
 */
var relocateMarbles = function (nums, moveFrom, moveTo) {
  const occupied = new Set(nums);
  for (let i = 0; i < moveFrom.length; i++) {
    occupied.delete(moveFrom[i]); // every marble at moveFrom[i] leaves together
    occupied.add(moveTo[i]);
  }
  return [...occupied].sort((a, b) => a - b);
};

module.exports = { relocateMarbles };
