/**
 * @param {number[]} rolls
 * @param {number} k
 * @return {number}
 */
var shortestSequence = function (rolls, k) {
  const seen = new Set();
  let complete = 0; // number of blocks that contain every face 1..k
  for (const r of rolls) {
    seen.add(r);
    if (seen.size === k) {
      complete++;
      seen.clear();
    }
  }
  return complete + 1;
};

module.exports = { shortestSequence };
