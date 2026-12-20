/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var closestToTarget = function (arr, target) {
  let best = Math.abs(arr[0] - target);
  let ends = new Set(); // every AND value of a subarray ending at the current index
  for (const x of arr) {
    const next = new Set([x]);
    for (const v of ends) next.add(v & x);
    ends = next;
    for (const v of ends) best = Math.min(best, Math.abs(v - target));
  }
  return best;
};

module.exports = { closestToTarget };
