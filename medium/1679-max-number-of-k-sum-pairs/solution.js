/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxOperations = function (nums, k) {
  const waiting = new Map(); // value -> how many copies are still unpaired
  let ops = 0;
  for (const x of nums) {
    const need = k - x;
    const c = waiting.get(need) || 0;
    if (c > 0) {
      waiting.set(need, c - 1);
      ops++;
    } else {
      waiting.set(x, (waiting.get(x) || 0) + 1);
    }
  }
  return ops;
};

module.exports = { maxOperations };
