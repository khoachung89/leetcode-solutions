/**
 * @param {number[]} arr
 * @param {number} k
 * @return {number}
 */
var findLeastNumOfUniqueInts = function (arr, k) {
  const count = new Map();
  for (const x of arr) count.set(x, (count.get(x) || 0) + 1);
  const freqs = [...count.values()].sort((a, b) => a - b); // rarest values first
  let remaining = freqs.length;
  for (const f of freqs) {
    if (k < f) break; // cannot wipe out this value (or any later, larger one)
    k -= f;
    remaining--;
  }
  return remaining;
};

module.exports = { findLeastNumOfUniqueInts };
