/**
 * @param {number[]} arr
 * @return {number}
 */
var maximumSum = function (arr) {
  let keep = arr[0]; // best sum ending here, nothing deleted
  let drop = -Infinity; // best sum ending here, exactly one deletion
  let best = arr[0];
  for (let i = 1; i < arr.length; i++) {
    const x = arr[i];
    drop = Math.max(drop + x, keep); // extend a deleted run, or delete x itself
    keep = Math.max(keep + x, x);
    best = Math.max(best, keep, drop);
  }
  return best;
};

module.exports = { maximumSum };
